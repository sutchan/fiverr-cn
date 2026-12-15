/**
 * 模块清单（唯一来源）：build.mjs、check.mjs、dom-test.mjs 共用，避免顺序漂移
 * path: scripts/modules.mjs
 *
 * 数组顺序即合并顺序：core/config → core/dictionary → 词典子模块 → core/translator
 * → scan 扫描 → panel 面板 → main 入口。
 * 键为相对 src/ 的模块路径（不带 .js 后缀）：
 *   core/   配置、词典聚合器、翻译引擎
 *   dict/   业务域词条与动态规则
 *   scan/   DOM 扫描与属性通道
 *   panel/  控制面板
 */
export const MODULES = [
  'core/config',
  'core/dictionary',
  'dict/nav',
  'dict/categories',
  'dict/categories-plus',
  'dict/categories-tech',
  'dict/categories-tech-faq',
  'dict/home',
  'dict/home-search',
  'dict/listing',
  'dict/gig',
  'dict/profile',
  'dict/pages-plus',
  'dict/auth',
  'dict/common',
  'dict/account',
  'dict/settings',
  'dict/mira',
  'dict/seller',
  'dict/seller-orders',
  'dict/seller-profile',
  'dict/seller-earnings',
  'dict/seller-levels',
  'dict/seller-benefits',
  'dict/seller-referrals',
  'dict/seller-analytics',
  'dict/seller-analytics-plus',
  'dict/seller-levels-faq',
  'dict/gig-create',
  'dict/kickstart',
  'dict/seller-dialogs',
  'dict/pages-pro',
  'dict/pro-essential',
  'dict/community',
  'dict/support-chat',
  'dict/trust-safety',
  'dict/social-impact',
  'dict/help-center',
  'dict/auth-flow',
  'dict/contact-seller',
  'dict/pro-packages',
  'dict/about-us',
  'dict/how-it-works',
  'dict/guides',
  'dict/search-results',
  'dict/success-spotlights',
  'dict/checkout',
  'dict/patterns',
  'core/translator',
  'scan/scanner-inline',
  'scan/scanner',
  'scan/scanner-attrs',
  'scan/scanner-observer',
  'panel/panel-store',
  'panel/panel-style',
  'panel/panel-move',
  'panel/panel-dom',
  'panel/panel',
  'main',
];
