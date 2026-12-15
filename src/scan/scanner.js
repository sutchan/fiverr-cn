/**
 * Fiverr 中文翻译油猴脚本 — DOM 扫描与动态监听模块
 * path: src/scan/scanner.js
 * version: 0.1.0
 *
 * 职责：文本节点的翻译/还原；MutationObserver 增量翻译文本、属性与新增节点。
 * 属性通道位于 scanner-attrs.js；仅改写 Text.nodeValue，不改 DOM 结构。
 */
((ns) => {
  'use strict';
  const SKIP = ns.config.SKIP_SELECTORS;
  let skipSelector = ''; // 惰性拼接并缓存，避免每个文本节点重复 join
  let skipSelectorNoSelect = ''; // 同上，但排除 select（供 option 文案例外使用）
  const ATTR_FILTER = ns.config.ATTRS;

  ns.scanner = {
    enabled: false,
    lang: ns.config.DEFAULT_LANG,
    originals: new WeakMap(), // Text 节点 -> { src, out }（用于还原与识别外部更新）
    _observer: null,
    _timer: null,
    _pending: new Set(),
    _body: null,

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
      const original = node.nodeValue;
      const prev = ns.scanner.originals.get(node);
      if (prev && original === prev.out) return; // 仍是本脚本写入的译文，避免回环
      if (prev) ns.scanner.originals.delete(node); // 页面已改写，丢弃旧映射

      const trimmed = original.trim();
      const idx = original.indexOf(trimmed);
      const leading = original.slice(0, idx);
      const trailing = original.slice(idx + trimmed.length);
      const translated = ns.translator.translate(trimmed, ns.scanner.lang);
      if (translated === null || translated === trimmed) return;
      const output = leading + translated + trailing;
      ns.scanner.originals.set(node, { src: original, out: output });
      node.nodeValue = output;
    },

    // 还原单个文本节点（页面已改写时保留新值，交由下一次翻译处理）
    restoreNode(node) {
      const rec = ns.scanner.originals.get(node);
      if (!rec) return;
      if (node.nodeValue === rec.out) node.nodeValue = rec.src;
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
      let node;
      while ((node = walker.nextNode())) ns.scanner.translateNode(node);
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
      if (!document.body) return;
      ns.scanner.translateSubtree(document.body);
      ns.scanner.translateAttrs(document.body);
    },
    restoreAll() {
      if (!document.body) return;
      ns.scanner.restoreSubtree(document.body);
      ns.scanner.restoreAttrs(document.body);
    },
    // 应用状态（开关 / 语言切换）：先还原再按新状态重译
    applyState(state) {
      const enabled = !!state.enabled;
      const lang = state.lang || ns.config.DEFAULT_LANG;
      ns.scanner.restoreAll();
      ns.scanner._pending.clear(); // 旧语言下的待处理节点已失效
      ns.scanner.enabled = enabled;
      ns.scanner.lang = lang;
      if (enabled) ns.scanner.translateAll();
    },

    // 启动动态监听
    start() {
      if (ns.scanner._observer) return;
      ns.scanner._body = document.body;
      ns.scanner._observer = new MutationObserver((records) => {
        for (const r of records) {
          if (r.type === 'characterData') ns.scanner._pending.add(r.target);
          else if (r.type === 'attributes') ns.scanner._pending.add(r.target);
          else if (r.type === 'childList') {
            for (const n of r.addedNodes) ns.scanner._pending.add(n);
          }
        }
        if (ns.scanner._timer) clearTimeout(ns.scanner._timer);
        ns.scanner._timer = setTimeout(
          ns.scanner._flush,
          ns.config.OBSERVE_DEBOUNCE_MS
        );
      });
      ns.scanner._observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ATTR_FILTER,
      });
    },

    // 防抖回调：增量翻译待处理节点；body 被整页替换时自动重挂监听
    _flush() {
      ns.scanner._timer = null;
      if (!ns.scanner.enabled) {
        ns.scanner._pending.clear();
        return;
      }
      if (document.body && ns.scanner._body !== document.body) {
        ns.scanner.stop();
        ns.scanner.start();
        ns.scanner.translateAll();
        return;
      }
      for (const node of ns.scanner._pending) {
        if (node.nodeType === Node.TEXT_NODE) ns.scanner.translateNode(node);
        else {
          ns.scanner.translateSubtree(node);
          ns.scanner.translateAttrs(node);
        }
      }
      ns.scanner._pending.clear();
    },

    // 停止监听
    stop() {
      if (ns.scanner._observer) {
        ns.scanner._observer.disconnect();
        ns.scanner._observer = null;
      }
      if (ns.scanner._timer) {
        clearTimeout(ns.scanner._timer);
        ns.scanner._timer = null;
      }
      ns.scanner._pending.clear();
    },
  };
})((window.FiverrCN = window.FiverrCN || {}));
