/**
 * Fiverr 中文翻译油猴脚本 — 控制面板 UI 与持久化模块
 * path: src/panel/panel.js
 * version: 0.1.0
 *
 * 职责：浮动控制面板（开关 + 语言切换 + 收起/拖动）+ localStorage 持久化。
 * 样式表与语义化 ID 拆到 panel-style.js；面板为 fixed 独立浮层，不进入页面布局流。
 * 约束：面板自身带 data-fc-skip，绝不参与翻译；DOM 全程 createElement，不写 innerHTML。
 */
((ns) => {
  'use strict';

  const ID = ns.panelIds;
  const CSS = ns.panelStyle;

  // 元素工厂：样式与属性一次创建，避免 innerHTML 注入面
  function el(tag, css, attrs) {
    const node = document.createElement(tag);
    if (css) node.style.cssText = css;
    if (attrs) {
      for (const key of Object.keys(attrs)) {
        if (key === 'text') node.textContent = attrs[key];
        else node.setAttribute(key, attrs[key]);
      }
    }
    return node;
  }

  // 构建面板 DOM（返回 host，并把关键节点存进 ns.panel._ui）
  function buildPanel(state) {
    const host = el('div', CSS.host, {
      id: ns.config.PANEL_ID,
      role: 'region',
      'aria-label': 'Fiverr 中文翻译控制面板',
      'data-fc-skip': '',
      'data-fc-role': 'control-panel',
    });
    host.style.zIndex = String(ns.config.PANEL_Z_INDEX);

    const title = el('span', CSS.title, { id: ID.title, text: 'Fiverr 中文翻译' });
    const collapse = el('button', CSS.collapse, {
      id: ID.collapse,
      type: 'button',
      title: '收起面板',
      'aria-label': '收起面板',
      text: '−',
    });
    const status = el('span', CSS.status, { id: ID.status, text: '开启' });
    const track = el('span', CSS.track, { id: ID.track });
    const knob = el('span', CSS.knob, { id: ID.knob });
    const toggle = el('input', CSS.toggle, {
      id: ID.toggle,
      type: 'checkbox',
      'aria-label': '翻译开关',
      'data-fc-role': 'toggle',
    });
    const label = el('label', CSS.switch, { id: ID.switch });
    track.appendChild(knob);
    label.append(track, toggle);

    const controls = el('span', CSS.controls, { id: ID.controls });
    controls.append(collapse, status, label);
    const head = el('div', CSS.head, { id: ID.head });
    head.append(title, controls);

    const langGroup = el('div', CSS.langGroup, {
      id: ID.langGroup,
      role: 'group',
      'aria-label': '目标语言',
    });
    const note = el('div', CSS.note, {
      id: ID.note,
      text: '本地词典翻译 · 不上传数据',
    });

    host.append(head, langGroup, note);
    ns.panel._ui = { host, head, title, controls, collapse, status, toggle, track, knob, langGroup, note };
    document.body.appendChild(host);

    toggle.addEventListener('change', () => {
      const s = ns.panel.getState();
      s.enabled = toggle.checked;
      ns.panel.setState(s);
    });
    collapse.addEventListener('click', (e) => {
      e.stopPropagation();
      ns.panel.setPrefs({ collapsed: !ns.panel.getState().collapsed });
    });

    ns.panel._buildLangButtons(langGroup);
    ns.panelMove.applyPos(host, state.pos);
    ns.panelMove.attach(host, head);
    return host;
  }

  ns.panel = {
    _state: null,
    _host: null,
    _ui: null,

    getState() {
      return ns.panel._state;
    },

    // 初始化面板并应用初始状态
    init() {
      if (ns.panel._host || !document.body) return;
      ns.panel._state = ns.panelStore.load();
      ns.panel._host = buildPanel(ns.panel._state);
      ns.panel.apply(ns.panel._state);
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
      ui.track.style.background = s.enabled ? '#1dbf73' : '#3f3f3f';
      ui.knob.style.transform = s.enabled ? 'translateX(14px)' : 'translateX(0)';
      ui.status.textContent = s.enabled ? '开启' : '关闭';
      ui.status.style.color = s.enabled ? '#ededed' : '#8f8f8f';

      // 收起：隐藏语言组、说明与状态文字，标题缩为「Fiverr 中译」，宽度自适应
      const collapsed = !!s.collapsed;
      ui.langGroup.style.display = collapsed ? 'none' : 'flex';
      ui.note.style.display = collapsed ? 'none' : 'block';
      ui.status.style.display = collapsed ? 'none' : 'inline';
      ui.title.textContent = collapsed ? 'Fiverr 中译' : 'Fiverr 中文翻译';
      ui.collapse.textContent = collapsed ? '+' : '−';
      const label = collapsed ? '展开面板' : '收起面板';
      ui.collapse.title = label;
      ui.collapse.setAttribute('aria-label', label);
      ui.host.style.width = collapsed ? 'auto' : ''; // 展开时回落到 CSS 宽度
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
