/**
 * Fiverr 中文翻译油猴脚本 — DOM 动态监听模块
 * path: src/scan/scanner-observer.js
 * version: 0.1.1
 *
 * 职责：MutationObserver 生命周期、增量节点收集、body 替换重挂与手动 rescan。
 * 监听 documentElement 而非 body：body 被整页替换时仍能收到 childList 事件。
 * 自身写入产生的 characterData / attributes 记录在 flush 后丢弃，避免重复队列。
 */
((ns) => {
  'use strict';

  const s = ns.scanner;
  const ATTR_FILTER = ns.config.ATTRS;
  const DEBOUNCE = ns.config.OBSERVE_DEBOUNCE_MS;

  s._observer = null;
  s._timer = null;
  s._pending = new Set();
  s._body = null;

  function inBody(node) {
    const body = document.body;
    if (!body || !node) return false;
    return node === body || body.contains(node);
  }

  function clearPending() {
    s._pending.clear();
  }

  // 判断记录是否由脚本自身写入触发；命中则消费期望值并跳过
  function consumeSelfWrite(target, type, attr) {
    const rec = s.selfWrites.get(target);
    if (!rec) return false;
    const key = type === 'characterData' ? '#text' : attr;
    if (!Object.prototype.hasOwnProperty.call(rec, key)) return false;
    const current = type === 'characterData' ? target.nodeValue : target.getAttribute(attr);
    if (current !== rec[key]) return false;
    delete rec[key];
    if (!Object.keys(rec).length) s.selfWrites.delete(target);
    return true;
  }

  // 挂载监听；重复 start 幂等，body 未就绪时由 main 重试
  function start() {
    if (s._observer || !document.body) return;
    s._body = document.body;
    s._observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'characterData') {
          if (consumeSelfWrite(r.target, 'characterData')) continue;
          if (inBody(r.target)) s._pending.add(r.target);
        } else if (r.type === 'attributes') {
          if (consumeSelfWrite(r.target, 'attributes', r.attributeName)) continue;
          if (inBody(r.target)) s._pending.add(r.target);
        } else if (r.type === 'childList') {
          for (const n of r.addedNodes) {
            if (inBody(n)) s._pending.add(n);
          }
        }
      }
      if (s._timer) clearTimeout(s._timer);
      s._timer = setTimeout(flush, DEBOUNCE);
    });
    s._observer.observe(document.documentElement || document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTR_FILTER,
    });
  }

  // 防抖回调：增量翻译；body 被替换时重挂 listener 并恢复面板
  function flush() {
    s._timer = null;
    if (!s.enabled || !document.body) {
      clearPending();
      return;
    }
    if (s._body !== document.body) {
      stop();
      start();
      if (ns.panel && typeof ns.panel.ensureMounted === 'function') {
        ns.panel.ensureMounted();
      }
      s.translateAll();
      return;
    }

    // 先换新 Set：翻译写入触发的记录留到下一轮，不污染本轮遍历
    const pending = s._pending;
    s._pending = new Set();
    for (const node of pending) {
      try {
        if (node.nodeType === Node.TEXT_NODE) s.translateNode(node);
        else {
          s.translateSubtree(node);
          s.translateAttrs(node);
        }
      } catch (e) {
        // 单节点异常不阻塞其他文案；节点可能已被 React 卸载
      }
    }
  }

  // 停止监听并清空待处理队列
  function stop() {
    if (s._observer) {
      s._observer.disconnect();
      s._observer = null;
    }
    if (s._timer) {
      clearTimeout(s._timer);
      s._timer = null;
    }
    clearPending();
    s._body = null;
  }

  // 手动全量重扫；body 已替换时先重挂监听与面板
  function rescan() {
    if (!document.body) return;
    if (s._body !== document.body) {
      stop();
      start();
      if (ns.panel && typeof ns.panel.ensureMounted === 'function') {
        ns.panel.ensureMounted();
      }
    }
    s.translateAll();
  }

  s.start = start;
  s.stop = stop;
  s.rescan = rescan;
  s._flush = flush;
  s._clearPending = clearPending;
})((window.FiverrCN = window.FiverrCN || {}));
