/**
 * 词典：帮助中心首页（help.fiverr.com）
 * path: src/dict/help-center.js
 * version: 0.1.0
 *
 * 只收导航、分类与通用按钮。具体知识库文章标题数量庞大且有固定编号，
 * 按需分批补，避免一次塞入上百条低复用词条。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    'How can we help you?': { 'zh-CN': '我们能帮你做什么？', 'zh-TW': '我們能幫你做什麼？' },
    'Top searches': { 'zh-CN': '热门搜索', 'zh-TW': '熱門搜尋' },
    'For Pro clients': { 'zh-CN': '面向 Pro 客户', 'zh-TW': '面向 Pro 客戶' },
    'Account settings & security': { 'zh-CN': '账户设置与安全', 'zh-TW': '帳戶設定與安全' },
    'Selling on Fiverr': { 'zh-CN': '在 Fiverr 上卖服务', 'zh-TW': '在 Fiverr 上賣服務' },
    'Order management': { 'zh-CN': '订单管理', 'zh-TW': '訂單管理' },
    'Withdrawals & finances': { 'zh-CN': '提现与资金', 'zh-TW': '提領與資金' },
    'Features & programs': { 'zh-CN': '功能与项目', 'zh-TW': '功能與計畫' },
    'Find a freelancer': { 'zh-CN': '寻找自由职业者', 'zh-TW': '尋找自由工作者' },
    'See all articles': { 'zh-CN': '查看全部文章', 'zh-TW': '查看全部文章' },
    'Search the help center': { 'zh-CN': '搜索帮助中心', 'zh-TW': '搜尋幫助中心' },
    'Search articles': { 'zh-CN': '搜索文章', 'zh-TW': '搜尋文章' },
    'Related articles': { 'zh-CN': '相关文章', 'zh-TW': '相關文章' },
    'Was this article helpful?': { 'zh-CN': '这篇文章有帮助吗？', 'zh-TW': '這篇文章有幫助嗎？' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
