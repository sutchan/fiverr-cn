/**
 * Fiverr 中文翻译油猴脚本 — 面板拖动与边界约束
 * path: src/panel/panel-move.js
 * version: 0.1.1
 *
 * 职责：按住标题栏拖动面板、把面板限制在视口内、位置持久化。
 * 位置使用 left/top 定位；attach 保存清理函数，body 重建时可完整解绑旧监听。
 */
((ns) => {
  'use strict';

  const M = 8; // 距视口边缘的最小间距
  let cleanup = null; // 当前面板的事件清理函数；非空时 attach 幂等
  let resizeTimer = null;

  function clamp(host) {
    if (!host.style.left) return;
    const w = host.offsetWidth;
    const h = host.offsetHeight;
    const maxX = Math.max(M, window.innerWidth - w - M);
    const maxY = Math.max(M, window.innerHeight - h - M);
    const x = Math.min(Math.max(M, parseFloat(host.style.left) || M), maxX);
    const y = Math.min(Math.max(M, parseFloat(host.style.top) || M), maxY);
    host.style.left = x + 'px';
    host.style.top = y + 'px';
  }

  function savePos(host) {
    const s = ns.panel.getState();
    if (!s) return;
    const r = host.getBoundingClientRect();
    s.pos = { x: Math.round(r.left), y: Math.round(r.top) };
    ns.panelStore.save(s);
  }

  // 解除当前面板的 window / handle 监听，避免 body 重建后残留旧闭包
  function detach() {
    if (!cleanup) return;
    const fn = cleanup;
    cleanup = null;
    fn();
  }

  ns.panelMove = {
    clamp,
    savePos,
    detach,

    // 初始化位置（无记录则保持右下角默认）
    applyPos(host, pos) {
      if (!pos) return;
      host.style.right = 'auto';
      host.style.bottom = 'auto';
      host.style.left = pos.x + 'px';
      host.style.top = pos.y + 'px';
      clamp(host);
    },

    // 让标题栏可拖动；按钮 / 开关 / 输入不触发拖动
    attach(host, handle) {
      if (cleanup) return;
      let sx = 0;
      let sy = 0;
      let ox = 0;
      let oy = 0;
      let on = false;

      const down = (e) => {
        if (e.button !== 0 || !e.target || typeof e.target.closest !== 'function') return;
        if (e.target.closest('button,input,label')) return;
        const r = host.getBoundingClientRect();
        host.style.right = 'auto';
        host.style.bottom = 'auto';
        host.style.left = r.left + 'px';
        host.style.top = r.top + 'px';
        sx = e.clientX;
        sy = e.clientY;
        ox = r.left;
        oy = r.top;
        on = true;
        handle.style.cursor = 'grabbing';
        e.preventDefault();
      };

      const move = (e) => {
        if (!on) return;
        host.style.left = ox + e.clientX - sx + 'px';
        host.style.top = oy + e.clientY - sy + 'px';
        clamp(host);
      };

      const up = () => {
        if (!on) return;
        on = false;
        // 恢复 grab 而非清空：clear 会连 cssText 里的 cursor:grab 一并删掉
        handle.style.cursor = 'grab';
        savePos(host);
      };

      const onResize = () => {
        clamp(host);
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => savePos(host), 200); // 连续改变窗口时只落盘一次
      };

      handle.addEventListener('pointerdown', down);
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
      window.addEventListener('resize', onResize);

      cleanup = () => {
        handle.removeEventListener('pointerdown', down);
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        window.removeEventListener('resize', onResize);
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = null;
      };
    },
  };
})((window.FiverrCN = window.FiverrCN || {}));
