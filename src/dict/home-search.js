/**
 * 词典：首页搜索框的建议词（快速搜索 / 热门搜索）
 * path: src/dict/home-search.js
 * version: 0.1.0
 *
 * 这些是 Fiverr 编辑维护的种子搜索词，会随时间轮换；只翻当前在线的固定条目，
 * 用户自己输入的查询与输入框的示例占位文案不翻。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // 快速搜索（整句式建议）
    'Develop WordPress website for a real estate agency': {
      'zh-CN': '为房产中介开发 WordPress 网站',
      'zh-TW': '為房地產仲介開發 WordPress 網站',
    },
    'WhatsApp AI chatbot for E-commerce': {
      'zh-CN': '面向电商的 WhatsApp AI 聊天机器人',
      'zh-TW': '面向電商的 WhatsApp AI 聊天機器人',
    },
    'Minimal feel logo and brand kit for a new fitness studio': {
      'zh-CN': '新健身工作室的极简风 Logo 与品牌套件',
      'zh-TW': '新健身工作室的極簡風 Logo 與品牌套件',
    },

    // 热门搜索（短语式标签）
    'Wix website redesign': { 'zh-CN': 'Wix 网站改版', 'zh-TW': 'Wix 網站改版' },
    'Build Squarespace website': { 'zh-CN': '搭建 Squarespace 网站', 'zh-TW': '架設 Squarespace 網站' },
    'AI movie trailer': { 'zh-CN': 'AI 电影预告片', 'zh-TW': 'AI 電影預告片' },
    'QuickBooks clean up': { 'zh-CN': 'QuickBooks 账目整理', 'zh-TW': 'QuickBooks 帳目整理' },
    'Female voiceover': { 'zh-CN': '女声配音', 'zh-TW': '女聲配音' },
    'YouTube channel monetization': { 'zh-CN': 'YouTube 频道变现', 'zh-TW': 'YouTube 頻道變現' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
