/**
 * Fiverr 中文翻译油猴脚本 — 面板拖动与边界约束
 * path: src/panel/panel-move.js
 * version: 0.1.0
 *
 * 职责：按住标题栏拖动面板、把面板限制在视口内、位置持久化。
 * 位置使用 left/top 定位；拖动结束后只保存偏好，不触发整页重译。
 */
((ns) => {
  'use strict';

  const M = 8; // 距视口边缘的最小间距
  let attached = false; // attach 幂等：避免重复 init 叠加多个 window 级监听

  function clamp(host) {
    if (!host.style.left) return;
    const w = host.offsetWidth;
    const h = host.offsetHeight;
    const x = Math.min(Math.max(M, parseFloat(host.style.left) || M), innerWidth - w - M);
    const y = Math.min(Math.max(M, parseFloat(host.style.top) || M), innerHeight - h - M);
    host.style.left = Math.max(M, x) + 'px';
    host.style.top = Math.max(M, y) + 'px';
  }

  function savePos(host) {
    const r = host.getBoundingClientRect();
    const s = ns.panel.getState();
    s.pos = { x: Math.round(r.left), y: Math.round(r.top) };
    ns.panelStore.save(s);
  }

  ns.panelMove = {
    clamp,
    savePos,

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
      if (attached) return;
      attached = true;
      let sx = 0;
      let sy = 0;
      let ox = 0;
      let oy = 0;
      let on = false;

      const down = (e) => {
        if (e.button !== 0 || e.target.closest('button,input,label')) return;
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

      handle.addEventListener('pointerdown', down);
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
      let resizeTimer = null;
      window.addEventListener('resize', () => {
        clamp(host);
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => savePos(host), 200); // 连续改变窗口时只落盘一次
      });
    },
  };
})((window.FiverrCN = window.FiverrCN || {}));
