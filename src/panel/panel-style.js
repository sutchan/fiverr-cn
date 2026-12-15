/**
 * Fiverr 中文翻译油猴脚本 — 控制面板样式常量
 * path: src/panel/panel-style.js
 * version: 0.1.1
 *
 * 从 panel.js 拆出的纯样式表，避免面板模块超过 200 行；全部内联，避免与宿主样式冲突。
 */
((ns) => {
  'use strict';

  // 展开态面板宽度：收起/展开切换时由 panel.js 显式写回，避免丢失固定宽度
  const HOST_WIDTH = '236px';

  ns.panelStyle = {
    host: `position:fixed;right:16px;bottom:16px;box-sizing:border-box;width:${HOST_WIDTH};max-width:calc(100vw - 16px);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:12px;color:#e8e8e8;background:#111;border:1px solid #2c2c2c;border-radius:12px;box-shadow:0 10px 32px rgba(0,0,0,.42);padding:10px 10px 11px;display:flex;flex-direction:column;gap:9px`,
    hostWidth: HOST_WIDTH,
    head: 'display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:grab;user-select:none;touch-action:none',
    title: 'font-weight:600;font-size:12px;letter-spacing:.2px;white-space:nowrap',
    controls: 'display:flex;align-items:center;gap:7px',
    collapse: 'width:20px;height:18px;padding:0;border:0;border-radius:4px;background:transparent;color:#8f8f8f;font-size:14px;line-height:18px;cursor:pointer',
    status: 'font-size:11px;color:#8f8f8f',
    switch: 'position:relative;display:inline-flex;align-items:center;cursor:pointer',
    track: 'position:relative;display:inline-block;width:30px;height:16px;border-radius:8px;background:#1dbf73;transition:background .16s ease',
    knob: 'position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff;transition:transform .16s ease',
    toggle: 'position:absolute;top:0;left:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer',
    langGroup: 'display:flex;gap:2px;padding:2px;background:#1a1a1a;border:1px solid #2a2a2a;border-radius:8px',
    langBtn: 'flex:1 1 0;min-width:0;padding:6px 4px;border:0;border-radius:6px;background:transparent;color:#a3a3a3;font-family:inherit;font-size:12px;font-weight:500;line-height:1.2;white-space:nowrap;cursor:pointer;transition:background .16s ease,color .16s ease',
    footer: 'display:flex;align-items:baseline;gap:6px',
    note: 'flex:1 1 auto;min-width:0;font-size:10px;line-height:1.4;color:#6f6f6f;text-align:center',
    version: 'flex:0 0 auto;font-size:9px;line-height:1.4;color:#4f4f4f;letter-spacing:.2px;user-select:text',
  };

  // 面板语义化 ID：所有节点统一 fiverr-cn-panel-* 前缀，便于调试与自动化定位
  ns.panelIds = {
    head: 'fiverr-cn-panel-head',
    title: 'fiverr-cn-panel-title',
    controls: 'fiverr-cn-panel-controls',
    collapse: 'fiverr-cn-panel-collapse',
    status: 'fiverr-cn-panel-status',
    switch: 'fiverr-cn-panel-switch',
    toggle: 'fiverr-cn-panel-toggle',
    track: 'fiverr-cn-panel-track',
    knob: 'fiverr-cn-panel-knob',
    langGroup: 'fiverr-cn-panel-lang-group',
    langOption: 'fiverr-cn-panel-lang-',
    note: 'fiverr-cn-panel-note',
    footer: 'fiverr-cn-panel-footer',
    version: 'fiverr-cn-panel-version',
  };
})((window.FiverrCN = window.FiverrCN || {}));
