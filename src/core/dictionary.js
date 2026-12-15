/**
 * Fiverr 中文翻译油猴脚本 — 词典聚合器
 * path: src/core/dictionary.js
 * version: 0.1.1
 *
 * 各业务域词条由 src/dict/*.js 子模块通过 add() 注册，保持单文件 ≤200 行。
 * 公开契约：ns.dictionary.entries / ns.dictionary.patterns / ns.dictionary.add。
 */
((ns) => {
  'use strict';

  const BLOCKED_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

  ns.dictionary = {
    // 使用 null 原型，避免词条键污染原型链
    entries: Object.create(null),
    patterns: [],
    // 词典版本：每次 add 递增，翻译引擎据此失效索引与缓存
    version: 0,

    // 英文月份缩写（供翻译引擎做日期本地化）
    months: {
      Jan: 1,
      Feb: 2,
      Mar: 3,
      Apr: 4,
      May: 5,
      Jun: 6,
      Jul: 7,
      Aug: 8,
      Sep: 9,
      Sept: 9,
      Oct: 10,
      Nov: 11,
      Dec: 12,
    },

    // 英文月份全称（供活动流或会员信息等分组标题）
    monthsFull: {
      January: 1,
      February: 2,
      March: 3,
      April: 4,
      May: 5,
      June: 6,
      July: 7,
      August: 8,
      September: 9,
      October: 10,
      November: 11,
      December: 12,
    },

    // 合并词条与规则（供各词典子模块调用）
    add(entries, patterns) {
      const target = ns.dictionary.entries;
      let changed = false;
      for (const key of Object.keys(entries || {})) {
        if (BLOCKED_KEYS.has(key)) continue;
        Object.defineProperty(target, key, {
          value: entries[key],
          enumerable: true,
          configurable: true,
          writable: true,
        });
        changed = true;
      }
      if (patterns && patterns.length) {
        ns.dictionary.patterns.push(...patterns);
        changed = true;
      }
      // 版本变化让翻译引擎重建归一化索引，避免热加载词条后仍命中旧缓存
      if (changed) ns.dictionary.version += 1;
    },
  };
})((window.FiverrCN = window.FiverrCN || {}));
