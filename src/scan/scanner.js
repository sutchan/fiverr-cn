/**
 * Fiverr 中文翻译油猴脚本 — DOM 扫描与动态监听模块
 * path: src/scan/scanner.js
 * version: 0.1.1
 *
 * 职责：文本节点的翻译/还原；MutationObserver 增量翻译文本、属性与新增节点。
 * 属性通道位于 scanner-attrs.js；仅改写 Text.nodeValue，不改 DOM 结构。
 */
((ns) => {
  'use strict';
  const SKIP = ns.config.SKIP_SELECTORS;
  let skipSelector = ''; // 惰性拼接并缓存，避免每个文本节点重复 join
  let skipSelectorNoSelect = ''; // 同上，但排除 select（供 option 文案例外使用）

  ns.scanner = {
    enabled: false,
    lang: ns.config.DEFAULT_LANG,
    originals: new WeakMap(), // Text 节点 -> { src, out }（用于还原与识别外部更新）
    selfWrites: new WeakMap(), // 节点 -> 最近一次脚本写入值，用于过滤自身 Mutation 记录

    // 记录自身写入，避免 MutationObserver 把译文/属性回写当成页面更新
    _markWrite(node, key, value) {
      let rec = ns.scanner.selfWrites.get(node);
      if (!rec) {
        rec = Object.create(null);
        ns.scanner.selfWrites.set(node, rec);
      }
      rec[key] = value;
    },

    // 文本节点是否属于跳过区域
    _isSkipped(node) {
      const el = node.parentElement;
      if (!el) return true;
      if (!skipSelector) skipSelector = SKIP.join(',');
      // 原生 select 的下拉项：select 本体跳过以免破坏表单，option 文案可安全替换
      if (el.tagName === 'OPTION') {
        if (!skipSelectorNoSelect) {
          skipSelectorNoSelect = SKIP.filter((s) => s !== 'select').join(',');
        }
        return !!el.closest(skipSelectorNoSelect);
      }
      return !!el.closest(skipSelector);
    },

    // 是否为可翻译的文本节点（未翻译、非空、非跳过、非长文）
    _isTranslatable(node) {
      if (node.nodeType !== Node.TEXT_NODE) return false;
      const v = node.nodeValue;
      if (!v || !v.trim()) return false;
      if (v.trim().length > ns.config.MAX_TEXT_LENGTH) return false;
      if (ns.scanner._isSkipped(node)) return false;
      return true;
    },

    // 翻译单个文本节点（保留首尾空白；页面改写同一节点时自动重译）
    translateNode(node) {
      if (!ns.scanner._isTranslatable(node)) return;
      if (ns.scannerInline.isWritten(node)) return; // 整块写入的译文不再逐节点改写
      const original = node.nodeValue;
      const prev = ns.scanner.originals.get(node);
      if (prev && original === prev.out) return; // 仍是本脚本写入的译文，避免回环
      if (prev) ns.scanner.originals.delete(node); // 页面已改写，丢弃旧映射

      const trimmed = original.trim();
      const idx = original.indexOf(trimmed);
      const leading = original.slice(0, idx);
      const trailing = original.slice(idx + trimmed.length);

      // 句子被行内标签拆开时先整体查表（整块命中则不再逐词翻译，避免半句中文）
      const block = ns.scannerInline.hostOf(node);
      if (block) {
        const info = ns.scannerInline.compose(block);
        if (info && info.key.length <= ns.scannerInline.MAX_BLOCK_TEXT) {
          if (info.key !== trimmed) {
            const blockOut = ns.translator.translate(info.key, ns.scanner.lang);
            const marks = blockOut ? blockOut.match(/\{\d+(?::[^{}]*)?\}/g) || [] : [];
            // 链接数必须与译文占位符数一致，否则宁可放弃也不丢链接
            const keepsLinks = info.slots.length === 0 || marks.length === info.slots.length;
            if (blockOut !== null && blockOut !== info.key && keepsLinks) {
              ns.scannerInline.apply(block, blockOut, info.slots);
              return;
            }
          }
          // 含链接的整句未命中：保持原文，避免逐词译出半句中文
          if (info.slots.length > 0 && info.key.length >= ns.scannerInline.LINK_BLOCK_MIN_TEXT) return;
        }
      }

      const translated = ns.translator.translate(trimmed, ns.scanner.lang);
      if (translated === null || translated === trimmed) return;
      const output = leading + translated + trailing;
      ns.scanner.originals.set(node, { src: original, out: output });
      node.nodeValue = output;
      ns.scanner._markWrite(node, '#text', output);
    },

    // 还原单个文本节点（页面已改写时保留新值，交由下一次翻译处理）
    restoreNode(node) {
      const rec = ns.scanner.originals.get(node);
      if (!rec) return;
      if (node.nodeValue === rec.out) {
        node.nodeValue = rec.src;
        ns.scanner._markWrite(node, '#text', rec.src);
      }
      ns.scanner.originals.delete(node);
    },

    // 翻译整棵子树
    translateSubtree(root) {
      if (!root || !ns.scanner.enabled) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) =>
          ns.scanner._isTranslatable(node)
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_REJECT,
      });
      // 先收集再翻译：整块替换会摘除节点，边走边改会让 walker 停在已脱离的子树上
      const nodes = [];
      let node;
      while ((node = walker.nextNode())) nodes.push(node);
      for (const item of nodes) ns.scanner.translateNode(item);
    },

    // 还原整棵子树
    restoreSubtree(root) {
      if (!root) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) ns.scanner.restoreNode(node);
    },

    // 全量翻译 / 还原（属性通道由 scanner-attrs.js 挂载）
    translateAll() {
      if (!ns.scanner.enabled || !document.body) return;
      ns.scanner.translateSubtree(document.body);
      ns.scanner.translateAttrs(document.body);
    },
    restoreAll() {
      if (!document.body) return;
      ns.scannerInline.restore(); // 先还原被整块替换的行内拆分句子
      ns.scanner.restoreSubtree(document.body);
      ns.scanner.restoreAttrs(document.body);
    },
    // 应用状态（开关 / 语言切换）：先还原再按新状态重译
    applyState(state) {
      const enabled = !!state.enabled;
      const lang = state.lang || ns.config.DEFAULT_LANG;
      ns.scanner.restoreAll();
      if (ns.scanner._clearPending) ns.scanner._clearPending(); // 旧语言下的待处理节点已失效
      ns.scanner.enabled = enabled;
      ns.scanner.lang = lang;
      if (enabled) ns.scanner.translateAll();
    },
  };
})((window.FiverrCN = window.FiverrCN || {}));
