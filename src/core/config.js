/**
 * Fiverr 中文翻译油猴脚本 — 配置与常量模块
 * path: src/core/config.js
 * version: 0.1.1
 */
((ns) => {
  'use strict';

  ns.config = {
    // 脚本版本：源码里是占位符，由 scripts/build.mjs 在构建时替换成根目录 VERSION
    VERSION: '__FC_VERSION__',

    // 目标语言（顺序即语言优先级：简中 → 繁中 → 英文）
    LANGUAGES: [
      { code: 'zh-CN', label: '简中', name: '简体中文' },
      { code: 'zh-TW', label: '繁中', name: '繁體中文' },
      { code: 'en', label: 'EN', name: 'English' },
    ],

    // 默认目标语言
    DEFAULT_LANG: 'zh-CN',

    // localStorage 键
    STORAGE_KEY: 'fiverr-cn:settings',

    // 动态监听防抖（毫秒）
    OBSERVE_DEBOUNCE_MS: 160,

    // 单个文本节点 / 属性值的翻译上限：超过视为长文或用户内容，保持原文
    MAX_TEXT_LENGTH: 1500,

    // 不翻译的宿主元素（其内部文本保持原文，避免破坏代码/输入/富文本）
    // select 整体跳过；其下 option 的下拉项文案由 scanner 例外放行（仅改文本、不改表单值）
    SKIP_SELECTORS: [
      'script',
      'style',
      'noscript',
      'template',
      'textarea',
      'input',
      'select',
      'code',
      'pre',
      'kbd',
      'samp',
      'var',
      'svg',
      'math',
      '[contenteditable="true"]',
      '[data-fc-skip]',
      '.monaco-editor',
      '.cm-editor',
      '#fiverr-cn-panel',
    ],

    // 可翻译的展示属性（仅展示型，不影响表单值）
    ATTRS: ['placeholder', 'title', 'aria-label', 'alt'],

    // 控制面板配置
    PANEL_ID: 'fiverr-cn-panel',
    PANEL_Z_INDEX: 2147483000,

    // PerimeterX 人机验证页标题：命中后不注入面板、不翻译，避免干扰验证
    CHALLENGE_TITLE: 'It needs a human touch',
  };
})((window.FiverrCN = window.FiverrCN || {}));
