/**
 * Fiverr 中文翻译油猴脚本 — 控制面板 DOM 构建
 * path: src/panel/panel-dom.js
 * version: 0.1.1
 *
 * 职责：用 createElement 构建面板结构、绑定开关/收起事件、生成语言按钮。
 * 从 panel.js 拆出，控制器只负责状态与渲染，避免单文件逼近 200 行。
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
      'aria-labelledby': ID.title,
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
      'aria-controls': `${ID.langGroup} ${ID.note}`,
      'data-fc-role': 'collapse',
      text: '−',
    });
    const status = el('span', CSS.status, {
      id: ID.status,
      'aria-live': 'polite',
      'aria-atomic': 'true',
      'data-fc-role': 'status',
      text: '开启',
    });
    const track = el('span', CSS.track, { id: ID.track, 'aria-hidden': 'true' });
    const knob = el('span', CSS.knob, { id: ID.knob, 'aria-hidden': 'true' });
    const toggle = el('input', CSS.toggle, {
      id: ID.toggle,
      type: 'checkbox',
      role: 'switch',
      'aria-label': '翻译开关',
      'data-fc-role': 'toggle',
    });
    const label = el('label', CSS.switch, {
      id: ID.switch,
      'data-fc-role': 'switch-label',
    });
    track.appendChild(knob);
    label.append(track, toggle);

    const controls = el('span', CSS.controls, {
      id: ID.controls,
      'data-fc-role': 'panel-controls',
    });
    controls.append(collapse, status, label);
    const head = el('div', CSS.head, { id: ID.head, 'data-fc-role': 'drag-handle' });
    head.append(title, controls);

    const langGroup = el('div', CSS.langGroup, {
      id: ID.langGroup,
      role: 'group',
      'aria-label': '目标语言',
      'data-fc-role': 'language-switcher',
    });
    const note = el('div', CSS.note, {
      id: ID.note,
      'data-fc-role': 'privacy-note',
      text: '本地词典翻译 · 不上传数据',
    });
    // 版本角标固定在面板底部右侧，便于用户与问题反馈确认正在运行的版本
    const version = el('span', CSS.version, {
      id: ID.version,
      'data-fc-role': 'version',
      title: `当前版本 ${ns.config.VERSION}`,
      text: `v${ns.config.VERSION}`,
    });
    const footer = el('div', CSS.footer, {
      id: ID.footer,
      'data-fc-role': 'panel-footer',
    });
    footer.append(note, version);

    host.append(head, langGroup, footer);
    ns.panel._ui = {
      host,
      head,
      title,
      controls,
      collapse,
      status,
      toggle,
      track,
      knob,
      langGroup,
      footer,
      note,
      version,
    };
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

  ns.panelDom = { el, buildPanel };
})((window.FiverrCN = window.FiverrCN || {}));
