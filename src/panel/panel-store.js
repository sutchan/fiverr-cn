/**
 * Fiverr 中文翻译油猴脚本 — 面板设置持久化
 * path: src/panel/panel-store.js
 * version: 0.1.0
 *
 * 职责：读写 localStorage 中的面板设置（开关 / 语言 / 收起状态 / 位置）。
 * 全部字段做类型与枚举校验，异常一律回退默认值，避免坏数据让面板消失。
 */
((ns) => {
  'use strict';

  const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

  ns.panelStore = {
    load() {
      const def = { enabled: true, lang: ns.config.DEFAULT_LANG, collapsed: false, pos: null };
      try {
        const raw = localStorage.getItem(ns.config.STORAGE_KEY);
        if (!raw) return def;
        const p = JSON.parse(raw);
        const lang = ns.config.LANGUAGES.some((l) => l.code === p.lang) ? p.lang : def.lang;
        const pos = p.pos && isNum(p.pos.x) && isNum(p.pos.y) ? { x: p.pos.x, y: p.pos.y } : null;
        return {
          enabled: typeof p.enabled === 'boolean' ? p.enabled : def.enabled,
          lang,
          collapsed: p.collapsed === true,
          pos,
        };
      } catch (e) {
        return def;
      }
    },

    save(s) {
      try {
        localStorage.setItem(ns.config.STORAGE_KEY, JSON.stringify(s));
      } catch (e) {
        /* 隐私模式等场景下静默失败 */
      }
    },
  };
})((window.FiverrCN = window.FiverrCN || {}));
