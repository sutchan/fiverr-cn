/**
 * Fiverr 中文翻译油猴脚本 — 控制面板 UI 与持久化模块
 * path: src/panel/panel.js
 * version: 0.1.1
 *
 * 职责：浮动控制面板（开关 + 语言切换 + 收起/拖动）+ localStorage 持久化。
 * 样式表与语义化 ID 拆到 panel-style.js；面板为 fixed 独立浮层，不进入页面布局流。
 * 约束：面板自身带 data-fc-skip，绝不参与翻译；DOM 全程 createElement，不写 innerHTML。
 */
((ns) => {
  'use strict';

  const ID = ns.panelIds;
  const CSS = ns.panelStyle;
  const el = ns.panelDom.el;

  ns.panel = {
    _state: null,
    _host: null,
    _ui: null,

    getState() {
      return ns.panel._state;
    },

    // 初始化面板并应用初始状态
    init() {
      if (!document.body) return;
      if (!ns.panel._state) ns.panel._state = ns.panelStore.load();
      ns.panel.ensureMounted();
      ns.panel.apply(ns.panel._state);
    },

    // 确保面板仍挂在当前 body 上；body 被 SPA 整体替换后重建
    ensureMounted() {
      if (!document.body) return;
      if (ns.panel._host && ns.panel._host.isConnected) return;
      if (ns.panel._host) {
        ns.panelMove.detach();
        ns.panel._host = null;
        ns.panel._ui = null;
      }
      if (!ns.panel._state) ns.panel._state = ns.panelStore.load();
      ns.panel._host = ns.panelDom.buildPanel(ns.panel._state);
      ns.panel._applyUi(ns.panel._state);
    },

    // 更新状态（持久化 + 应用翻译）
    setState(s) {
      ns.panel._state = s;
      ns.panelStore.save(s);
      ns.panel.apply(s);
    },

    // 仅更新面板偏好（收起 / 位置），不触发整页重译
    setPrefs(patch) {
      const s = ns.panel.getState();
      Object.assign(s, patch);
      ns.panelStore.save(s);
      ns.panel._applyUi(s);
    },

    // 应用状态：通知 scanner 并刷新 UI
    apply(s) {
      ns.scanner.applyState(s);
      ns.panel._applyUi(s);
    },

    _applyUi(s) {
      const ui = ns.panel._ui;
      if (!ui) return;
      ui.toggle.checked = s.enabled;
      ui.toggle.setAttribute('aria-checked', s.enabled ? 'true' : 'false');
      ui.track.style.background = s.enabled ? '#1dbf73' : '#3f3f3f';
      ui.knob.style.transform = s.enabled ? 'translateX(14px)' : 'translateX(0)';
      ui.status.textContent = s.enabled ? '开启' : '关闭';
      ui.status.style.color = s.enabled ? '#ededed' : '#8f8f8f';

      // 收起：隐藏语言组、底部说明与版本角标，标题缩为「Fiverr 中译」，宽度自适应
      const collapsed = !!s.collapsed;
      ui.langGroup.style.display = collapsed ? 'none' : 'flex';
      ui.footer.style.display = collapsed ? 'none' : 'flex';
      ui.note.style.display = collapsed ? 'none' : 'block';
      ui.version.style.display = collapsed ? 'none' : 'inline';
      ui.status.style.display = collapsed ? 'none' : 'inline';
      ui.title.textContent = collapsed ? 'Fiverr 中译' : 'Fiverr 中文翻译';
      ui.collapse.textContent = collapsed ? '+' : '−';
      ui.collapse.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      const label = collapsed ? '展开面板' : '收起面板';
      ui.collapse.title = label;
      ui.collapse.setAttribute('aria-label', label);
      ui.host.style.width = collapsed ? 'auto' : CSS.hostWidth; // 展开时写回固定宽度
      ns.panelMove.clamp(ui.host);

      ns.panel._renderLangButtons(s.lang);
    },

    // 生成语言按钮（ID 按语言代码派生，便于断言与自动化点击）
    _buildLangButtons(group) {
      group.textContent = '';
      for (const l of ns.config.LANGUAGES) {
        const b = el('button', CSS.langBtn, {
          id: ID.langOption + l.code.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          type: 'button',
          title: l.name,
          'data-lang': l.code,
          'data-fc-role': 'lang-option',
          text: l.label,
        });
        b.addEventListener('mouseenter', () => {
          if (b.dataset.active === '0') b.style.background = 'rgba(255,255,255,.07)';
        });
        b.addEventListener('mouseleave', () => {
          if (b.dataset.active === '0') b.style.background = 'transparent';
        });
        b.addEventListener('click', () => {
          const s = ns.panel.getState();
          s.lang = l.code;
          ns.panel.setState(s);
        });
        group.appendChild(b);
      }
    },

    // 按当前语言高亮按钮（选中为品牌绿胶囊，未选中透明）
    _renderLangButtons(activeLang) {
      const ui = ns.panel._ui;
      if (!ui || !ui.langGroup) return;
      for (const b of ui.langGroup.querySelectorAll('button')) {
        const active = b.dataset.lang === activeLang;
        b.dataset.active = active ? '1' : '0';
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.style.background = active ? '#1dbf73' : 'transparent';
        b.style.color = active ? '#07130d' : '#a3a3a3';
        b.style.fontWeight = active ? '600' : '500';
      }
    },
  };
})((window.FiverrCN = window.FiverrCN || {}));
