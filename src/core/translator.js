/**
 * Fiverr 中文翻译油猴脚本 — 翻译引擎模块（path: src/core/translator.js，version: 0.1.5）
 * 职责：词典/规则查询 + 日期本地化 + 命中缓存；异步 API 兜底为扩展预留。
 */
((ns) => {
  'use strict';

  const cache = new Map(); // "源文本\0lang" -> 译文（仅缓存命中项）
  const CACHE_MAX = 5000; // 缓存上限，防止长时间浏览后无限增长
  let entriesIndex = null; // 规整化小写键 -> 词条对象
  let entriesVersion = -1; // 索引对应的 dictionary.version，词条热更新后自动重建
  const URL_RE = /^(?:https?:\/\/|www\.)\S+$/i;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const SYMBOL_OR_NUMBER_RE = /^[\d\s.,:;+\-–—%$€£¥/()]+$/;

  // 查询用规整化：统一弯引号、不换行空格与零宽字符，降低站点排版差异造成的漏译
  function normalizeLookup(text) {
    return dequote(text).toLowerCase();
  }

  // 只规整排版字符、不改大小写：动态规则含引号时同样能吃弯引号原文
  function dequote(text) {
    return text
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[\u00a0\u2007\u202f]/g, ' ')
      .replace(/[\u200b-\u200d\ufeff]/g, '')
      .trim()
      .replace(/\s+/g, ' ');
  }

  // 构建规整化索引（懒加载；词典版本变化时重建并清空旧缓存）
  function ensureEntriesIndex() {
    const version = ns.dictionary.version || 0;
    if (entriesIndex && entriesVersion === version) return;
    entriesIndex = new Map();
    const entries = ns.dictionary.entries || {};
    for (const src of Object.keys(entries)) {
      entriesIndex.set(normalizeLookup(src), entries[src]);
    }
    entriesVersion = version;
    cache.clear();
  }

  function monthNumber(name) {
    if (!name) return null;
    const key = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    return ns.dictionary.months[key] || ns.dictionary.monthsFull[key] || null;
  }

  // 日期本地化（整串匹配，避免误伤正文）：Aug 2018 / Aug 3 / Aug 3, 2026 /
  // Aug 3, 19:00 / Aug 3, 19:00 - Dec 3, 19:00 / Member since Aug 2018
  function localizeDate(src) {
    let m = src.match(
      /^([A-Za-z]{3,9})\s+(\d{1,2}),\s+(\d{1,2}:\d{2})\s*[-–]\s*([A-Za-z]{3,9})\s+(\d{1,2}),\s+(\d{1,2}:\d{2})$/
    );
    if (m) {
      const a = monthNumber(m[1]);
      const b = monthNumber(m[4]);
      if (a && b) return `${a}月${m[2]}日 ${m[3]} - ${b}月${m[5]}日 ${m[6]}`;
      return null;
    }

    // Member since Aug 2018
    m = src.match(/^Member since ([A-Za-z]{3,9})\s+(\d{4})$/);
    if (m) {
      const mo = monthNumber(m[1]);
      return mo ? `${m[2]}年${mo}月加入` : null;
    }

    // Joined in March 2020
    m = src.match(/^Joined in ([A-Za-z]{3,9})\s+(\d{4})$/);
    if (m) {
      const mo = monthNumber(m[1]);
      return mo ? `${m[2]}年${mo}月加入` : null;
    }

    // Aug 2018
    m = src.match(/^([A-Za-z]{3,9})\s+(\d{4})$/);
    if (m) {
      const mo = monthNumber(m[1]);
      return mo ? `${m[2]}年${mo}月` : null;
    }

    // Aug 3, 2026
    m = src.match(/^([A-Za-z]{3,9})\s+(\d{1,2}),\s+(\d{4})$/);
    if (m) {
      const mo = monthNumber(m[1]);
      return mo ? `${m[3]}年${mo}月${m[2]}日` : null;
    }

    // Aug 3, 19:00
    m = src.match(/^([A-Za-z]{3,9})\s+(\d{1,2}),\s+(\d{1,2}:\d{2})$/);
    if (m) {
      const mo = monthNumber(m[1]);
      return mo ? `${mo}月${m[2]}日 ${m[3]}` : null;
    }

    // Aug 3
    m = src.match(/^([A-Za-z]{3,9})\s+(\d{1,2})$/);
    if (m) {
      const mo = monthNumber(m[1]);
      return mo ? `${mo}月${m[2]}日` : null;
    }

    return null;
  }

  ns.translator = {
    // 外部翻译 API 扩展点：签名 (text, lang) => Promise<string|null>，默认不启用
    apiProvider: null,

    /**
     * 同步查询词典/规则：命中返回译文，未命中返回 null（lang 为 en 时直接返回 null）。
     */
    translate(text, lang) {
      if (typeof text !== 'string' || !text || lang === 'en') return null;
      // 折叠内部换行 / 制表 / 连续空白，兼容 React 多行渲染带进文本节点的缩进
      const src = text.trim().replace(/\s+/g, ' ');
      if (!src || src.length > ns.config.MAX_TEXT_LENGTH) return null;
      // 数字、金额、URL 与邮箱不是界面文案，直接保留，避免规则误伤
      if (SYMBOL_OR_NUMBER_RE.test(src) || URL_RE.test(src) || EMAIL_RE.test(src)) return null;

      // 先按词典版本刷新索引/缓存，避免热更新后仍命中旧译文
      ensureEntriesIndex();
      const cacheKey = src + '\u0000' + lang;
      if (cache.has(cacheKey)) return cache.get(cacheKey);

      let result = null;

      // 1) 精确 / 大小写与引号不敏感词条；句末句号差异回退一次（词条多按带句号收录，
      //    标题、列表项与按钮常省略；短标签偶尔反之），避免连锁误配
      let entry = entriesIndex.get(normalizeLookup(src));
      if (!entry) {
        const alt = /\.$/.test(src)
          ? src.slice(0, -1)
          : /[A-Za-z0-9)\]}'"”’]$/.test(src)
            ? src + '.'
            : null;
        if (alt) entry = entriesIndex.get(normalizeLookup(alt));
      }
      if (entry && entry[lang]) result = entry[lang];

      // 2) 日期本地化（整串匹配）
      if (result === null) result = localizeDate(src);

      // 3) 动态规则（带变量，如时间 / 数量）
      if (result === null) {
        const patterns = ns.dictionary.patterns || [];
        const flat = dequote(src);
        for (let i = 0; i < patterns.length; i++) {
          const p = patterns[i];
          const subject = p.test.test(src) ? src : p.test.test(flat) ? flat : null;
          if (subject === null) continue;
          const tpl = p[lang];
          if (!tpl) continue;
          const out = subject.replace(p.test, tpl);
          if (out !== subject) {
            result = out;
            break;
          }
        }
      }

      if (result !== null) {
        // 近似 LRU：达到上限时淘汰最早插入的 20%，避免全清造成的热缓存抖动
        if (cache.size >= CACHE_MAX) {
          let drop = Math.floor(CACHE_MAX * 0.2);
          for (const k of cache.keys()) {
            cache.delete(k);
            if (--drop <= 0) break;
          }
        }
        cache.set(cacheKey, result);
      }
      return result;
    },

    // 异步翻译（API 兜底扩展点）：未命中且未配置 apiProvider 时返回 null（保持原文）
    async translateAsync(text, lang) {
      const sync = ns.translator.translate(text, lang);
      if (sync !== null) return sync;
      if (typeof ns.translator.apiProvider === 'function') {
        try {
          return await ns.translator.apiProvider(text, lang);
        } catch (e) {
          return null;
        }
      }
      return null;
    },

    // 清空缓存（词典热更新时使用；同时失效索引，避免继续命中旧词条）
    clearCache() {
      cache.clear();
      entriesIndex = null;
      entriesVersion = -1;
    },
  };
})((window.FiverrCN = window.FiverrCN || {}));
