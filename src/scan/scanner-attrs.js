/**
 * Fiverr 中文翻译油猴脚本 — 展示属性翻译通道
 * path: src/scan/scanner-attrs.js
 * version: 0.1.1
 *
 * 职责：placeholder / title / aria-label / alt 的翻译与还原。
 * 与文本通道分离，避免 scanner.js 超过 200 行；只处理展示属性，不改表单值。
 */
((ns) => {
  'use strict';

  const ATTRS = ns.config.ATTRS;
  // 属性翻译的跳过宿主（自身不判定，避免把 input 的 placeholder 一并跳过）
  const ATTR_SKIP = 'code,pre,script,style,svg,math,[contenteditable="true"],[data-fc-skip]';

  // 属性映射：元素 -> { 属性名: { src, out } }
  ns.scanner.attrOriginals = new WeakMap();

  // 翻译单个元素的展示属性
  function translateEl(el) {
    let store = ns.scanner.attrOriginals.get(el);
    for (const attr of ATTRS) {
      const value = el.getAttribute(attr);
      const rec = store && store[attr];
      if (rec && value === rec.out) continue; // 仍是本脚本写入的译文
      if (rec) {
        delete store[attr]; // 页面已改写，丢弃旧映射
        if (!Object.keys(store).length) store = null;
      }
      if (!value) continue;
      const trimmed = value.trim();
      if (!trimmed || trimmed.length > ns.config.MAX_TEXT_LENGTH) continue;
      const translated = ns.translator.translate(trimmed, ns.scanner.lang);
      if (translated === null || translated === trimmed) continue;
      // 与文本通道一致：只替换正文，保留属性值的首尾空白
      const idx = value.indexOf(trimmed);
      const out = value.slice(0, idx) + translated + value.slice(idx + trimmed.length);
      if (!store) store = {};
      store[attr] = { src: value, out };
      el.setAttribute(attr, out);
      ns.scanner._markWrite(el, attr, out);
    }
    if (store) ns.scanner.attrOriginals.set(el, store);
    else ns.scanner.attrOriginals.delete(el);
  }

  // 翻译元素上的展示属性；页面改写同一属性时自动重译
  ns.scanner.translateAttrs = function (root) {
    if (!root || !ns.scanner.enabled) return;
    const panelHost = ns.panel && ns.panel._host;
    const allowed = (el) => {
      if (panelHost && panelHost.contains(el)) return false;
      return !el.closest(ATTR_SKIP);
    };
    // TreeWalker 不返回根节点本身，属性变更目标必须单独处理
    if (root.nodeType === 1 && allowed(root)) translateEl(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (el) => (allowed(el) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    });
    let el;
    while ((el = walker.nextNode())) translateEl(el);
  };

  // 还原元素属性（页面已改写时保留新值，交由下一次翻译处理）
  ns.scanner.restoreAttrs = function (root) {
    if (!root) return;
    const restoreEl = (el) => {
      const store = ns.scanner.attrOriginals.get(el);
      if (!store) return;
      for (const attr of Object.keys(store)) {
        if (el.getAttribute(attr) === store[attr].out) {
          el.setAttribute(attr, store[attr].src);
          ns.scanner._markWrite(el, attr, store[attr].src);
        }
      }
      ns.scanner.attrOriginals.delete(el);
    };
    if (root.nodeType === 1) restoreEl(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
    let el;
    while ((el = walker.nextNode())) restoreEl(el);
  };
})((window.FiverrCN = window.FiverrCN || {}));
