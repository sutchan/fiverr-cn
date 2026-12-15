/**
 * 词典：编程与技术分类页（/categories/programming-tech 页面主体）
 * path: src/dict/categories-tech.js
 * version: 0.1.0
 *
 * 只收分类页独有的文案；一级/二级分类名由 categories.js、categories-plus.js 负责。
 * 平台品牌名（Wix / Webflow / GoDaddy / Squarespace / WooCommerce）保留原文，不收录。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // 页头
    'You think it. A programmer develops it.': {
      'zh-CN': '你想的，程序员来实现。',
      'zh-TW': '你想的，程式設計師來實現。',
    },
    'Most Popular in Programming & Tech': {
      'zh-CN': '编程与技术热门服务',
      'zh-TW': '程式設計與技術熱門服務',
    },

    // 热门服务横滑条
    'Python Developers': { 'zh-CN': 'Python 开发者', 'zh-TW': 'Python 開發者' },
    'HTML & CSS Developers': { 'zh-CN': 'HTML 与 CSS 开发者', 'zh-TW': 'HTML 與 CSS 開發者' },
    'JavaScript Developers': { 'zh-CN': 'JavaScript 开发者', 'zh-TW': 'JavaScript 開發者' },
    'WordPress Developers': { 'zh-CN': 'WordPress 开发者', 'zh-TW': 'WordPress 開發者' },
    'Shopify Developers': { 'zh-CN': 'Shopify 开发者', 'zh-TW': 'Shopify 開發者' },
    'Wix Developers': { 'zh-CN': 'Wix 开发者', 'zh-TW': 'Wix 開發者' },
    'iOS App Development': { 'zh-CN': 'iOS 应用开发', 'zh-TW': 'iOS 應用程式開發' },
    'Android App Development': { 'zh-CN': 'Android 应用开发', 'zh-TW': 'Android 應用程式開發' },
    'Unity Developers': { 'zh-CN': 'Unity 开发者', 'zh-TW': 'Unity 開發者' },

    // 项目经理横幅（其余句子在 categories-plus.js / pages-pro.js 已覆盖）
    'Big development project? We’ll handle it': {
      'zh-CN': '大型开发项目？交给我们。',
      'zh-TW': '大型開發專案？交給我們。',
    },

    // 分区标题与卡片标题
    'Explore Programming & Tech': { 'zh-CN': '探索编程与技术', 'zh-TW': '探索程式設計與技術' },
    Websites: { 'zh-CN': '网站', 'zh-TW': '網站' },
    'Application Development': { 'zh-CN': '应用开发', 'zh-TW': '應用程式開發' },
    'Website Platforms': { 'zh-CN': '建站平台', 'zh-TW': '架站平台' },
    'Support & Cybersecurity': { 'zh-CN': '技术支持与网络安全', 'zh-TW': '技術支援與網路安全' },
    'Blockchain & Cryptocurrency': { 'zh-CN': '区块链与加密货币', 'zh-TW': '區塊鏈與加密貨幣' },

    // 卡片内二级分类
    'Website Maintenance': { 'zh-CN': '网站维护', 'zh-TW': '網站維護' },
    'Custom Websites': { 'zh-CN': '定制网站', 'zh-TW': '客製網站' },
    'Full Stack Web Apps': { 'zh-CN': '全栈 Web 应用', 'zh-TW': '全端 Web 應用' },
    'Desktop Applications': { 'zh-CN': '桌面应用', 'zh-TW': '桌面應用程式' },
    'Chatbot Development': { 'zh-CN': '聊天机器人开发', 'zh-TW': '聊天機器人開發' },
    'Browser Extensions': { 'zh-CN': '浏览器扩展', 'zh-TW': '瀏覽器擴充功能' },
    'APIs & Integrations': { 'zh-CN': 'API 与集成', 'zh-TW': 'API 與整合' },
    Scripting: { 'zh-CN': '脚本开发', 'zh-TW': '腳本開發' },
    'Plugins Development': { 'zh-CN': '插件开发', 'zh-TW': '外掛開發' },
    'Mobile App Development': { 'zh-CN': '移动应用开发', 'zh-TW': '行動應用程式開發' },
    'Cross-platform Apps': { 'zh-CN': '跨平台应用', 'zh-TW': '跨平台應用' },
    'Mobile App Maintenance': { 'zh-CN': '移动应用维护', 'zh-TW': '行動應用維護' },
    'Development & MVP': { 'zh-CN': '开发与 MVP', 'zh-TW': '開發與 MVP' },
    'Troubleshooting & Improvements': { 'zh-CN': '排障与优化', 'zh-TW': '排錯與優化' },
    'Deployments & DevOps': { 'zh-CN': '部署与 DevOps', 'zh-TW': '部署與 DevOps' },
    'Consultation & Training': { 'zh-CN': '咨询与培训', 'zh-TW': '諮詢與培訓' },
    'Support & IT': { 'zh-CN': '技术支持与 IT', 'zh-TW': '技術支援與 IT' },
    'Cloud Computing': { 'zh-CN': '云计算', 'zh-TW': '雲端運算' },
    'DevOps Engineering': { 'zh-CN': 'DevOps 工程', 'zh-TW': 'DevOps 工程' },
    'Development for Streamers': { 'zh-CN': '主播定制开发', 'zh-TW': '實況主客製開發' },
    'Convert Files': { 'zh-CN': '文件格式转换', 'zh-TW': '檔案格式轉換' },
    'Blockchain Development & Solutions': {
      'zh-CN': '区块链开发与解决方案',
      'zh-TW': '區塊鏈開發與解決方案',
    },
    'Decentralized Apps (dApps)': { 'zh-CN': '去中心化应用（dApp）', 'zh-TW': '去中心化應用（dApp）' },
    'Coin Design & Tokenization': { 'zh-CN': '代币设计与通证化', 'zh-TW': '代幣設計與代幣化' },
    'Blockchain Security & Auditing': { 'zh-CN': '区块链安全与审计', 'zh-TW': '區塊鏈安全與審計' },
    'Exchange Platforms': { 'zh-CN': '交易所平台', 'zh-TW': '交易所平台' },
    'Electronics Engineering': { 'zh-CN': '电子工程', 'zh-TW': '電子工程' },
    'QA & Review': { 'zh-CN': '测试与评审', 'zh-TW': '測試與審查' },
    'User Testing': { 'zh-CN': '用户测试', 'zh-TW': '使用者測試' },
    'Online Coding Lessons': { 'zh-CN': '在线编程课程', 'zh-TW': '線上程式設計課程' },

    // 指南与相关服务
    'Guides related to Programming & Tech': {
      'zh-CN': '编程与技术相关指南',
      'zh-TW': '程式設計與技術相關指南',
    },
    'You might be interested in Programming & Tech': {
      'zh-CN': '你可能还会关注这些编程与技术相关服务',
      'zh-TW': '你可能還會關注這些程式設計與技術相關服務',
    },

    // 相关服务标签
    'Fivem Script': { 'zh-CN': 'Fivem 脚本', 'zh-TW': 'Fivem 腳本' },
    'Convert Website to App': { 'zh-CN': '网站转 App', 'zh-TW': '網站轉 App' },
    'Custom App': { 'zh-CN': '定制 App', 'zh-TW': '客製 App' },
    'Discord Server': { 'zh-CN': 'Discord 服务器', 'zh-TW': 'Discord 伺服器' },
    'Python Developer': { 'zh-CN': 'Python 开发者', 'zh-TW': 'Python 開發者' },
    'PHP Programmer': { 'zh-CN': 'PHP 程序员', 'zh-TW': 'PHP 程式設計師' },
    'Unity Developer': { 'zh-CN': 'Unity 开发者', 'zh-TW': 'Unity 開發者' },
    'Discord Chatbot': { 'zh-CN': 'Discord 聊天机器人', 'zh-TW': 'Discord 聊天機器人' },
    'Twitch Trivia Bot': { 'zh-CN': 'Twitch 问答机器人', 'zh-TW': 'Twitch 問答機器人' },
    'Shopify Expert': { 'zh-CN': 'Shopify 专家', 'zh-TW': 'Shopify 專家' },
    'Wix website builder': { 'zh-CN': 'Wix 建站', 'zh-TW': 'Wix 架站' },
    'Squarespace Programmer': { 'zh-CN': 'Squarespace 开发', 'zh-TW': 'Squarespace 開發' },
    'Roblox Scripter': { 'zh-CN': 'Roblox 脚本开发', 'zh-TW': 'Roblox 腳本開發' },
    'Bloxburg Builder': { 'zh-CN': 'Bloxburg 建造', 'zh-TW': 'Bloxburg 建造' },
    'Minecraft Builders': { 'zh-CN': 'Minecraft 建筑', 'zh-TW': 'Minecraft 建築' },
    'Wordpress Customization': { 'zh-CN': 'WordPress 定制', 'zh-TW': 'WordPress 客製' },
    'Book Formatting': { 'zh-CN': '书籍排版', 'zh-TW': '書籍排版' },
    'Custom Landing Page': { 'zh-CN': '定制落地页', 'zh-TW': '客製到達頁' },
    'Web Scraping': { 'zh-CN': '网页抓取', 'zh-TW': '網頁擷取' },
    'NFT Promotion': { 'zh-CN': 'NFT 推广', 'zh-TW': 'NFT 推廣' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
