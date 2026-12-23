// ==UserScript==
// @name         Fiverr 汉化脚本（离线词典·简繁英切换）
// @name:en      Fiverr Chinese Translator
// @namespace    https://github.com/sutchan/fiverr-cn
// @homepageURL  https://github.com/sutchan/fiverr-cn
// @supportURL   https://github.com/sutchan/fiverr-cn/issues
// @downloadURL  https://raw.githubusercontent.com/sutchan/fiverr-cn/main/dist/fiverr-cn.user.js
// @updateURL    https://raw.githubusercontent.com/sutchan/fiverr-cn/main/dist/fiverr-cn.user.js
// @version      0.2.15
// @description  Fiverr 界面汉化油猴脚本：内置离线本地词典，零网络请求，只翻界面、不动机翻 Gig 标题、评价与聊天内容；支持简体/繁体/English 一键切换与还原，SPA 动态页面自动跟随。
// @description:en  Localizes the Fiverr.com and mira.fiverr.com UI into Simplified/Traditional Chinese with a built-in offline dictionary; zero network requests, fully reversible, SPA-friendly. Gig titles, reviews and chat messages stay in English.
// @author       sutchan
// @license      MIT
// @compatible   chrome
// @compatible   edge
// @compatible   firefox
// @compatible   safari
// @match        https://www.fiverr.com/*
// @match        https://fiverr.com/*
// @match        https://mira.fiverr.com/*
// @match        https://pro.fiverr.com/*
// @match        https://community.fiverr.com/*
// @match        https://help.fiverr.com/*
// @match        https://auth.fiverr.com/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==

/* ============================================================
 * 本文件由 scripts/build.mjs 自动生成，请勿直接编辑。
 * 源码位于 src/ 目录，修改后运行 npm run build 重新生成。
 * ============================================================ */

((ns) => {
  'use strict';
  ns.config = {
    VERSION: '0.2.15',
    LANGUAGES: [
      { code: 'zh-CN', label: '简中', name: '简体中文' },
      { code: 'zh-TW', label: '繁中', name: '繁體中文' },
      { code: 'en', label: 'EN', name: 'English' },
    ],
    DEFAULT_LANG: 'zh-CN',
    STORAGE_KEY: 'fiverr-cn:settings',
    OBSERVE_DEBOUNCE_MS: 160,
    MAX_TEXT_LENGTH: 1500,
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
    ATTRS: ['placeholder', 'title', 'aria-label', 'alt'],
    PANEL_ID: 'fiverr-cn-panel',
    PANEL_Z_INDEX: 2147483000,
    CHALLENGE_TITLE: 'It needs a human touch',
  };
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  const BLOCKED_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
  ns.dictionary = {
    entries: Object.create(null),
    patterns: [],
    version: 0,
    months: {
      Jan: 1,
      Feb: 2,
      Mar: 3,
      Apr: 4,
      May: 5,
      Jun: 6,
      Jul: 7,
      Aug: 8,
      Sep: 9,
      Sept: 9,
      Oct: 10,
      Nov: 11,
      Dec: 12,
    },
    monthsFull: {
      January: 1,
      February: 2,
      March: 3,
      April: 4,
      May: 5,
      June: 6,
      July: 7,
      August: 8,
      September: 9,
      October: 10,
      November: 11,
      December: 12,
    },
    add(entries, patterns) {
      const target = ns.dictionary.entries;
      let changed = false;
      for (const key of Object.keys(entries || {})) {
        if (BLOCKED_KEYS.has(key)) continue;
        Object.defineProperty(target, key, {
          value: entries[key],
          enumerable: true,
          configurable: true,
          writable: true,
        });
        changed = true;
      }
      if (patterns && patterns.length) {
        ns.dictionary.patterns.push(...patterns);
        changed = true;
      }
      if (changed) ns.dictionary.version += 1;
    },
  };
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Skip to content': { 'zh-CN': '跳到内容', 'zh-TW': '跳到內容' },
    'Home': { 'zh-CN': '首页', 'zh-TW': '首頁' },
    'Sidebar menu': { 'zh-CN': '侧边菜单', 'zh-TW': '側邊選單' },
    'Open menu': { 'zh-CN': '打开菜单', 'zh-TW': '開啟選單' },
    'Close menu': { 'zh-CN': '关闭菜单', 'zh-TW': '關閉選單' },
    'Freelance on Fiverr': { 'zh-CN': '在 Fiverr 接单', 'zh-TW': '在 Fiverr 接案' },
    'Connect to your AI': { 'zh-CN': '连接你的 AI', 'zh-TW': '連接你的 AI' },
    'Your job descriptions': { 'zh-CN': '你的职位描述', 'zh-TW': '你的職位描述' },
    'Post a job description': { 'zh-CN': '发布职位描述', 'zh-TW': '發布職位描述' },
    'Billing and payments': { 'zh-CN': '账单与付款', 'zh-TW': '帳單與付款' },
    'Become a Seller': { 'zh-CN': '成为卖家', 'zh-TW': '成為賣家' },
    'Exclusive features': { 'zh-CN': '专属功能', 'zh-TW': '專屬功能' },
    'Invite your teammates': { 'zh-CN': '邀请你的团队成员', 'zh-TW': '邀請你的團隊成員' },
    'Let us find your freelancer': { 'zh-CN': '让我们为你寻找自由职业者', 'zh-TW': '讓我們為你尋找自由工作者' },
    'Search for top talent on Fiverr directly from your AI tools.': {
      'zh-CN': '直接从你的 AI 工具中搜索 Fiverr 上的顶尖人才。',
      'zh-TW': '直接從你的 AI 工具中搜尋 Fiverr 上的頂尖人才。',
    },
    'Learn more about Fiverr MCP': { 'zh-CN': '了解 Fiverr MCP', 'zh-TW': '了解 Fiverr MCP' },
    'Sign in': { 'zh-CN': '登录', 'zh-TW': '登入' },
    'Join': { 'zh-CN': '注册', 'zh-TW': '註冊' },
    'Join Fiverr': { 'zh-CN': '注册 Fiverr', 'zh-TW': '註冊 Fiverr' },
    'English': { 'zh-CN': '英语', 'zh-TW': '英語' },
    'Open accessibility menu': { 'zh-CN': '打开无障碍菜单', 'zh-TW': '開啟無障礙選單' },
    'Page sections': { 'zh-CN': '页面分区', 'zh-TW': '頁面分區' },
    'Business essentials': { 'zh-CN': '企业服务', 'zh-TW': '企業服務' },
    'All categories': { 'zh-CN': '全部分类', 'zh-TW': '全部分類' },
    'Freelancer stories': { 'zh-CN': '自由职业者故事', 'zh-TW': '自由工作者故事' },
    'AI experts': { 'zh-CN': 'AI 专家', 'zh-TW': 'AI 專家' },
    'FAQ': { 'zh-CN': '常见问题', 'zh-TW': '常見問題' },
    'FAQs': { 'zh-CN': '常见问题', 'zh-TW': '常見問題' },
    'What service are you looking for today?': { 'zh-CN': '今天需要什么服务？', 'zh-TW': '今天需要什麼服務？' },
    'Search for any service': { 'zh-CN': '搜索任意服务', 'zh-TW': '搜尋任意服務' },
    'Search services': { 'zh-CN': '搜索服务', 'zh-TW': '搜尋服務' },
    'Explore marketplace': { 'zh-CN': '探索市场', 'zh-TW': '探索市場' },
    'Quick search': { 'zh-CN': '快速搜索', 'zh-TW': '快速搜尋' },
    'Trending searches': { 'zh-CN': '热门搜索', 'zh-TW': '熱門搜尋' },
    'Trusted by': { 'zh-CN': '深受信赖', 'zh-TW': '深受信賴' },
    'Categories': { 'zh-CN': '分类', 'zh-TW': '分類' },
    'For Clients': { 'zh-CN': '面向客户', 'zh-TW': '面向客戶' },
    'For Freelancers': { 'zh-CN': '面向自由职业者', 'zh-TW': '面向自由工作者' },
    'Business Solutions': { 'zh-CN': '企业解决方案', 'zh-TW': '企業解決方案' },
    'Company': { 'zh-CN': '公司', 'zh-TW': '公司' },
    'How Fiverr Works': { 'zh-CN': 'Fiverr 如何运作', 'zh-TW': 'Fiverr 如何運作' },
    'Mira': { 'zh-CN': 'Mira', 'zh-TW': 'Mira' },
    'Customer Success Stories': { 'zh-CN': '客户成功案例', 'zh-TW': '客戶成功案例' },
    'Fiverr for Nonprofits': { 'zh-CN': 'Fiverr 公益计划', 'zh-TW': 'Fiverr 公益計畫' },
    'Fiverr Guides': { 'zh-CN': 'Fiverr 指南', 'zh-TW': 'Fiverr 指南' },
    'Become a Fiverr Freelancer': { 'zh-CN': '成为 Fiverr 自由职业者', 'zh-TW': '成為 Fiverr 自由工作者' },
    'Become an Agency': { 'zh-CN': '成为代理机构', 'zh-TW': '成為代理商' },
    'Community Hub': { 'zh-CN': '社区中心', 'zh-TW': '社群中心' },
    'Forum': { 'zh-CN': '论坛', 'zh-TW': '論壇' },
    'Events': { 'zh-CN': '活动', 'zh-TW': '活動' },
    'Fiverr Pro': { 'zh-CN': 'Fiverr Pro', 'zh-TW': 'Fiverr Pro' },
    'Project Management Service': { 'zh-CN': '项目管理服务', 'zh-TW': '專案管理服務' },
    'Expert Sourcing Service': { 'zh-CN': '专家寻源服务', 'zh-TW': '專家尋源服務' },
    'AutoDS - Dropshipping Tool': { 'zh-CN': 'AutoDS - 代发货工具', 'zh-TW': 'AutoDS - 代發貨工具' },
    'Digis - Software Development': { 'zh-CN': 'Digis - 软件开发', 'zh-TW': 'Digis - 軟體開發' },
    'AI store builder': { 'zh-CN': 'AI 建店工具', 'zh-TW': 'AI 建店工具' },
    'Fiverr Logo Maker': { 'zh-CN': 'Fiverr Logo 制作器', 'zh-TW': 'Fiverr Logo 製作器' },
    'API reference': { 'zh-CN': 'API 参考', 'zh-TW': 'API 參考' },
    'Contact Sales': { 'zh-CN': '联系销售', 'zh-TW': '聯絡銷售' },
    'About Fiverr': { 'zh-CN': '关于 Fiverr', 'zh-TW': '關於 Fiverr' },
    'Help Center': { 'zh-CN': '帮助中心', 'zh-TW': '幫助中心' },
    'Trust & Safety': { 'zh-CN': '信任与安全', 'zh-TW': '信任與安全' },
    'Social Impact': { 'zh-CN': '社会影响', 'zh-TW': '社會影響' },
    'Careers': { 'zh-CN': '招聘', 'zh-TW': '招募' },
    'Terms of Service': { 'zh-CN': '服务条款', 'zh-TW': '服務條款' },
    'Privacy Policy': { 'zh-CN': '隐私政策', 'zh-TW': '隱私權政策' },
    'Do not sell or share my personal information': { 'zh-CN': '不要出售或共享我的个人信息', 'zh-TW': '不要出售或分享我的個人資訊' },
    'Partnerships': { 'zh-CN': '合作伙伴', 'zh-TW': '合作夥伴' },
    'Creator Network': { 'zh-CN': '创作者网络', 'zh-TW': '創作者網路' },
    'Affiliates': { 'zh-CN': '联盟计划', 'zh-TW': '聯盟計畫' },
    'Invite a Friend': { 'zh-CN': '邀请好友', 'zh-TW': '邀請好友' },
    'Press & News': { 'zh-CN': '新闻与媒体', 'zh-TW': '新聞與媒體' },
    'Investor Relations': { 'zh-CN': '投资者关系', 'zh-TW': '投資人關係' },
    'Fiverr on TikTok': { 'zh-CN': 'Fiverr 的 TikTok', 'zh-TW': 'Fiverr 的 TikTok' },
    'Fiverr on Instagram': { 'zh-CN': 'Fiverr 的 Instagram', 'zh-TW': 'Fiverr 的 Instagram' },
    'Fiverr on LinkedIn': { 'zh-CN': 'Fiverr 的 LinkedIn', 'zh-TW': 'Fiverr 的 LinkedIn' },
    'Fiverr on Facebook': { 'zh-CN': 'Fiverr 的 Facebook', 'zh-TW': 'Fiverr 的 Facebook' },
    'Fiverr on Pinterest': { 'zh-CN': 'Fiverr 的 Pinterest', 'zh-TW': 'Fiverr 的 Pinterest' },
    'Fiverr on Twitter': { 'zh-CN': 'Fiverr 的 Twitter', 'zh-TW': 'Fiverr 的 Twitter' },
    'Selling on Fiverr is super easy.': {
      'zh-CN': '在 Fiverr 上卖服务非常简单。',
      'zh-TW': '在 Fiverr 上賣服務非常簡單。',
    },
    'Start selling now and be a part of our seller community!': {
      'zh-CN': '立即开始卖服务，加入我们的卖家社区！',
      'zh-TW': '立即開始賣服務，加入我們的賣家社群！',
    },
    'Start Selling': { 'zh-CN': '开始卖服务', 'zh-TW': '開始賣服務' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Graphics & Design': { 'zh-CN': '图形与设计', 'zh-TW': '圖形與設計' },
    'Digital Marketing': { 'zh-CN': '数字营销', 'zh-TW': '數位行銷' },
    'Writing & Translation': { 'zh-CN': '写作与翻译', 'zh-TW': '寫作與翻譯' },
    'Video & Animation': { 'zh-CN': '视频与动画', 'zh-TW': '影片與動畫' },
    'Music & Audio': { 'zh-CN': '音乐与音频', 'zh-TW': '音樂與音訊' },
    'Programming & Tech': { 'zh-CN': '编程与技术', 'zh-TW': '程式設計與技術' },
    'AI Services': { 'zh-CN': 'AI 服务', 'zh-TW': 'AI 服務' },
    'Consulting': { 'zh-CN': '咨询服务', 'zh-TW': '顧問服務' },
    'Data': { 'zh-CN': '数据', 'zh-TW': '資料' },
    'Business': { 'zh-CN': '商业', 'zh-TW': '商業' },
    'Personal Growth & Hobbies': { 'zh-CN': '个人成长与爱好', 'zh-TW': '個人成長與興趣' },
    'Photography': { 'zh-CN': '摄影', 'zh-TW': '攝影' },
    'Finance': { 'zh-CN': '金融', 'zh-TW': '金融' },
    'End-to-End Projects': { 'zh-CN': '端到端项目', 'zh-TW': '端到端專案' },
    'Service Catalog': { 'zh-CN': '服务目录', 'zh-TW': '服務目錄' },
    'Logo Design': { 'zh-CN': 'Logo 设计', 'zh-TW': 'Logo 設計' },
    'Website Development': { 'zh-CN': '网站开发', 'zh-TW': '網站開發' },
    'Website Design': { 'zh-CN': '网站设计', 'zh-TW': '網站設計' },
    'WordPress': { 'zh-CN': 'WordPress', 'zh-TW': 'WordPress' },
    'Image Editing': { 'zh-CN': '图片编辑', 'zh-TW': '圖片編輯' },
    'Architecture & Building Design': { 'zh-CN': '建筑与空间设计', 'zh-TW': '建築與空間設計' },
    'Thumbnails Design': { 'zh-CN': '缩略图设计', 'zh-TW': '縮圖設計' },
    'Vector Tracing': { 'zh-CN': '矢量描摹', 'zh-TW': '向量描摹' },
    '3D Modeling & Rendering': { 'zh-CN': '3D 建模与渲染', 'zh-TW': '3D 建模與渲染' },
    'Business Cards & Stationery': { 'zh-CN': '名片与文具设计', 'zh-TW': '名片與文具設計' },
    'Brand Style Guides': { 'zh-CN': '品牌风格指南', 'zh-TW': '品牌風格指南' },
    'Book Cover Design': { 'zh-CN': '书籍封面设计', 'zh-TW': '書籍封面設計' },
    'UX Design': { 'zh-CN': 'UX 设计', 'zh-TW': 'UX 設計' },
    'Illustration': { 'zh-CN': '插画', 'zh-TW': '插畫' },
    'Social Media Design': { 'zh-CN': '社交媒体设计', 'zh-TW': '社群媒體設計' },
    'Presentation Design': { 'zh-CN': '演示文稿设计', 'zh-TW': '簡報設計' },
    'Packaging & Label Design': { 'zh-CN': '包装与标签设计', 'zh-TW': '包裝與標籤設計' },
    'T-Shirts & Merchandise': { 'zh-CN': 'T 恤与周边设计', 'zh-TW': 'T 恤與周邊設計' },
    'Web & Mobile Design': { 'zh-CN': '网页与移动端设计', 'zh-TW': '網頁與行動裝置設計' },
    'Game Art': { 'zh-CN': '游戏美术', 'zh-TW': '遊戲美術' },
    'AI Artists': { 'zh-CN': 'AI 艺术家', 'zh-TW': 'AI 藝術家' },
    'AI Applications': { 'zh-CN': 'AI 应用', 'zh-TW': 'AI 應用' },
    'Chatbots': { 'zh-CN': '聊天机器人', 'zh-TW': '聊天機器人' },
    'Prompt Engineering': { 'zh-CN': '提示词工程', 'zh-TW': '提示詞工程' },
    'Data Analytics': { 'zh-CN': '数据分析', 'zh-TW': '資料分析' },
    'Social Media Marketing': { 'zh-CN': '社交媒体营销', 'zh-TW': '社群媒體行銷' },
    'SEO': { 'zh-CN': 'SEO', 'zh-TW': 'SEO' },
    'Email Marketing': { 'zh-CN': '邮件营销', 'zh-TW': '電子郵件行銷' },
    'Video Editing': { 'zh-CN': '视频剪辑', 'zh-TW': '影片剪輯' },
    'Whiteboard & Animated Explainers': { 'zh-CN': '白板与动画解说', 'zh-TW': '白板與動畫解說' },
    'Short Video Ads': { 'zh-CN': '短视频广告', 'zh-TW': '短影音廣告' },
    'Voice Over': { 'zh-CN': '配音', 'zh-TW': '配音' },
    'Mixing & Mastering': { 'zh-CN': '混音与母带', 'zh-TW': '混音與母帶' },
    'Podcast Production': { 'zh-CN': '播客制作', 'zh-TW': '播客製作' },
    'Article Writing': { 'zh-CN': '文章写作', 'zh-TW': '文章寫作' },
    'Copywriting': { 'zh-CN': '文案写作', 'zh-TW': '文案撰寫' },
    'Translation': { 'zh-CN': '翻译', 'zh-TW': '翻譯' },
    'Proofreading & Editing': { 'zh-CN': '校对与编辑', 'zh-TW': '校對與編輯' },
    'Technical Writing': { 'zh-CN': '技术写作', 'zh-TW': '技術寫作' },
    'Mobile Apps': { 'zh-CN': '移动应用', 'zh-TW': '行動應用' },
    'E-Commerce Development': { 'zh-CN': '电商开发', 'zh-TW': '電商開發' },
    'Game Development': { 'zh-CN': '游戏开发', 'zh-TW': '遊戲開發' },
    'DevOps & Cloud': { 'zh-CN': 'DevOps 与云服务', 'zh-TW': 'DevOps 與雲端' },
    'Cybersecurity': { 'zh-CN': '网络安全', 'zh-TW': '網路安全' },
    'QA & Testing': { 'zh-CN': '测试与质量保障', 'zh-TW': '測試與品質保證' },
    'Business Analysis': { 'zh-CN': '商业分析', 'zh-TW': '商業分析' },
    'Logo & Brand Identity': { 'zh-CN': 'Logo 与品牌识别', 'zh-TW': 'Logo 與品牌識別' },
    'Art & Illustration': { 'zh-CN': '艺术与插画', 'zh-TW': '藝術與插畫' },
    'Visual Design': { 'zh-CN': '视觉设计', 'zh-TW': '視覺設計' },
    'Web & App Design': { 'zh-CN': '网页与应用设计', 'zh-TW': '網頁與應用程式設計' },
    'Product & Gaming': { 'zh-CN': '产品与游戏设计', 'zh-TW': '產品與遊戲設計' },
    'Print Design': { 'zh-CN': '印刷设计', 'zh-TW': '印刷設計' },
    'Books & eBooks': { 'zh-CN': '书籍与电子书', 'zh-TW': '書籍與電子書' },
    'Marketing Design': { 'zh-CN': '营销设计', 'zh-TW': '行銷設計' },
    'Fashion & Merchandise': { 'zh-CN': '时尚与周边', 'zh-TW': '時尚與周邊' },
    '3D Design': { 'zh-CN': '3D 设计', 'zh-TW': '3D 設計' },
    'Miscellaneous': { 'zh-CN': '其他', 'zh-TW': '其他' },
    'Book & eBook Marketing': { 'zh-CN': '图书与电子书营销', 'zh-TW': '圖書與電子書行銷' },
    'Guest Posting': { 'zh-CN': '客座文章发布', 'zh-TW': '客座文章發布' },
    'Video Marketing': { 'zh-CN': '视频营销', 'zh-TW': '影片行銷' },
    'E-Commerce Marketing': { 'zh-CN': '电商营销', 'zh-TW': '電商行銷' },
    'Google My Business': { 'zh-CN': 'Google 我的商家', 'zh-TW': 'Google 我的商家' },
    'Generative Engine Optimization': { 'zh-CN': '生成式引擎优化（GEO）', 'zh-TW': '生成式引擎優化（GEO）' },
    'TikTok Shop': { 'zh-CN': 'TikTok 小店', 'zh-TW': 'TikTok 小店' },
    'Search Engine Marketing (SEM)': { 'zh-CN': '搜索引擎营销（SEM）', 'zh-TW': '搜尋引擎行銷（SEM）' },
    'Facebook Ads Campaign': { 'zh-CN': 'Facebook 广告投放', 'zh-TW': 'Facebook 廣告投放' },
    'Search Engine Optimization (SEO)': { 'zh-CN': '搜索引擎优化（SEO）', 'zh-TW': '搜尋引擎最佳化（SEO）' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Software Development': { 'zh-CN': '软件开发', 'zh-TW': '軟體開發' },
    'Architecture & Interior Design': { 'zh-CN': '建筑与室内设计', 'zh-TW': '建築與室內設計' },
    'Industrial & Product Design': { 'zh-CN': '工业与产品设计', 'zh-TW': '工業與產品設計' },
    'Minimalist Logo Design': { 'zh-CN': '极简 Logo 设计', 'zh-TW': '極簡 Logo 設計' },
    'Midjourney Artists': { 'zh-CN': 'Midjourney 艺术家', 'zh-TW': 'Midjourney 藝術家' },
    '2D Drawings & Floor Plans': { 'zh-CN': '2D 图纸与平面图', 'zh-TW': '2D 圖紙與平面圖' },
    '3D Logo Design': { 'zh-CN': '3D Logo 设计', 'zh-TW': '3D Logo 設計' },
    '3D Rendering & Modeling': { 'zh-CN': '3D 渲染与建模', 'zh-TW': '3D 渲染與建模' },
    'Background Removal': { 'zh-CN': '背景移除', 'zh-TW': '背景移除' },
    'Character Design': { 'zh-CN': '角色设计', 'zh-TW': '角色設計' },
    'Children Illustrations': { 'zh-CN': '儿童插画', 'zh-TW': '兒童插畫' },
    'Custom Emotes & Badges': { 'zh-CN': '自定义表情与徽章', 'zh-TW': '自訂表情與徽章' },
    'Label Design': { 'zh-CN': '标签设计', 'zh-TW': '標籤設計' },
    'Packaging & Covers': { 'zh-CN': '包装与封面', 'zh-TW': '包裝與封面' },
    'Pattern Making & Fashion': { 'zh-CN': '服装打版与时尚', 'zh-TW': '服裝打版與時尚' },
    'Pixel Art Illustration': { 'zh-CN': '像素艺术插画', 'zh-TW': '像素藝術插畫' },
    'Portraits Retouching': { 'zh-CN': '人像修图', 'zh-TW': '人像修圖' },
    'Rapid Prototyping': { 'zh-CN': '快速原型', 'zh-TW': '快速原型' },
    'Technical Drawing': { 'zh-CN': '技术制图', 'zh-TW': '技術製圖' },
    'Twitch Overlay Design': { 'zh-CN': 'Twitch 覆盖层设计', 'zh-TW': 'Twitch 覆蓋層設計' },
    'Watercolor Logo Design': { 'zh-CN': '水彩 Logo 设计', 'zh-TW': '水彩 Logo 設計' },
    '3D Architecture': { 'zh-CN': '3D 建筑', 'zh-TW': '3D 建築' },
    '3D Fashion & Garment': { 'zh-CN': '3D 时尚与服装', 'zh-TW': '3D 時尚與服裝' },
    '3D Industrial Design': { 'zh-CN': '3D 工业设计', 'zh-TW': '3D 工業設計' },
    '3D Jewelry Design': { 'zh-CN': '3D 珠宝设计', 'zh-TW': '3D 珠寶設計' },
    '3D Landscape': { 'zh-CN': '3D 景观', 'zh-TW': '3D 景觀' },
    'AI Art': { 'zh-CN': 'AI 艺术', 'zh-TW': 'AI 藝術' },
    'Album Cover Design': { 'zh-CN': '专辑封面设计', 'zh-TW': '專輯封面設計' },
    'App Design': { 'zh-CN': '应用设计', 'zh-TW': '應用程式設計' },
    'Art Direction': { 'zh-CN': '艺术指导', 'zh-TW': '藝術指導' },
    'Book Covers': { 'zh-CN': '书籍封面', 'zh-TW': '書籍封面' },
    'Brochure Design': { 'zh-CN': '宣传册设计', 'zh-TW': '宣傳冊設計' },
    'Building Engineering': { 'zh-CN': '建筑工程', 'zh-TW': '建築工程' },
    'Cartoon Illustration': { 'zh-CN': '卡通插画', 'zh-TW': '卡通插畫' },
    'Catalog Design': { 'zh-CN': '目录设计', 'zh-TW': '目錄設計' },
    'Character Modeling': { 'zh-CN': '角色建模', 'zh-TW': '角色建模' },
    'Comic Illustration': { 'zh-CN': '漫画插画', 'zh-TW': '漫畫插畫' },
    'Design Consultation': { 'zh-CN': '设计咨询', 'zh-TW': '設計諮詢' },
    'Email Design': { 'zh-CN': '邮件设计', 'zh-TW': '電子郵件設計' },
    'Fashion Design': { 'zh-CN': '时装设计', 'zh-TW': '時裝設計' },
    'Flyer Design': { 'zh-CN': '传单设计', 'zh-TW': '傳單設計' },
    'Fonts & Typography': { 'zh-CN': '字体与排版', 'zh-TW': '字體與排版' },
    'Graphics for Streamers': { 'zh-CN': '主播视觉素材', 'zh-TW': '主播視覺素材' },
    'Icon Design': { 'zh-CN': '图标设计', 'zh-TW': '圖示設計' },
    'Infographic Design': { 'zh-CN': '信息图设计', 'zh-TW': '資訊圖設計' },
    'Jewelry Design': { 'zh-CN': '珠宝设计', 'zh-TW': '珠寶設計' },
    'Landing Page Design': { 'zh-CN': '落地页设计', 'zh-TW': '著陸頁設計' },
    'Landscape Design': { 'zh-CN': '景观设计', 'zh-TW': '景觀設計' },
    'Lighting Design': { 'zh-CN': '照明设计', 'zh-TW': '照明設計' },
    'Menu Design': { 'zh-CN': '菜单设计', 'zh-TW': '菜單設計' },
    'Pattern Design': { 'zh-CN': '图案设计', 'zh-TW': '圖案設計' },
    'Portraits & Caricatures': { 'zh-CN': '人像与漫画像', 'zh-TW': '人像與漫畫像' },
    'Poster Design': { 'zh-CN': '海报设计', 'zh-TW': '海報設計' },
    'Resume Design': { 'zh-CN': '简历设计', 'zh-TW': '履歷設計' },
    'Signage Design': { 'zh-CN': '标识设计', 'zh-TW': '標識設計' },
    'Storyboards': { 'zh-CN': '故事板', 'zh-TW': '故事板' },
    'Tattoo Design': { 'zh-CN': '纹身设计', 'zh-TW': '紋身設計' },
    'Web Banners': { 'zh-CN': '网页横幅', 'zh-TW': '網頁橫幅' },
    'Invitation Design': { 'zh-CN': '邀请函设计', 'zh-TW': '邀請函設計' },
    'NFT Art': { 'zh-CN': 'NFT 艺术', 'zh-TW': 'NFT 藝術' },
    'Car Wraps': { 'zh-CN': '汽车贴膜', 'zh-TW': '汽車貼膜' },
    'Podcast Cover Art': { 'zh-CN': '播客封面', 'zh-TW': '播客封面' },
    'Trade Booth Design': { 'zh-CN': '展位设计', 'zh-TW': '展位設計' },
    'Twitch Store': { 'zh-CN': 'Twitch 商店', 'zh-TW': 'Twitch 商店' },
    'Building Information Modeling': { 'zh-CN': '建筑信息模型', 'zh-TW': '建築資訊模型' },
    'Book Publishing': { 'zh-CN': '图书出版', 'zh-TW': '圖書出版' },
    'Graphic & Design': { 'zh-CN': '图形与设计', 'zh-TW': '圖形與設計' },
    'Most popular in Graphics & Design': { 'zh-CN': '图形与设计热门服务', 'zh-TW': '圖形與設計熱門服務' },
    'Designs to make you stand out.': { 'zh-CN': '让你的设计脱颖而出。', 'zh-TW': '讓你的設計脫穎而出。' },
    'Book a free consultation': { 'zh-CN': '预约免费咨询', 'zh-TW': '預約免費諮詢' },
    'Money-back guarantee': { 'zh-CN': '退款保障', 'zh-TW': '退款保障' },
    'certified': { 'zh-CN': '已认证', 'zh-TW': '已認證' },
    'by Fiverr': { 'zh-CN': '由 Fiverr 提供', 'zh-TW': '由 Fiverr 提供' },
    'Was carefully selected and certified by Fiverr': { 'zh-CN': '由 Fiverr 精心挑选并认证', 'zh-TW': '由 Fiverr 精心挑選並認證' },
    'Consistently manages large and small projects': { 'zh-CN': '稳定管理大小项目', 'zh-TW': '穩定管理大小專案' },
    "Has proven expertise in your project’s domain": { 'zh-CN': '在你的项目领域拥有可靠专业能力', 'zh-TW': '在你的專案領域擁有可靠專業能力' },
    'From freelancer sourcing to execution, work with a certified project manager who:': { 'zh-CN': '从自由职业者筛选到执行，由认证项目经理全程负责：', 'zh-TW': '從自由工作者篩選到執行，由認證專案經理全程負責：' },
    'Our project managers,': { 'zh-CN': '我们的项目经理，', 'zh-TW': '我們的專案經理，' },
    "We’ll handle it": { 'zh-CN': '我们会处理', 'zh-TW': '我們會處理' },
    'Big design project?': { 'zh-CN': '大型设计项目？', 'zh-TW': '大型設計專案？' },
    'See more guides': { 'zh-CN': '查看更多指南', 'zh-TW': '查看更多指南' },
    'Explore': { 'zh-CN': '探索', 'zh-TW': '探索' },
    'Show talent': { 'zh-CN': '展示人才', 'zh-TW': '展示人才' },
    'Let us manage your project': { 'zh-CN': '让我们管理你的项目', 'zh-TW': '讓我們管理你的專案' },
    'Other': { 'zh-CN': '其他', 'zh-TW': '其他' },
    'AI Consulting': { 'zh-CN': 'AI 咨询', 'zh-TW': 'AI 諮詢' },
    'AI Content Editing': { 'zh-CN': 'AI 内容编辑', 'zh-TW': 'AI 內容編輯' },
    'AI Mobile Apps': { 'zh-CN': 'AI 移动应用', 'zh-TW': 'AI 行動應用' },
    'AI Technology Consulting': { 'zh-CN': 'AI 技术咨询', 'zh-TW': 'AI 技術諮詢' },
    'AI UGC': { 'zh-CN': 'AI UGC', 'zh-TW': 'AI UGC' },
    'AI Video': { 'zh-CN': 'AI 视频', 'zh-TW': 'AI 影片' },
    'Data Labeling & Annotation': { 'zh-CN': '数据标注', 'zh-TW': '資料標註' },
    'Data Visualization': { 'zh-CN': '数据可视化', 'zh-TW': '資料視覺化' },
    'Marketing Strategy': { 'zh-CN': '营销策略', 'zh-TW': '行銷策略' },
    'UGC Videos': { 'zh-CN': 'UGC 视频', 'zh-TW': 'UGC 影片' },
    'Affiliate Marketing': { 'zh-CN': '联盟营销', 'zh-TW': '聯盟行銷' },
    'AI Agents': { 'zh-CN': 'AI 智能体', 'zh-TW': 'AI 智慧代理' },
    'AI Chatbot': { 'zh-CN': 'AI 聊天机器人', 'zh-TW': 'AI 聊天機器人' },
    'AI Generated Character Design': { 'zh-CN': 'AI 生成角色设计', 'zh-TW': 'AI 生成角色設計' },
    'AI Integrations': { 'zh-CN': 'AI 集成', 'zh-TW': 'AI 整合' },
    'AI Music Videos': { 'zh-CN': 'AI 音乐视频', 'zh-TW': 'AI 音樂影片' },
    'AI Video Avatars': { 'zh-CN': 'AI 视频数字人', 'zh-TW': 'AI 影片虛擬人像' },
    'AI Websites & Software': { 'zh-CN': 'AI 网站与软件', 'zh-TW': 'AI 網站與軟體' },
    'Automations & Agents': { 'zh-CN': '自动化与智能体', 'zh-TW': '自動化與智慧代理' },
    'Beta Reading': { 'zh-CN': '试读反馈', 'zh-TW': '試讀回饋' },
    'Book & eBook Writing': { 'zh-CN': '图书与电子书写作', 'zh-TW': '圖書與電子書寫作' },
    'Book Design': { 'zh-CN': '书籍设计', 'zh-TW': '書籍設計' },
    'Book Editing': { 'zh-CN': '图书编辑', 'zh-TW': '圖書編輯' },
    'Build Your Brand': { 'zh-CN': '打造你的品牌', 'zh-TW': '打造你的品牌' },
    'Business Consulting': { 'zh-CN': '商业咨询', 'zh-TW': '商業諮詢' },
    'Business Plans': { 'zh-CN': '商业计划', 'zh-TW': '商業計畫' },
    'Career Counseling': { 'zh-CN': '职业咨询', 'zh-TW': '職涯諮詢' },
    'Content Strategy': { 'zh-CN': '内容策略', 'zh-TW': '內容策略' },
    'Create Your Website': { 'zh-CN': '创建你的网站', 'zh-TW': '建立你的網站' },
    'Data Science & ML': { 'zh-CN': '数据科学与机器学习', 'zh-TW': '資料科學與機器學習' },
    'Data Scraping': { 'zh-CN': '数据抓取', 'zh-TW': '資料擷取' },
    'Databases': { 'zh-CN': '数据库', 'zh-TW': '資料庫' },
    'Filmed Video Production': { 'zh-CN': '实拍视频制作', 'zh-TW': '實拍影片製作' },
    'Game Coaching': { 'zh-CN': '游戏指导', 'zh-TW': '遊戲指導' },
    'Game Recordings & Guides': { 'zh-CN': '游戏录像与攻略', 'zh-TW': '遊戲錄影與攻略' },
    'Generative Engine Optimization (GEO)': { 'zh-CN': '生成式引擎优化（GEO）', 'zh-TW': '生成式引擎優化（GEO）' },
    'Grow Your Audience': { 'zh-CN': '增长你的受众', 'zh-TW': '成長你的受眾' },
    'HR Consulting': { 'zh-CN': '人力资源咨询', 'zh-TW': '人力資源諮詢' },
    'Influencer Marketing': { 'zh-CN': '网红营销', 'zh-TW': '網紅行銷' },
    'Launch Your TikTok Shop': { 'zh-CN': '开设你的 TikTok 小店', 'zh-TW': '開設你的 TikTok 小店' },
    'Life Coaching': { 'zh-CN': '生活教练', 'zh-TW': '生活教練' },
    'Live Action Explainers': { 'zh-CN': '实拍解说视频', 'zh-TW': '實拍解說影片' },
    'Machine Learning': { 'zh-CN': '机器学习', 'zh-TW': '機器學習' },
    'Paid Social Media': { 'zh-CN': '付费社交媒体', 'zh-TW': '付費社群媒體' },
    'Personal Growth': { 'zh-CN': '个人成长', 'zh-TW': '個人成長' },
    'Publish Your Book': { 'zh-CN': '出版你的书', 'zh-TW': '出版你的書' },
    'Self-Publish Your Book': { 'zh-CN': '自助出版你的书', 'zh-TW': '自助出版你的書' },
    'Slideshow Videos': { 'zh-CN': '幻灯片视频', 'zh-TW': '幻燈片影片' },
    'Social Media Strategy': { 'zh-CN': '社交媒体策略', 'zh-TW': '社群媒體策略' },
    'Social Media Videos': { 'zh-CN': '社交媒体视频', 'zh-TW': '社群媒體影片' },
    'Sound Design': { 'zh-CN': '声音设计', 'zh-TW': '聲音設計' },
    'TikTok UGC Videos': { 'zh-CN': 'TikTok UGC 视频', 'zh-TW': 'TikTok UGC 影片' },
    'Traveling': { 'zh-CN': '旅行', 'zh-TW': '旅行' },
    'Video Ads & Commercials': { 'zh-CN': '视频广告与商业片', 'zh-TW': '影片廣告與商業片' },
    'Voice Synthesis & AI': { 'zh-CN': '语音合成与 AI', 'zh-TW': '語音合成與 AI' },
    '24hr Turnaround': { 'zh-CN': '24 小时交付', 'zh-TW': '24 小時交付' },
    '3D Game Art': { 'zh-CN': '3D 游戏美术', 'zh-TW': '3D 遊戲美術' },
    '3D Printing Characters': { 'zh-CN': '3D 打印角色', 'zh-TW': '3D 列印角色' },
    '3D Product Animation': { 'zh-CN': '3D 产品动画', 'zh-TW': '3D 產品動畫' },
    "Children's Book Illustration": { 'zh-CN': '儿童书籍插画', 'zh-TW': '兒童書籍插畫' },
    'Dropshipping Tool': { 'zh-CN': '代发货工具', 'zh-TW': '代發貨工具' },
    'Voiceover': { 'zh-CN': '配音', 'zh-TW': '配音' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'You think it. A programmer develops it.': {
      'zh-CN': '你想的，程序员来实现。',
      'zh-TW': '你想的，程式設計師來實現。',
    },
    'Most Popular in Programming & Tech': {
      'zh-CN': '编程与技术热门服务',
      'zh-TW': '程式設計與技術熱門服務',
    },
    'Python Developers': { 'zh-CN': 'Python 开发者', 'zh-TW': 'Python 開發者' },
    'HTML & CSS Developers': { 'zh-CN': 'HTML 与 CSS 开发者', 'zh-TW': 'HTML 與 CSS 開發者' },
    'JavaScript Developers': { 'zh-CN': 'JavaScript 开发者', 'zh-TW': 'JavaScript 開發者' },
    'WordPress Developers': { 'zh-CN': 'WordPress 开发者', 'zh-TW': 'WordPress 開發者' },
    'Shopify Developers': { 'zh-CN': 'Shopify 开发者', 'zh-TW': 'Shopify 開發者' },
    'Wix Developers': { 'zh-CN': 'Wix 开发者', 'zh-TW': 'Wix 開發者' },
    'iOS App Development': { 'zh-CN': 'iOS 应用开发', 'zh-TW': 'iOS 應用程式開發' },
    'Android App Development': { 'zh-CN': 'Android 应用开发', 'zh-TW': 'Android 應用程式開發' },
    'Unity Developers': { 'zh-CN': 'Unity 开发者', 'zh-TW': 'Unity 開發者' },
    'Big development project? We’ll handle it': {
      'zh-CN': '大型开发项目？交给我们。',
      'zh-TW': '大型開發專案？交給我們。',
    },
    'Explore Programming & Tech': { 'zh-CN': '探索编程与技术', 'zh-TW': '探索程式設計與技術' },
    Websites: { 'zh-CN': '网站', 'zh-TW': '網站' },
    'Application Development': { 'zh-CN': '应用开发', 'zh-TW': '應用程式開發' },
    'Website Platforms': { 'zh-CN': '建站平台', 'zh-TW': '架站平台' },
    'Support & Cybersecurity': { 'zh-CN': '技术支持与网络安全', 'zh-TW': '技術支援與網路安全' },
    'Blockchain & Cryptocurrency': { 'zh-CN': '区块链与加密货币', 'zh-TW': '區塊鏈與加密貨幣' },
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
    'Guides related to Programming & Tech': {
      'zh-CN': '编程与技术相关指南',
      'zh-TW': '程式設計與技術相關指南',
    },
    'You might be interested in Programming & Tech': {
      'zh-CN': '你可能还会关注这些编程与技术相关服务',
      'zh-TW': '你可能還會關注這些程式設計與技術相關服務',
    },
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
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Programming & Tech FAQs': { 'zh-CN': '编程与技术常见问题', 'zh-TW': '程式設計與技術常見問題' },
    'What is Web programming?': { 'zh-CN': '什么是 Web 编程？', 'zh-TW': '什麼是 Web 程式設計？' },
    'Web programming or development use code to focus on the website functionality and ensure it works and is easy to use. It involves markup, writing, network security and coding which is client and server side. The most popular web programming languages are HTML, XML, JavaScript, PHP, ASP.Net and Python.': {
      'zh-CN': 'Web 编程（Web 开发）是用代码实现网站功能，保证网站能正常运行并且好上手。它涉及标记语言、写作、网络安全，以及客户端与服务端的编码。目前最主流的 Web 编程语言有 HTML、XML、JavaScript、PHP、ASP.Net 和 Python。',
      'zh-TW': 'Web 程式設計（Web 開發）是用程式碼實現網站功能，確保網站能正常運作且容易上手。它涉及標記語言、寫作、網路安全，以及用戶端與伺服器端的編碼。目前最主流的 Web 程式語言有 HTML、XML、JavaScript、PHP、ASP.Net 和 Python。',
    },
    'How do I choose the right freelance programmer for my project?': {
      'zh-CN': '如何为我的项目挑到合适的自由职业程序员？',
      'zh-TW': '如何為我的專案挑到合適的自由工作程式設計師？',
    },
    'With so many programming services, it’s a challenge to choose the right programmer. Formulate a clear brief, decide on a budget, deadlines and scope. Select a programmer based not only on their skills and experience but also on how well you might work and communicate.': {
      'zh-CN': '编程服务如此之多，要挑对人并不容易。先把需求说明写清楚，定好预算、期限和范围。选人时不只看技能与经验，也要考虑你们协作和沟通是否顺畅。',
      'zh-TW': '程式設計服務如此之多，要挑對人並不容易。先把需求說明寫清楚，定好預算、期限和範圍。選人時不只看技能與經驗，也要考慮你們協作和溝通是否順暢。',
    },
    'Do I need to prepare something for my programmer?': {
      'zh-CN': '我需要为程序员提前准备什么吗？',
      'zh-TW': '我需要為程式設計師提前準備什麼嗎？',
    },
    'Yes, good documentation and a clear brief are crucial for the success of getting the desired result for your project. Formulate your initial high level idea and brainstorm it until you have a clear vision. Next, turn your idea into detailed functionality requirements for the backend programming and detail your technical requirements (platform, devices etc.) Also add non-functional requirements e.g. performance, security, load and clearly specify the scope of the project.': {
      'zh-CN': '需要。规范的文档与清晰的需求说明，是项目拿到理想结果的关键。先把大方向的想法写下来并反复推演，直到思路清晰；再把想法拆成后端开发所需的具体功能需求，写清技术要求（平台、设备等）；同时补充非功能需求，例如性能、安全、负载，并明确项目边界。',
      'zh-TW': '需要。規範的文件與清晰的需求說明，是專案拿到理想結果的關鍵。先把大方向的想法寫下來並反覆推演，直到思路清晰；再把想法拆成後端開發所需的具體功能需求，寫清技術要求（平台、裝置等）；同時補充非功能需求，例如效能、安全、負載，並明確專案範圍。',
    },
    'What type of services can I find in Programming & Tech?': {
      'zh-CN': '在编程与技术分类里能找到哪些服务？',
      'zh-TW': '在程式設計與技術分類裡能找到哪些服務？',
    },
    'Starting with web development for client-side (frontend) and server-side (backend), the category also offers specialists in Wordpress and e-commerce development, mobile or desktop apps, support & cybersecurity, as well as user testing and QA.': {
      'zh-CN': '从客户端（前端）到服务端（后端）的 Web 开发起步，这个分类还提供 WordPress 与电商开发、移动端与桌面应用、技术支持与网络安全，以及用户测试和 QA 方面的专家。',
      'zh-TW': '從用戶端（前端）到伺服器端（後端）的 Web 開發起步，這個分類還提供 WordPress 與電商開發、行動與桌面應用、技術支援與網路安全，以及使用者測試和 QA 方面的專家。',
    },
    'How do I find good developers on Fiverr?': {
      'zh-CN': '怎么在 Fiverr 上找到靠谱的开发者？',
      'zh-TW': '怎麼在 Fiverr 上找到可靠的開發者？',
    },
    'Fiverr offers a huge choice of developers, so refine your requirements to determine whether you need a full-stack developer - proficient at both backend (server-side) and frontend (client-side) or a more narrow specialist. Get quotes and discuss your needs with at least 3 developers for an informed decision.': {
      'zh-CN': 'Fiverr 上的开发者数量极多，先理清需求，判断你要的是前后端通吃的全栈开发者，还是更垂直的专才。至少向 3 位开发者询价并沟通需求，再做决定。',
      'zh-TW': 'Fiverr 上的開發者數量極多，先釐清需求，判斷你要的是前後端通吃的全端開發者，還是更專精的單一領域專家。至少向 3 位開發者詢價並溝通需求，再做決定。',
    },
    'Can I hire developers in less than 48 hours?': {
      'zh-CN': '能在 48 小时内雇到开发者吗？',
      'zh-TW': '能在 48 小時內僱到開發者嗎？',
    },
    'Yes, on Fiverr we have developers worldwide available 24/7. If you need urgent bug fixing, have a cyber security emergency or a server load issue, you can be sure that a professional on Fiverr is within reach. Publish a buyer request or make direct contact for best results.': {
      'zh-CN': '可以。Fiverr 上的开发者遍布全球、全天在线。无论是紧急修 Bug、安全事件还是服务器负载问题，都能就近找到专业人士。发布买家需求或直接联系，效果最好。',
      'zh-TW': '可以。Fiverr 上的開發者遍佈全球、全天在線。無論是緊急修 Bug、安全事件還是伺服器負載問題，都能就近找到專業人士。發布買家需求或直接聯繫，效果最好。',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Hire talent obsessed with getting it right': { 'zh-CN': '雇佣对结果极致认真的优秀人才', 'zh-TW': '雇用對成果極致認真的優秀人才' },
    'Build your product': { 'zh-CN': '打造你的产品', 'zh-TW': '打造你的產品' },
    'Create your visuals': { 'zh-CN': '创作你的视觉作品', 'zh-TW': '創作你的視覺作品' },
    'Grow your business': { 'zh-CN': '发展你的业务', 'zh-TW': '發展你的業務' },
    'Hire people, not profiles': { 'zh-CN': '雇佣真实的人，而不只是简历', 'zh-TW': '雇用真實的人，而不只是履歷' },
    "Meet the people behind the work. Discover their expertise, perspectives, and what it's like to work with them.": {
      'zh-CN': '认识作品背后的人，了解他们的专长、观点以及合作体验。',
      'zh-TW': '認識作品背後的人，了解他們的專長、觀點以及合作體驗。',
    },
    'Are you a freelancer?': { 'zh-CN': '你是自由职业者吗？', 'zh-TW': '你是自由工作者嗎？' },
    'Create your Fiverr profile': { 'zh-CN': '创建 Fiverr 个人资料', 'zh-TW': '建立 Fiverr 個人檔案' },
    "Automate your business with Fiverr's AI experts": { 'zh-CN': '用 Fiverr AI 专家自动化你的业务', 'zh-TW': '用 Fiverr AI 專家自動化你的業務' },
    'Find AI Experts': { 'zh-CN': '寻找 AI 专家', 'zh-TW': '尋找 AI 專家' },
    'Find freelance talent, your way': { 'zh-CN': '以你的方式寻找自由职业人才', 'zh-TW': '以你的方式尋找自由工作人才' },
    'Search by service': { 'zh-CN': '按服务搜索', 'zh-TW': '依服務搜尋' },
    'Discover freelancers by service and choose from top talent.': {
      'zh-CN': '按服务发现自由职业者，从顶尖人才中挑选。',
      'zh-TW': '依服務探索自由工作者，從頂尖人才中挑選。',
    },
    'Hire with an AI headhunter': { 'zh-CN': '用 AI 猎头招聘', 'zh-TW': '用 AI 獵頭招募' },
    'Share a job description or an idea, and Mira will source the right talent for you.': {
      'zh-CN': '分享职位描述或想法，Mira 会为你寻找合适的人才。',
      'zh-TW': '分享職缺描述或想法，Mira 會為你尋找合適的人才。',
    },
    'Share with Mira': { 'zh-CN': '与 Mira 分享', 'zh-TW': '與 Mira 分享' },
    'Welcome back,': { 'zh-CN': '欢迎回来，', 'zh-TW': '歡迎回來，' },
    'MIRA · AI HEADHUNTER': { 'zh-CN': 'MIRA · AI 猎头', 'zh-TW': 'MIRA · AI 獵頭' },
    'An edit': { 'zh-CN': '一项修改', 'zh-TW': '一項修改' },
    'PROFILE PROGRESS': { 'zh-CN': '资料完善度', 'zh-TW': '資料完善度' },
    'Complete it to get tailored suggestions.': { 'zh-CN': '完善后可获得个性化推荐。', 'zh-TW': '完善後可獲得個人化推薦。' },
    'Complete Info': { 'zh-CN': '完善信息', 'zh-TW': '完善資訊' },
    'Based on what you might be looking for': { 'zh-CN': '根据你可能在寻找的内容', 'zh-TW': '根據你可能在尋找的內容' },
    'Keep exploring': { 'zh-CN': '继续探索', 'zh-TW': '繼續探索' },
    'of your profile': { 'zh-CN': '的资料', 'zh-TW': '的資料' },
    "You've added": { 'zh-CN': '已完善', 'zh-TW': '已完善' },
    'Prefer to speak with someone directly?': { 'zh-CN': '更想直接与人沟通？', 'zh-TW': '更想直接與人溝通？' },
    'Schedule a call': { 'zh-CN': '预约通话', 'zh-TW': '預約通話' },
    'Show more talent': { 'zh-CN': '查看更多人才', 'zh-TW': '查看更多人才' },
    'Explore category': { 'zh-CN': '探索分类', 'zh-TW': '探索分類' },
    'What is Fiverr?': { 'zh-CN': 'Fiverr 是什么？', 'zh-TW': 'Fiverr 是什麼？' },
    'How do businesses actually use Fiverr?': { 'zh-CN': '企业实际如何使用 Fiverr？', 'zh-TW': '企業實際如何使用 Fiverr？' },
    'How do I find the right freelancer without spending hours searching?': {
      'zh-CN': '如何不花大量时间就能找到合适的自由职业者？',
      'zh-TW': '如何不花大量時間就能找到合適的自由工作者？',
    },
    'Are Fiverr freelancers vetted?': { 'zh-CN': 'Fiverr 自由职业者经过认证吗？', 'zh-TW': 'Fiverr 自由工作者經過認證嗎？' },
    'How does payment work, and am I protected if something goes wrong?': {
      'zh-CN': '付款如何进行？出问题时我能获得保障吗？',
      'zh-TW': '付款如何進行？出問題時我能獲得保障嗎？',
    },
    'How is this different from hiring through an agency or posting on a job board?': {
      'zh-CN': '与通过代理机构招聘或在招聘网站发布职位有何不同？',
      'zh-TW': '與透過代理機構招募或在求職網站刊登職缺有何不同？',
    },
    'A whole world of freelance talent at your fingertips': { 'zh-CN': '全球自由职业人才，尽在掌握', 'zh-TW': '全球自由工作人才，盡在掌握' },
    'The best prices for every budget': { 'zh-CN': '适合各种预算的优惠价格', 'zh-TW': '適合各種預算的優惠價格' },
    'Get quality work done quickly': { 'zh-CN': '快速获得高质量成果', 'zh-TW': '快速獲得高品質成果' },
    'Choose from over 700 categories': { 'zh-CN': '从 700 多个分类中选择', 'zh-TW': '從 700 多個分類中選擇' },
    "Whether it's your booking system or your leads management find experts on Fiverr who will partner with you through the entire journey.": {
      'zh-CN': '无论是预订系统还是潜在客户管理，都能在 Fiverr 找到全程与你合作的专家。',
      'zh-TW': '無論是預訂系統還是潛在客戶管理，都能在 Fiverr 找到全程與你合作的專家。',
    },
    "Whether it's your booking system or your leads management find experts on Fiverr who will partner with you through the entire automation journey, from A to I!": {
      'zh-CN': '无论是预订系统还是潜在客户管理，都能在 Fiverr 找到陪你走完整个自动化旅程的专家，从头到尾！',
      'zh-TW': '無論是預訂系統還是潛在客戶管理，都能在 Fiverr 找到陪你走完整段自動化旅程的專家，從頭到尾！',
    },
    'AI Development': { 'zh-CN': 'AI 开发', 'zh-TW': 'AI 開發' },
    'Vibe Coding': { 'zh-CN': 'Vibe 编程', 'zh-TW': 'Vibe 程式設計' },
    'UGC Creator': { 'zh-CN': 'UGC 创作者', 'zh-TW': 'UGC 創作者' },
    'Digital Marketer': { 'zh-CN': '数字营销专家', 'zh-TW': '數位行銷專家' },
    'Fiverr is a global marketplace where businesses can connect with talented freelancers and agencies across hundreds of categories, including design, development, marketing, writing, video, and': {
      'zh-CN': 'Fiverr 是一个全球市场，企业可以在这里与数百个分类下的优秀自由职业者和代理机构建立联系，涵盖设计、开发、营销、写作、视频和',
      'zh-TW': 'Fiverr 是一個全球市場，企業可以在這裡與數百個分類下的優秀自由工作者和代理機構建立聯繫，涵蓋設計、開發、行銷、寫作、影片和',
    },
    '. You find the right expert, agree on the details and cost, and get started. No lengthy hiring process involved. From same-day tasks to long-term projects, Fiverr makes it simple to get the work done. It fits startups moving fast, growing businesses looking to scale, and everything in between.': {
      'zh-CN': '。你能找到合适的专家，商定细节和费用后即可开始。无需冗长的招聘流程。从当天完成的任务到长期项目，Fiverr 都能让工作更简单。它适合快速发展的初创公司、寻求扩张的成长型企业，以及介于两者之间的各种团队。',
      'zh-TW': '。你能找到合適的專家，商定細節和費用後即可開始。無需冗長的招聘流程。從當天完成的任務到長期專案，Fiverr 都能讓工作更簡單。它適合快速發展的新創公司、尋求擴張的成長型企業，以及介於兩者之間的各種團隊。',
    },
    'Businesses hire on Fiverr for a variety of needs: from launching a brand and building a website to running content production, managing social media, or scaling up for a big campaign. You can hire for a one-time project, set up ongoing work with hourly contracts, or send a custom offer built around exactly what you need. Either way, you\'re messaging the freelancer directly so there’s no middleman. You can also message a freelancer who\'s online now and get a quick reply, not a multi-day back-and-forth.': {
      'zh-CN': '企业在 Fiverr 上招聘的原因多种多样：从打造品牌、搭建网站，到内容制作、社媒运营，或为大型活动扩充人手。你可以为一次性项目招聘，也可以通过按小时合同建立长期合作，或围绕确切需求发送定制报价。无论哪种方式，你都在直接与自由职业者沟通，没有中间商。你还可以给当前在线的自由职业者发消息，快速得到回复，而不是来回沟通好几天。',
      'zh-TW': '企業在 Fiverr 上招聘的原因多種多樣：從打造品牌、架設網站，到內容製作、社群營運，或為大型活動擴充人手。你可以為一次性專案招聘，也可以透過按小時合約建立長期合作，或圍繞確切需求傳送自訂報價。無論哪種方式，你都在直接與自由工作者溝通，沒有中間商。你還可以給目前在線的自由工作者傳訊息，快速得到回覆，而不是來回溝通好幾天。',
    },
    'Once you find someone who understands your business, you can keep working with them for as long as you want. No retainers or agency overhead. Just the right talent, whenever you need it.': {
      'zh-CN': '一旦找到了解你业务的人，你就可以想合作多久就合作多久。没有聘用定金，也没有代理机构的额外开销。需要时，就能找到合适的人才。',
      'zh-TW': '一旦找到了解你業務的人，你就可以想合作多久就合作多久。沒有聘用定金，也沒有代理機構的額外開銷。需要時，就能找到合適的人才。',
    },
    'Finding the right freelancer can be quick, if you know where to look. Search by role, skill, or service, browse top talent, or message an online freelancer directly and get a fast reply. Or if you know exactly what you want, request a custom offer built around your project. You can message the freelancer first, share what you\'re trying to achieve, and make sure it\'s the right fit before a single dollar changes hands or any agreement is made.': {
      'zh-CN': '只要知道去哪里找，找到合适的自由职业者可以很快。按角色、技能或服务搜索，浏览顶尖人才，或直接给在线的自由职业者发消息并快速收到回复。如果你明确知道自己想要什么，也可以围绕项目需求申请定制报价。你可以先给自由职业者发消息，说明你想实现的目标，在支付任何费用或达成任何协议之前确认对方是否合适。',
      'zh-TW': '只要知道去哪裡找，找到合適的自由工作者可以很快。依角色、技能或服務搜尋，瀏覽頂尖人才，或直接給在線的自由工作者傳訊息並快速收到回覆。如果你明確知道自己想要什麼，也可以圍繞專案需求申請自訂報價。你可以先給自由工作者傳訊息，說明你想實現的目標，在支付任何費用或達成任何協議之前確認對方是否合適。',
    },
    'Not sure where to start? Check out': {
      'zh-CN': '不知道从哪里开始？查看',
      'zh-TW': '不知道從哪裡開始？查看',
    },
    'for a quick walkthrough.': {
      'zh-CN': '了解快速上手。',
      'zh-TW': '了解快速上手。',
    },
    'Every freelancer on Fiverr has a public profile with real client reviews, portfolio samples, and a proven track record, so there aren’t any surprises. Our': {
      'zh-CN': 'Fiverr 上的每位自由职业者都有公开资料，包含真实客户评价、作品集样本和经过验证的过往记录，所以不会有意外。我们的',
      'zh-TW': 'Fiverr 上的每位自由工作者都有公開檔案，包含真實客戶評價、作品集樣本和經過驗證的過往紀錄，所以不會有意外。我們的',
    },
    'shows how consistent and responsive a freelancer has been over time, and doesn’t reflect just a single rating.': {
      'zh-CN': '展示自由职业者长期以来的稳定性和响应速度，而不只是反映单次评分。',
      'zh-TW': '展示自由工作者長期以來的穩定性和回應速度，而不只是反映單次評分。',
    },
    'For an extra layer of assurance, look for individually vetted freelancers. They\'re screened for expertise, communication, and proven results, so not everyone qualifies. Browsing vetted freelancers is free; you only pay for the work itself.': {
      'zh-CN': '如需额外保障，可以寻找经过单独审核的自由职业者。他们会接受专业能力、沟通能力和过往成果的筛选，因此并非所有人都能通过。浏览认证自由职业者免费；你只需为实际工作付费。',
      'zh-TW': '如需額外保障，可以尋找經過單獨審核的自由工作者。他們會接受專業能力、溝通能力和過往成果的篩選，因此並非所有人都能通過。瀏覽認證自由工作者免費；你只需為實際工作付費。',
    },
    "You pay upfront, but your money is held securely and is only released once you've approved the work or after a set review period passes. If something doesn't go as expected, Fiverr's": {
      'zh-CN': '你需要预先付款，但资金会被安全托管，只有在你批准工作或设定的审核期结束后才会放款。如果出现意外，Fiverr 的',
      'zh-TW': '你需要預先付款，但資金會被安全託管，只有在你核准工作或設定的審核期結束後才會放款。如果出現意外，Fiverr 的',
    },
    'is there to help sort it out.': {
      'zh-CN': '会协助解决问题。',
      'zh-TW': '會協助解決問題。',
    },
    'For businesses managing multiple projects, Fiverr offers invoicing and team billing, making it easy to manage payments across your whole team.': {
      'zh-CN': '对于管理多个项目的企业，Fiverr 提供发票和团队账单功能，让整个团队的付款管理更轻松。',
      'zh-TW': '對於管理多個專案的企業，Fiverr 提供發票和團隊帳單功能，讓整個團隊的付款管理更輕鬆。',
    },
    "With an agency you're paying for overhead and margins on top of the actual work. On Fiverr, you get direct access to talent with transparent pricing and a path from brief to kickoff in hours, not months.": {
      'zh-CN': '通过代理机构，你除了实际工作费用，还要支付运营成本和加价。在 Fiverr 上，你可以直接接触人才，价格透明，从需求简报到项目启动只需数小时，而不是数月。',
      'zh-TW': '透過代理機構，你除了實際工作費用，還要支付營運成本和加成。在 Fiverr 上，你可以直接接觸人才，價格透明，從需求簡報到專案啟動只需數小時，而不是數月。',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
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
    'Wix website redesign': { 'zh-CN': 'Wix 网站改版', 'zh-TW': 'Wix 網站改版' },
    'Build Squarespace website': { 'zh-CN': '搭建 Squarespace 网站', 'zh-TW': '架設 Squarespace 網站' },
    'AI movie trailer': { 'zh-CN': 'AI 电影预告片', 'zh-TW': 'AI 電影預告片' },
    'QuickBooks clean up': { 'zh-CN': 'QuickBooks 账目整理', 'zh-TW': 'QuickBooks 帳目整理' },
    'Female voiceover': { 'zh-CN': '女声配音', 'zh-TW': '女聲配音' },
    'YouTube channel monetization': { 'zh-CN': 'YouTube 频道变现', 'zh-TW': 'YouTube 頻道變現' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Select logo style': { 'zh-CN': '选择 Logo 风格', 'zh-TW': '選擇 Logo 風格' },
    'Logo style': { 'zh-CN': 'Logo 风格', 'zh-TW': 'Logo 風格' },
    'Budget': { 'zh-CN': '预算', 'zh-TW': '預算' },
    'Vetted talent': { 'zh-CN': '认证人才', 'zh-TW': '認證人才' },
    'Online now': { 'zh-CN': '当前在线', 'zh-TW': '目前線上' },
    'Sort by:': { 'zh-CN': '排序方式：', 'zh-TW': '排序方式：' },
    'Best selling': { 'zh-CN': '热销', 'zh-TW': '熱銷' },
    'Relevance': { 'zh-CN': '相关性', 'zh-TW': '相關性' },
    'Newest arrivals': { 'zh-CN': '最新上架', 'zh-TW': '最新上架' },
    'Show results': { 'zh-CN': '显示结果', 'zh-TW': '顯示結果' },
    'Price range': { 'zh-CN': '价格区间', 'zh-TW': '價格區間' },
    'Delivery time': { 'zh-CN': '交付时间', 'zh-TW': '交付時間' },
    'Seller level': { 'zh-CN': '卖家等级', 'zh-TW': '賣家等級' },
    'Seller location': { 'zh-CN': '卖家所在地', 'zh-TW': '賣家所在地' },
    'Pro services': { 'zh-CN': 'Pro 服务', 'zh-TW': 'Pro 服務' },
    'Vetted Pro': { 'zh-CN': '认证 Pro', 'zh-TW': '認證 Pro' },
    'Top Rated': { 'zh-CN': '顶级', 'zh-TW': '頂級' },
    'Level 1': { 'zh-CN': '1 级', 'zh-TW': '1 級' },
    'Level 2': { 'zh-CN': '2 级', 'zh-TW': '2 級' },
    'New Seller': { 'zh-CN': '新卖家', 'zh-TW': '新賣家' },
    'Rising Talent': { 'zh-CN': '新锐人才', 'zh-TW': '新銳人才' },
    "Fiverr's Choice": { 'zh-CN': 'Fiverr 精选', 'zh-TW': 'Fiverr 精選' },
    'Offers video consultations': { 'zh-CN': '提供视频咨询', 'zh-TW': '提供視訊諮詢' },
    'From': { 'zh-CN': '低至', 'zh-TW': '低至' },
    'Gigs you may like': { 'zh-CN': '你可能喜欢的服务', 'zh-TW': '你可能喜歡的服務' },
    'Offers hourly rates': { 'zh-CN': '提供按小时计费', 'zh-TW': '提供按小時計費' },
    'Project management': { 'zh-CN': '项目管理', 'zh-TW': '專案管理' },
    'Business development': { 'zh-CN': '业务拓展', 'zh-TW': '業務拓展' },
    'Project coordination': { 'zh-CN': '项目协调', 'zh-TW': '專案協調' },
    'Market research': { 'zh-CN': '市场调研', 'zh-TW': '市場調查' },
    'Audio recording': { 'zh-CN': '音频录制', 'zh-TW': '音訊錄製' },
    'Proofreading': { 'zh-CN': '校对', 'zh-TW': '校對' },
    'Chinese accent': { 'zh-CN': '中文口音', 'zh-TW': '中文口音' },
    'Verified Pro services in Project Management': { 'zh-CN': '项目管理领域的认证 Pro 服务', 'zh-TW': '專案管理領域的認證 Pro 服務' },
    'Hand-vetted talent for all your professional needs.': { 'zh-CN': '为你所有专业需求精心筛选的人才。', 'zh-TW': '為你所有專業需求精心篩選的人才。' },
    'Show All': { 'zh-CN': '查看全部', 'zh-TW': '查看全部' },
    'freelancers': { 'zh-CN': '位自由职业者', 'zh-TW': '位自由工作者' },
    'While browsing, click the heart icon to save to a list freelancers or services that stood out.': {
      'zh-CN': '浏览时，点击爱心图标即可将出众的自由职业者或服务保存到列表。',
      'zh-TW': '瀏覽時，點擊愛心圖示即可將出眾的自由工作者或服務儲存到清單。',
    },
    'All your hires in one place': { 'zh-CN': '所有雇佣记录，集中一处', 'zh-TW': '所有雇用紀錄，集中一處' },
    'Hire freelancers and agencies to create a trusted network that you and other members are happy to go back to.': {
      'zh-CN': '雇佣自由职业者和代理机构，建立你和其他成员都乐于再次合作的可靠网络。',
      'zh-TW': '雇用自由工作者和代理機構，建立你和其他成員都樂於再次合作的可靠網路。',
    },
    'All': { 'zh-CN': '全部', 'zh-TW': '全部' },
    'Minimalist': { 'zh-CN': '极简', 'zh-TW': '極簡' },
    'Modern': { 'zh-CN': '现代', 'zh-TW': '現代' },
    'Hand-drawn': { 'zh-CN': '手绘', 'zh-TW': '手繪' },
    'Vintage': { 'zh-CN': '复古', 'zh-TW': '復古' },
    'Cartoon': { 'zh-CN': '卡通', 'zh-TW': '卡通' },
    '3D': { 'zh-CN': '3D', 'zh-TW': '3D' },
    'Lettering': { 'zh-CN': '字体设计', 'zh-TW': '字體設計' },
    'Geometric': { 'zh-CN': '几何', 'zh-TW': '幾何' },
    'Signature': { 'zh-CN': '签名', 'zh-TW': '簽名' },
    'Watercolor': { 'zh-CN': '水彩', 'zh-TW': '水彩' },
    'Category': { 'zh-CN': '分类', 'zh-TW': '分類' },
    'Service type': { 'zh-CN': '服务类型', 'zh-TW': '服務類型' },
    'No results found': { 'zh-CN': '未找到结果', 'zh-TW': '找不到結果' },
    'Try adjusting your search': { 'zh-CN': '尝试调整搜索条件', 'zh-TW': '嘗試調整搜尋條件' },
    'Clear filters': { 'zh-CN': '清除筛选', 'zh-TW': '清除篩選' },
    'Filters': { 'zh-CN': '筛选', 'zh-TW': '篩選' },
    'Filter': { 'zh-CN': '筛选', 'zh-TW': '篩選' },
    'Any price': { 'zh-CN': '任意价格', 'zh-TW': '任意價格' },
    'Any delivery time': { 'zh-CN': '任意交付时间', 'zh-TW': '任意交付時間' },
    'Any level': { 'zh-CN': '任意等级', 'zh-TW': '任意等級' },
    'Online sellers': { 'zh-CN': '在线卖家', 'zh-TW': '線上賣家' },
    'Pro sellers': { 'zh-CN': 'Pro 卖家', 'zh-TW': 'Pro 賣家' },
    'Show more': { 'zh-CN': '显示更多', 'zh-TW': '顯示更多' },
    'Showing results for': { 'zh-CN': '搜索结果：', 'zh-TW': '搜尋結果：' },
    'Search results': { 'zh-CN': '搜索结果', 'zh-TW': '搜尋結果' },
    'Freelance network': { 'zh-CN': '自由职业者网络', 'zh-TW': '自由工作者網路' },
    'Give feedback': { 'zh-CN': '提供反馈', 'zh-TW': '提供回饋' },
    'Based on your activity': { 'zh-CN': '基于你的活动', 'zh-TW': '依據你的活動' },
    'Recently viewed': { 'zh-CN': '最近浏览', 'zh-TW': '最近瀏覽' },
    'All hires': { 'zh-CN': '全部雇佣', 'zh-TW': '全部雇用' },
    'Your lists': { 'zh-CN': '你的列表', 'zh-TW': '你的清單' },
    'While browsing, click the heart icon to save freelancers or services that stood out.': {
      'zh-CN': '浏览时，点击爱心图标即可收藏让你眼前一亮的自由职业者或服务。',
      'zh-TW': '瀏覽時，點擊愛心圖示即可收藏讓你眼前一亮的自由工作者或服務。',
    },
    'Results for': { 'zh-CN': '搜索结果：', 'zh-TW': '搜尋結果：' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Basic': { 'zh-CN': '基础版', 'zh-TW': '基礎版' },
    'Standard': { 'zh-CN': '标准版', 'zh-TW': '標準版' },
    'Premium': { 'zh-CN': '高级版', 'zh-TW': '高級版' },
    'Save up to 20% with': { 'zh-CN': '订阅可省最高 20%：', 'zh-TW': '訂閱可省最高 20%：' },
    'Subscribe to Save': { 'zh-CN': '订阅省钱', 'zh-TW': '訂閱省錢' },
    'Revisions': { 'zh-CN': '修改', 'zh-TW': '修改' },
    'Logo transparency': { 'zh-CN': 'Logo 透明背景', 'zh-TW': 'Logo 透明背景' },
    'Vector file': { 'zh-CN': '矢量文件', 'zh-TW': '向量檔案' },
    'Printable file': { 'zh-CN': '可打印文件', 'zh-TW': '可列印檔案' },
    'Include 3D mockup': { 'zh-CN': '包含 3D 效果图', 'zh-TW': '包含 3D 效果圖' },
    'Include source file': { 'zh-CN': '包含源文件', 'zh-TW': '包含原始檔' },
    'Contact me': { 'zh-CN': '联系我', 'zh-TW': '聯絡我' },
    'Need flexibility when hiring?': { 'zh-CN': '需要更灵活的雇佣方式？', 'zh-TW': '需要更靈活的雇用方式？' },
    'Hire by the hour, ideal for long-term projects with flexible hours and weekly payments.': {
      'zh-CN': '按小时雇佣，适合需要灵活工时和每周结算的长期项目。',
      'zh-TW': '依小時雇用，適合需要彈性工時和每週結算的長期專案。',
    },
    '/hour': { 'zh-CN': '/小时', 'zh-TW': '/小時' },
    'Request hourly offer': { 'zh-CN': '申请按小时报价', 'zh-TW': '申請依小時報價' },
    'Among my clients': { 'zh-CN': '服务过的客户', 'zh-TW': '服務過的客戶' },
    'Full Screen': { 'zh-CN': '全屏', 'zh-TW': '全螢幕' },
    'More options': { 'zh-CN': '更多选项', 'zh-TW': '更多選項' },
    'Gig Summary': { 'zh-CN': '服务摘要', 'zh-TW': '服務摘要' },
    'Toggle': { 'zh-CN': '展开/收起', 'zh-TW': '展開/收合' },
    'What people loved about this freelancer': { 'zh-CN': '客户对这位自由职业者的评价', 'zh-TW': '客戶對這位自由工作者的評價' },
    'See all reviews': { 'zh-CN': '查看全部评价', 'zh-TW': '查看全部評價' },
    'Vetted by Fiverr Pro': { 'zh-CN': 'Fiverr Pro 认证', 'zh-TW': 'Fiverr Pro 認證' },
    'About this gig': { 'zh-CN': '关于此服务', 'zh-TW': '關於此服務' },
    'Delivery style preference': { 'zh-CN': '交付风格偏好', 'zh-TW': '交付風格偏好' },
    'Please inform the freelancer of any preferences or concerns regarding the use of AI tools in the completion and/or delivery of the work.': {
      'zh-CN': '请告知自由职业者你对使用 AI 工具完成或交付作品的任何偏好或顾虑。',
      'zh-TW': '請告知自由工作者你對使用 AI 工具完成或交付作品的任何偏好或顧慮。',
    },
    'Book a consultation': { 'zh-CN': '预约咨询', 'zh-TW': '預約諮詢' },
    'Vetted for': { 'zh-CN': '认证领域', 'zh-TW': '認證領域' },
    'My Portfolio': { 'zh-CN': '我的作品集', 'zh-TW': '我的作品集' },
    'Reviews': { 'zh-CN': '评价', 'zh-TW': '評價' },
    'Rating Breakdown': { 'zh-CN': '评分明细', 'zh-TW': '評分明細' },
    'Search reviews': { 'zh-CN': '搜索评价', 'zh-TW': '搜尋評價' },
    'Most relevant': { 'zh-CN': '最相关', 'zh-TW': '最相關' },
    "Seller's Response": { 'zh-CN': '卖家回复', 'zh-TW': '賣家回覆' },
    'Helpful': { 'zh-CN': '有帮助', 'zh-TW': '有幫助' },
    'Yes': { 'zh-CN': '是', 'zh-TW': '是' },
    'No': { 'zh-CN': '否', 'zh-TW': '否' },
    'Show More Reviews': { 'zh-CN': '显示更多评价', 'zh-TW': '顯示更多評價' },
    'Related tags': { 'zh-CN': '相关标签', 'zh-TW': '相關標籤' },
    'More from': { 'zh-CN': '更多来自', 'zh-TW': '更多來自' },
    'Ongoing collaboration': { 'zh-CN': '持续合作中', 'zh-TW': '持續合作中' },
    'Price': { 'zh-CN': '价格', 'zh-TW': '價格' },
    'Duration': { 'zh-CN': '时长', 'zh-TW': '時長' },
    'About the seller': { 'zh-CN': '关于卖家', 'zh-TW': '關於賣家' },
    'Scroll to about the seller': { 'zh-CN': '滚动到卖家信息', 'zh-TW': '捲動到賣家資訊' },
    'Report this gig': { 'zh-CN': '举报此服务', 'zh-TW': '檢舉此服務' },
    'Share this gig': { 'zh-CN': '分享此服务', 'zh-TW': '分享此服務' },
    'Save to list': { 'zh-CN': '收藏', 'zh-TW': '收藏' },
    'Package includes': { 'zh-CN': '套餐包含', 'zh-TW': '方案包含' },
    "What's included": { 'zh-CN': '包含内容', 'zh-TW': '包含內容' },
    'Total': { 'zh-CN': '总计', 'zh-TW': '總計' },
    'Select': { 'zh-CN': '选择', 'zh-TW': '選擇' },
    'Continue to payment': { 'zh-CN': '继续付款', 'zh-TW': '繼續付款' },
    'Compare packages': { 'zh-CN': '比较套餐', 'zh-TW': '比較方案' },
    'Delivery': { 'zh-CN': '交付', 'zh-TW': '交付' },
    'Revisions included': { 'zh-CN': '包含修改', 'zh-TW': '包含修改' },
    'Order now': { 'zh-CN': '立即下单', 'zh-TW': '立即下單' },
    'Add to cart': { 'zh-CN': '加入购物车', 'zh-TW': '加入購物車' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Public Name': { 'zh-CN': '公开名称', 'zh-TW': '公開名稱' },
    'Seller Badge': { 'zh-CN': '卖家徽章', 'zh-TW': '賣家徽章' },
    'Rating': { 'zh-CN': '评分', 'zh-TW': '評分' },
    'Seller Level Badge': { 'zh-CN': '卖家等级', 'zh-TW': '賣家等級' },
    'About me': { 'zh-CN': '关于我', 'zh-TW': '關於我' },
    'Skills': { 'zh-CN': '技能', 'zh-TW': '技能' },
    'Skills List': { 'zh-CN': '技能列表', 'zh-TW': '技能列表' },
    'Pro SubCategories': { 'zh-CN': 'Pro 子分类', 'zh-TW': 'Pro 子分類' },
    'See my services': { 'zh-CN': '查看我的服务', 'zh-TW': '查看我的服務' },
    '/ project': { 'zh-CN': '/ 项目', 'zh-TW': '/ 專案' },
    'Portfolio': { 'zh-CN': '作品集', 'zh-TW': '作品集' },
    'Read recommendations from outside Fiverr': { 'zh-CN': '查看来自 Fiverr 外部的推荐', 'zh-TW': '查看來自 Fiverr 外部的推薦' },
    'Company:': { 'zh-CN': '公司：', 'zh-TW': '公司：' },
    'Approved': { 'zh-CN': '已批准', 'zh-TW': '已批准' },
    'Offline': { 'zh-CN': '离线', 'zh-TW': '離線' },
    'Online': { 'zh-CN': '在线', 'zh-TW': '線上' },
    'Want to work on an hourly basis?': { 'zh-CN': '想按小时合作吗？', 'zh-TW': '想依小時合作嗎？' },
    'Ask about hourly orders': { 'zh-CN': '咨询按小时订单', 'zh-TW': '諮詢依小時訂單' },
    'Contact': { 'zh-CN': '联系', 'zh-TW': '聯絡' },
    'More details': { 'zh-CN': '更多详情', 'zh-TW': '更多詳情' },
    'Verified': { 'zh-CN': '已认证', 'zh-TW': '已認證' },
    'Response time': { 'zh-CN': '响应时间', 'zh-TW': '回應時間' },
    'About': { 'zh-CN': '关于', 'zh-TW': '關於' },
    'Reviews for this seller': { 'zh-CN': '此卖家的评价', 'zh-TW': '此賣家的評價' },
    'Recommendations': { 'zh-CN': '推荐', 'zh-TW': '推薦' },
    'Seller': { 'zh-CN': '卖家', 'zh-TW': '賣家' },
    'Freelancer': { 'zh-CN': '自由职业者', 'zh-TW': '自由工作者' },
    'Member since': { 'zh-CN': '加入时间', 'zh-TW': '加入時間' },
    'Last delivery': { 'zh-CN': '最近交付', 'zh-TW': '最近交付' },
    'Avg. response time': { 'zh-CN': '平均响应时间', 'zh-TW': '平均回應時間' },
    'Average response time': { 'zh-CN': '平均响应时间', 'zh-TW': '平均回應時間' },
    'Languages': { 'zh-CN': '语言', 'zh-TW': '語言' },
    'Country': { 'zh-CN': '国家/地区', 'zh-TW': '國家/地區' },
    'Member': { 'zh-CN': '会员', 'zh-TW': '會員' },
    'View profile': { 'zh-CN': '查看主页', 'zh-TW': '查看個人檔案' },
    'Seller details': { 'zh-CN': '卖家详情', 'zh-TW': '賣家詳情' },
    'Top Rated Seller': { 'zh-CN': '顶级卖家', 'zh-TW': '頂級賣家' },
    'Highly rated': { 'zh-CN': '广受好评', 'zh-TW': '廣受好評' },
    'Repeat clients': { 'zh-CN': '回头客', 'zh-TW': '回頭客' },
    'High response rate': { 'zh-CN': '高响应率', 'zh-TW': '高回應率' },
    'Offers consultations': { 'zh-CN': '提供咨询服务', 'zh-TW': '提供諮詢服務' },
    'Reviews as Seller': { 'zh-CN': '作为卖家的评价', 'zh-TW': '作為賣家的評價' },
    'Reviews as Buyer': { 'zh-CN': '作为买家的评价', 'zh-TW': '作為買家的評價' },
    'Work samples': { 'zh-CN': '作品样本', 'zh-TW': '作品樣本' },
    'Languages spoken': { 'zh-CN': '使用语言', 'zh-TW': '使用語言' },
    'Location': { 'zh-CN': '位置', 'zh-TW': '位置' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Find services': { 'zh-CN': '查找服务', 'zh-TW': '尋找服務' },
    'Find freelance talent — your way': { 'zh-CN': '以你的方式寻找自由职业人才', 'zh-TW': '以你的方式尋找自由工作人才' },
    "Fiverr's AI headhunter": { 'zh-CN': 'Fiverr 的 AI 猎头', 'zh-TW': 'Fiverr 的 AI 獵頭' },
    'Hi! What are you hiring for today?': { 'zh-CN': '你好！你今天想招聘什么？', 'zh-TW': '你好！你今天想招聘什麼？' },
    'e.g. A logo for my bakery': { 'zh-CN': '例如：为我的面包店设计 Logo', 'zh-TW': '例如：為我的麵包店設計 Logo' },
    "Save the endless search — we'll source, interview, and vet freelancers for you.": {
      'zh-CN': '无需再无尽搜索——我们会为你寻找、面试并审核自由职业者。',
      'zh-TW': '無需再無盡搜尋——我們會為你尋找、面試並審核自由工作者。',
    },
    'Get a team built for you': { 'zh-CN': '为你组建专属团队', 'zh-TW': '為你組建專屬團隊' },
    "Big project? No problem. We'll build a freelance team and fully execute your project.": {
      'zh-CN': '项目很大？没问题。我们会组建自由职业者团队，全面执行你的项目。',
      'zh-TW': '專案很大？沒問題。我們會組建自由工作者團隊，全面執行你的專案。',
    },
    'Custom pricing': { 'zh-CN': '定制价格', 'zh-TW': '客製價格' },
    'Book free consultation': { 'zh-CN': '预约免费咨询', 'zh-TW': '預約免費諮詢' },
    'Trending': { 'zh-CN': '热门', 'zh-TW': '熱門' },
    'Turn your expertise into a global business': { 'zh-CN': '把你的专业能力转化为全球业务', 'zh-TW': '把你的專業能力轉化為全球業務' },
    'Turn your expertise': { 'zh-CN': '把你的专业能力', 'zh-TW': '把你的專業能力' },
    'into a global business': { 'zh-CN': '转化为全球业务', 'zh-TW': '轉化為全球業務' },
    'By service': { 'zh-CN': '按服务', 'zh-TW': '依服務' },
    'Explore Graphics & Design': { 'zh-CN': '探索图形与设计', 'zh-TW': '探索圖形與設計' },
    'You might be interested in Graphics & Design': { 'zh-CN': '你可能对图形与设计感兴趣', 'zh-TW': '你可能對圖形與設計感興趣' },
    'Recommended for you': { 'zh-CN': '为你推荐', 'zh-TW': '為你推薦' },
    'Report an issue': { 'zh-CN': '报告问题', 'zh-TW': '回報問題' },
    'Logo type': { 'zh-CN': 'Logo 类型', 'zh-TW': 'Logo 類型' },
    'File format': { 'zh-CN': '文件格式', 'zh-TW': '檔案格式' },
    'Projects': { 'zh-CN': '项目', 'zh-TW': '專案' },
    'Ad': { 'zh-CN': '广告', 'zh-TW': '廣告' },
    'Search Fiverr': { 'zh-CN': '搜索 Fiverr', 'zh-TW': '搜尋 Fiverr' },
    'Skip to main content': { 'zh-CN': '跳到主要内容', 'zh-TW': '跳到主要內容' },
    'Accessibility Menu': { 'zh-CN': '无障碍菜单', 'zh-TW': '無障礙選單' },
    'Open the accessibility menu': { 'zh-CN': '打开无障碍菜单', 'zh-TW': '開啟無障礙選單' },
    'Enable accessibility for low vision': { 'zh-CN': '为低视力用户启用无障碍功能', 'zh-TW': '為低視力使用者啟用無障礙功能' },
    'Scroll categories right': { 'zh-CN': '向右滚动分类', 'zh-TW': '向右捲動分類' },
    'Scroll talents right': { 'zh-CN': '向右滚动人才', 'zh-TW': '向右捲動人才' },
    'right': { 'zh-CN': '向右', 'zh-TW': '向右' },
    'left': { 'zh-CN': '向左', 'zh-TW': '向左' },
    'breadcrumbs': { 'zh-CN': '面包屑导航', 'zh-TW': '麵包屑導覽' },
    'Report this content': { 'zh-CN': '举报此内容', 'zh-TW': '檢舉此內容' },
    'Go to gig': { 'zh-CN': '前往服务', 'zh-TW': '前往服務' },
    'More about me': { 'zh-CN': '更多关于我', 'zh-TW': '更多關於我' },
    'Message': { 'zh-CN': '发消息', 'zh-TW': '傳訊息' },
    'Ordered': { 'zh-CN': '已下单', 'zh-TW': '已下單' },
    'reviews for this Gig': { 'zh-CN': '条服务评价', 'zh-TW': '則服務評價' },
    'Unlimited Revisions': { 'zh-CN': '无限次修改', 'zh-TW': '無限次修改' },
    'Monogram': { 'zh-CN': '字母组合标志', 'zh-TW': '字母組合標誌' },
    'Pictorial': { 'zh-CN': '图形标志', 'zh-TW': '圖形標誌' },
    'Wordmark': { 'zh-CN': '文字标志', 'zh-TW': '文字標誌' },
    '+ See More': { 'zh-CN': '查看更多', 'zh-TW': '查看更多' },
    '(see FAQ).': { 'zh-CN': '（见常见问题）。', 'zh-TW': '（見常見問題）。' },
    'Resolution Center': { 'zh-CN': '调解中心', 'zh-TW': '調解中心' },
    'freelancer level system': { 'zh-CN': '自由职业者等级体系', 'zh-TW': '自由工作者等級體系' },
    'Graphic designer': { 'zh-CN': '平面设计师', 'zh-TW': '平面設計師' },
    'Logo designer': { 'zh-CN': 'Logo 设计师', 'zh-TW': 'Logo 設計師' },
    'Video editor': { 'zh-CN': '视频剪辑师', 'zh-TW': '影片剪輯師' },
    'Website designer': { 'zh-CN': '网站设计师', 'zh-TW': '網站設計師' },
    'Adobe Photoshop expert': { 'zh-CN': 'Adobe Photoshop 专家', 'zh-TW': 'Adobe Photoshop 專家' },
    'United States': { 'zh-CN': '美国', 'zh-TW': '美國' },
    'United Kingdom': { 'zh-CN': '英国', 'zh-TW': '英國' },
    'Germany': { 'zh-CN': '德国', 'zh-TW': '德國' },
    'United Arab Emirates': { 'zh-CN': '阿拉伯联合酋长国', 'zh-TW': '阿拉伯聯合大公國' },
    'Project based': { 'zh-CN': '按项目计费', 'zh-TW': '按專案計費' },
    'Create your profile': { 'zh-CN': '创建你的资料', 'zh-TW': '建立你的檔案' },
    'A smarter way to work,': { 'zh-CN': '更聪明的工作方式，', 'zh-TW': '更聰明的工作方式，' },
    'grow, and earn': { 'zh-CN': '成长并赚钱', 'zh-TW': '成長並賺錢' },
    'We grow better together': { 'zh-CN': '我们一起成长得更好', 'zh-TW': '我們一起成長得更好' },
    'Find yours.': { 'zh-CN': '找到属于你的机会。', 'zh-TW': '找到屬於你的機會。' },
    'Grow a global business from': { 'zh-CN': '在全球开展业务，从', 'zh-TW': '在全球開展業務，從' },
    'Opportunities for every expert.': { 'zh-CN': '每位专家都有机会。', 'zh-TW': '每位專家都有機會。' },
    "Let’s show the world what you’ve got to offer": { 'zh-CN': '让世界看到你的才华', 'zh-TW': '讓世界看到你的才華' },
    'See how top freelance talent grows on Fiverr': { 'zh-CN': '看看顶尖自由职业者如何在 Fiverr 成长', 'zh-TW': '看看頂尖自由工作者如何在 Fiverr 成長' },
    'Work with leading companies': { 'zh-CN': '与领先企业合作', 'zh-TW': '與領先企業合作' },
    'your talent and expertise': { 'zh-CN': '你的才华与专业能力', 'zh-TW': '你的才華與專業能力' },
    'Discover more': { 'zh-CN': '了解更多', 'zh-TW': '了解更多' },
    'Build a mobile app': { 'zh-CN': '构建移动应用', 'zh-TW': '建置行動應用' },
    'Build a WordPress website': { 'zh-CN': '构建 WordPress 网站', 'zh-TW': '建置 WordPress 網站' },
    'Develop AI applications': { 'zh-CN': '开发 AI 应用', 'zh-TW': '開發 AI 應用' },
    'Develop an online store': { 'zh-CN': '开发在线商店', 'zh-TW': '開發線上商店' },
    'Create a web app': { 'zh-CN': '创建 Web 应用', 'zh-TW': '建立 Web 應用' },
    'Integrate APIs': { 'zh-CN': '集成 API', 'zh-TW': '整合 API' },
    'Build a mobile application from planning and development through testing and launch.': { 'zh-CN': '从规划、开发到测试和发布，构建移动应用。', 'zh-TW': '從規劃、開發到測試和發布，建置行動應用。' },
    'Design and build a custom WordPress website with clean structure and performance in mind.': { 'zh-CN': '设计并构建结构清晰、性能优先的定制 WordPress 网站。', 'zh-TW': '設計並建置結構清晰、效能優先的客製 WordPress 網站。' },
    'In search of a developer who can build a custom web application from planning to launch.': { 'zh-CN': '寻找能从规划到发布构建定制 Web 应用的开发者。', 'zh-TW': '尋找能從規劃到發布建置客製 Web 應用的開發者。' },
    'In search of a developer who can build reliable API integrations and automations.': { 'zh-CN': '寻找能构建可靠 API 集成与自动化的开发者。', 'zh-TW': '尋找能建置可靠 API 整合與自動化的開發者。' },
    'In search of a developer who can turn AI use cases into production-ready applications.': { 'zh-CN': '寻找能把 AI 用例落地为生产级应用的开发者。', 'zh-TW': '尋找能把 AI 用例落地為生產級應用的開發者。' },
    'Looking for a developer who can build a scalable eCommerce store for our brand.': { 'zh-CN': '寻找能为我们的品牌构建可扩展电商商店的开发者。', 'zh-TW': '尋找能為我們的品牌建置可擴展電商商店的開發者。' },
    'Clients from 50+ countries': { 'zh-CN': '客户来自 50+ 个国家', 'zh-TW': '客戶來自 50+ 個國家' },
    'Additional verification may be required at a later stage': { 'zh-CN': '后续可能需要额外验证', 'zh-TW': '後續可能需要額外驗證' },
    'Continue with Apple': { 'zh-CN': '使用 Apple 继续', 'zh-TW': '使用 Apple 繼續' },
    'Continue with Facebook': { 'zh-CN': '使用 Facebook 继续', 'zh-TW': '使用 Facebook 繼續' },
    "Join Fiverr's community of trusted talent": { 'zh-CN': '加入 Fiverr 值得信赖的人才社区', 'zh-TW': '加入 Fiverr 值得信賴的人才社群' },
    'Work with': { 'zh-CN': '合作客户', 'zh-TW': '合作客戶' },
    'Local clubs': { 'zh-CN': '本地社群', 'zh-TW': '在地社群' },
    'Find your community': { 'zh-CN': '找到你的社群', 'zh-TW': '找到你的社群' },
    'Millionaire Milestone Club': { 'zh-CN': '百万里程碑俱乐部', 'zh-TW': '百萬里程碑俱樂部' },
    'Explore the stories': { 'zh-CN': '探索这些故事', 'zh-TW': '探索這些故事' },
    'Webinars': { 'zh-CN': '网络研讨会', 'zh-TW': '網路研討會' },
    'See upcoming events': { 'zh-CN': '查看即将开始的活动', 'zh-TW': '查看即將開始的活動' },
    'Peer support': { 'zh-CN': '同行支持', 'zh-TW': '同行支持' },
    'Join the conversation': { 'zh-CN': '加入讨论', 'zh-TW': '加入討論' },
    'sign up using email': { 'zh-CN': '使用邮箱注册', 'zh-TW': '使用電子郵件註冊' },
    'Success': { 'zh-CN': '成功，', 'zh-TW': '成功，' },
    'starts': { 'zh-CN': '从这里', 'zh-TW': '從這裡' },
    'here.': { 'zh-CN': '开始。', 'zh-TW': '開始。' },
    '$ USD': { 'zh-CN': '美元', 'zh-TW': '美元' },
    'Logo': { 'zh-CN': 'Logo', 'zh-TW': 'Logo' },
    'AI': { 'zh-CN': 'AI', 'zh-TW': 'AI' },
    'Fiverr': { 'zh-CN': 'Fiverr', 'zh-TW': 'Fiverr' },
    'EPS': { 'zh-CN': 'EPS', 'zh-TW': 'EPS' },
    'JPG': { 'zh-CN': 'JPG', 'zh-TW': 'JPG' },
    'PDF': { 'zh-CN': 'PDF', 'zh-TW': 'PDF' },
    'PNG': { 'zh-CN': 'PNG', 'zh-TW': 'PNG' },
    'PSD': { 'zh-CN': 'PSD', 'zh-TW': 'PSD' },
    'SVG': { 'zh-CN': 'SVG', 'zh-TW': 'SVG' },
    'Add your team by upgrading to Fiverr Pro Essential': { 'zh-CN': '升级到 Fiverr Pro Essential，添加你的团队', 'zh-TW': '升級到 Fiverr Pro Essential，新增你的團隊' },
    'Current plan': { 'zh-CN': '当前方案', 'zh-TW': '目前方案' },
    'Available to everyone': { 'zh-CN': '面向所有人开放', 'zh-TW': '開放給所有人' },
    'Key benefits:': { 'zh-CN': '主要权益：', 'zh-TW': '主要權益：' },
    'On-demand, global freelance talent': { 'zh-CN': '按需获取全球自由职业人才', 'zh-TW': '隨選取得全球自由工作人才' },
    'Verified work history and client reviews': { 'zh-CN': '已验证的工作经历和客户评价', 'zh-TW': '已驗證的工作經歷和客戶評價' },
    'Instant freelancer matching': { 'zh-CN': '即时匹配自由职业者', 'zh-TW': '即時匹配自由工作者' },
    'Team account with unlimited members': { 'zh-CN': '成员数量不限的团队账户', 'zh-TW': '成員數量不限的團隊帳戶' },
    "You're eligible for access": { 'zh-CN': '你符合开通资格', 'zh-TW': '你符合開通資格' },
    'Maintain access with US$1,000+ in annual orders': { 'zh-CN': '年度订单满 US$1,000 即可继续使用', 'zh-TW': '年度訂單滿 US$1,000 即可繼續使用' },
    'Everything on Fiverr, plus:': { 'zh-CN': '包含 Fiverr 全部功能，另加：', 'zh-TW': '包含 Fiverr 全部功能，另加：' },
    'Vetted freelance talent': { 'zh-CN': '经过审核的自由职业人才', 'zh-TW': '經過審核的自由工作人才' },
    '24/7 priority support': { 'zh-CN': '24/7 优先支持', 'zh-TW': '24/7 優先支援' },
    'Team collaboration tools': { 'zh-CN': '团队协作工具', 'zh-TW': '團隊協作工具' },
    "By upgrading my account, I agree to Fiverr Pro's": { 'zh-CN': '升级我的账户即表示我同意 Fiverr Pro 的', 'zh-TW': '升級我的帳戶即表示我同意 Fiverr Pro 的' },
    'You can switch at any time.': { 'zh-CN': '你可以随时切换。', 'zh-TW': '你可以隨時切換。' },
    'View all features': { 'zh-CN': '查看全部功能', 'zh-TW': '查看全部功能' },
    'Upgrade to Fiverr Pro': { 'zh-CN': '升级到 Fiverr Pro', 'zh-TW': '升級到 Fiverr Pro' },
    'Download all': { 'zh-CN': '全部下载', 'zh-TW': '全部下載' },
    'Your orders, sorted by project': { 'zh-CN': '按项目整理你的订单', 'zh-TW': '依專案整理你的訂單' },
    'Download all deliveries with one click': { 'zh-CN': '一键下载所有交付文件', 'zh-TW': '一鍵下載所有交付檔案' },
    "See what you've spent on each project": { 'zh-CN': '查看每个项目的支出', 'zh-TW': '查看每個專案的支出' },
    'Keep it private or share it with your team': { 'zh-CN': '保持私密，或与团队共享', 'zh-TW': '保持私密，或與團隊共用' },
    'See how it works': { 'zh-CN': '了解运作方式', 'zh-TW': '了解運作方式' },
    'All projects': { 'zh-CN': '全部项目', 'zh-TW': '全部專案' },
    'My project': { 'zh-CN': '我的项目', 'zh-TW': '我的專案' },
    'Total orders': { 'zh-CN': '订单总数', 'zh-TW': '訂單總數' },
    'Deliveries': { 'zh-CN': '交付', 'zh-TW': '交付' },
    'Need top-quality talent?': { 'zh-CN': '需要顶尖人才？', 'zh-TW': '需要頂尖人才？' },
    'Our AI headhunter will find it': { 'zh-CN': '我们的 AI 猎头会为你找到', 'zh-TW': '我們的 AI 獵頭會為你找到' },
    'Need top-quality talent? Our AI headhunter will find it': { 'zh-CN': '需要顶尖人才？我们的 AI 猎头会为你找到', 'zh-TW': '需要頂尖人才？我們的 AI 獵頭會為你找到' },
    'Get the strongest talent sourced for you by our AI headhunter.': { 'zh-CN': '让我们的 AI 猎头为你寻找最强人才。', 'zh-TW': '讓我們的 AI 獵頭為你尋找最強人才。' },
    'Chat with Mira': { 'zh-CN': '与 Mira 对话', 'zh-TW': '與 Mira 對話' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Success starts here': { 'zh-CN': '成功从这里开始', 'zh-TW': '成功從這裡開始' },
    'Over 700 categories': { 'zh-CN': '700 多个分类', 'zh-TW': '700 多個分類' },
    'Quality work done faster': { 'zh-CN': '更快完成高质量工作', 'zh-TW': '更快完成高品質工作' },
    'Access to talent and businesses across the globe': { 'zh-CN': '触达全球人才与企业', 'zh-TW': '觸及全球人才與企業' },
    'Sign in to your account': { 'zh-CN': '登录你的账户', 'zh-TW': '登入你的帳戶' },
    "Don't have an account?": { 'zh-CN': '还没有账户？', 'zh-TW': '還沒有帳戶？' },
    'Join here': { 'zh-CN': '在此注册', 'zh-TW': '在此註冊' },
    'Continue with Google': { 'zh-CN': '使用 Google 继续', 'zh-TW': '使用 Google 繼續' },
    'Continue with email/username': { 'zh-CN': '使用邮箱/用户名继续', 'zh-TW': '使用電子郵件/使用者名稱繼續' },
    'OR': { 'zh-CN': '或', 'zh-TW': '或' },
    'Apple': { 'zh-CN': 'Apple', 'zh-TW': 'Apple' },
    'Facebook': { 'zh-CN': 'Facebook', 'zh-TW': 'Facebook' },
    'By joining, you agree to the Fiverr': { 'zh-CN': '注册即表示你同意 Fiverr 的', 'zh-TW': '註冊即表示你同意 Fiverr 的' },
    'and to occasionally receive emails from us. Please read our': {
      'zh-CN': '并可能偶尔收到我们的邮件。请阅读我们的',
      'zh-TW': '並可能偶爾收到我們的電子郵件。請閱讀我們的',
    },
    'to learn how we use your personal data.': { 'zh-CN': '了解我们如何使用你的个人数据。', 'zh-TW': '了解我們如何使用你的個人資料。' },
    'Email/Username': { 'zh-CN': '邮箱/用户名', 'zh-TW': '電子郵件/使用者名稱' },
    'Email': { 'zh-CN': '邮箱', 'zh-TW': '電子郵件' },
    'Username': { 'zh-CN': '用户名', 'zh-TW': '使用者名稱' },
    'Password': { 'zh-CN': '密码', 'zh-TW': '密碼' },
    'Forgot password?': { 'zh-CN': '忘记密码？', 'zh-TW': '忘記密碼？' },
    'New to Fiverr?': { 'zh-CN': '初次使用 Fiverr？', 'zh-TW': '初次使用 Fiverr？' },
    'Create an account': { 'zh-CN': '创建账户', 'zh-TW': '建立帳戶' },
    'Already have an account?': { 'zh-CN': '已有账户？', 'zh-TW': '已有帳戶？' },
    'Log in': { 'zh-CN': '登录', 'zh-TW': '登入' },
    'Remember me': { 'zh-CN': '记住我', 'zh-TW': '記住我' },
    'Reset password': { 'zh-CN': '重置密码', 'zh-TW': '重設密碼' },
    'Send reset link': { 'zh-CN': '发送重置链接', 'zh-TW': '傳送重設連結' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Search': { 'zh-CN': '搜索', 'zh-TW': '搜尋' },
    'Search...': { 'zh-CN': '搜索...', 'zh-TW': '搜尋...' },
    'Close': { 'zh-CN': '关闭', 'zh-TW': '關閉' },
    'Cancel': { 'zh-CN': '取消', 'zh-TW': '取消' },
    'Save': { 'zh-CN': '保存', 'zh-TW': '儲存' },
    'Save changes': { 'zh-CN': '保存更改', 'zh-TW': '儲存變更' },
    'Delete': { 'zh-CN': '删除', 'zh-TW': '刪除' },
    'Edit': { 'zh-CN': '编辑', 'zh-TW': '編輯' },
    'Next': { 'zh-CN': '下一步', 'zh-TW': '下一步' },
    'Back': { 'zh-CN': '返回', 'zh-TW': '返回' },
    'Previous': { 'zh-CN': '上一步', 'zh-TW': '上一步' },
    'Done': { 'zh-CN': '完成', 'zh-TW': '完成' },
    'Skip': { 'zh-CN': '跳过', 'zh-TW': '略過' },
    'Continue': { 'zh-CN': '继续', 'zh-TW': '繼續' },
    'Loading...': { 'zh-CN': '加载中...', 'zh-TW': '載入中...' },
    'Loading': { 'zh-CN': '加载中', 'zh-TW': '載入中' },
    'Show less': { 'zh-CN': '收起', 'zh-TW': '收合' },
    'See more': { 'zh-CN': '查看更多', 'zh-TW': '查看更多' },
    'See less': { 'zh-CN': '收起', 'zh-TW': '收合' },
    'Learn more': { 'zh-CN': '了解更多', 'zh-TW': '了解更多' },
    'View more': { 'zh-CN': '查看更多', 'zh-TW': '查看更多' },
    'View all': { 'zh-CN': '查看全部', 'zh-TW': '查看全部' },
    'Read more': { 'zh-CN': '阅读更多', 'zh-TW': '閱讀更多' },
    'More': { 'zh-CN': '更多', 'zh-TW': '更多' },
    'Less': { 'zh-CN': '收起', 'zh-TW': '收合' },
    'OK': { 'zh-CN': '确定', 'zh-TW': '確定' },
    'Confirm': { 'zh-CN': '确认', 'zh-TW': '確認' },
    'Submit': { 'zh-CN': '提交', 'zh-TW': '提交' },
    'Send': { 'zh-CN': '发送', 'zh-TW': '傳送' },
    'Reply': { 'zh-CN': '回复', 'zh-TW': '回覆' },
    'Share': { 'zh-CN': '分享', 'zh-TW': '分享' },
    'Copy': { 'zh-CN': '复制', 'zh-TW': '複製' },
    'Copied': { 'zh-CN': '已复制', 'zh-TW': '已複製' },
    'Download': { 'zh-CN': '下载', 'zh-TW': '下載' },
    'Upload': { 'zh-CN': '上传', 'zh-TW': '上傳' },
    'Sort': { 'zh-CN': '排序', 'zh-TW': '排序' },
    'Sort by': { 'zh-CN': '排序方式', 'zh-TW': '排序方式' },
    'Clear': { 'zh-CN': '清除', 'zh-TW': '清除' },
    'Clear all': { 'zh-CN': '全部清除', 'zh-TW': '全部清除' },
    'Apply': { 'zh-CN': '应用', 'zh-TW': '套用' },
    'Reset': { 'zh-CN': '重置', 'zh-TW': '重設' },
    'Any': { 'zh-CN': '任意', 'zh-TW': '任意' },
    'None': { 'zh-CN': '无', 'zh-TW': '無' },
    'New': { 'zh-CN': '新', 'zh-TW': '新' },
    'Free': { 'zh-CN': '免费', 'zh-TW': '免費' },
    'Popular': { 'zh-CN': '热门', 'zh-TW': '熱門' },
    'Recommended': { 'zh-CN': '推荐', 'zh-TW': '推薦' },
    'Featured': { 'zh-CN': '精选', 'zh-TW': '精選' },
    'Best match': { 'zh-CN': '最佳匹配', 'zh-TW': '最佳匹配' },
    'Newest': { 'zh-CN': '最新', 'zh-TW': '最新' },
    'Price: Low to High': { 'zh-CN': '价格：从低到高', 'zh-TW': '價格：從低到高' },
    'Price: High to Low': { 'zh-CN': '价格：从高到低', 'zh-TW': '價格：從高到低' },
    'Ratings': { 'zh-CN': '评分', 'zh-TW': '評分' },
    'Orders': { 'zh-CN': '订单', 'zh-TW': '訂單' },
    'Messages': { 'zh-CN': '消息', 'zh-TW': '訊息' },
    'Notifications': { 'zh-CN': '通知', 'zh-TW': '通知' },
    'Profile': { 'zh-CN': '个人资料', 'zh-TW': '個人檔案' },
    'Settings': { 'zh-CN': '设置', 'zh-TW': '設定' },
    'Help': { 'zh-CN': '帮助', 'zh-TW': '幫助' },
    'Support': { 'zh-CN': '支持', 'zh-TW': '支援' },
    'Log out': { 'zh-CN': '退出登录', 'zh-TW': '登出' },
    'Sign out': { 'zh-CN': '退出登录', 'zh-TW': '登出' },
    'Welcome back': { 'zh-CN': '欢迎回来', 'zh-TW': '歡迎回來' },
    'Get started': { 'zh-CN': '开始使用', 'zh-TW': '開始使用' },
    'Try again': { 'zh-CN': '重试', 'zh-TW': '重試' },
    'Something went wrong': { 'zh-CN': '出错了', 'zh-TW': '發生錯誤' },
    'No results': { 'zh-CN': '无结果', 'zh-TW': '無結果' },
    'Page not found': { 'zh-CN': '页面未找到', 'zh-TW': '找不到頁面' },
    'Language': { 'zh-CN': '语言', 'zh-TW': '語言' },
    'Currency': { 'zh-CN': '货币', 'zh-TW': '貨幣' },
    'Time zone': { 'zh-CN': '时区', 'zh-TW': '時區' },
    'Back to top': { 'zh-CN': '回到顶部', 'zh-TW': '回到頂部' },
    'Accept all': { 'zh-CN': '全部接受', 'zh-TW': '全部接受' },
    'Reject all': { 'zh-CN': '全部拒绝', 'zh-TW': '全部拒絕' },
    'Manage preferences': { 'zh-CN': '管理偏好', 'zh-TW': '管理偏好' },
    'Cookie settings': { 'zh-CN': 'Cookie 设置', 'zh-TW': 'Cookie 設定' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Go to profile': { 'zh-CN': '前往个人资料', 'zh-TW': '前往個人檔案' },
    'Personal Information': { 'zh-CN': '个人信息', 'zh-TW': '個人資訊' },
    'Update your name, email address, and account status.': { 'zh-CN': '更新你的姓名、邮箱地址和账户状态。', 'zh-TW': '更新你的姓名、電子郵件地址和帳戶狀態。' },
    'Account security': { 'zh-CN': '账户安全', 'zh-TW': '帳戶安全' },
    'Update your password and manage additional security settings.': { 'zh-CN': '更新密码并管理其他安全设置。', 'zh-TW': '更新密碼並管理其他安全設定。' },
    "Select the notifications you want—and how you'd like to receive them.": { 'zh-CN': '选择你想要的通知，以及希望接收通知的方式。', 'zh-TW': '選擇你想要的通知，以及希望接收通知的方式。' },
    'Linked apps': { 'zh-CN': '关联应用', 'zh-TW': '連結應用程式' },
    'Manage third-party apps linked to your Fiverr account.': { 'zh-CN': '管理已关联到 Fiverr 账户的第三方应用。', 'zh-TW': '管理已連結到 Fiverr 帳戶的第三方應用程式。' },
    'Client profile': { 'zh-CN': '客户资料', 'zh-TW': '客戶資料' },
    'Create your client profile on Fiverr.': { 'zh-CN': '在 Fiverr 创建你的客户资料。', 'zh-TW': '在 Fiverr 建立你的客戶資料。' },
    'Are you a freelancer? Visit your': { 'zh-CN': '你是自由职业者吗？访问你的', 'zh-TW': '你是自由工作者嗎？前往你的' },
    'freelancer profile': { 'zh-CN': '自由职业者资料', 'zh-TW': '自由工作者檔案' },
    'to view and update it.': { 'zh-CN': '查看并更新。', 'zh-TW': '查看並更新。' },
    'Public view': { 'zh-CN': '公开视图', 'zh-TW': '公開檢視' },
    "You're nearly there, add a few more details to complete your profile.": {
      'zh-CN': '快完成了，再补充一些详细信息即可完善你的资料。',
      'zh-TW': '快完成了，再補充一些詳細資訊即可完善你的檔案。',
    },
    'Your Fiverr Name': { 'zh-CN': '你的 Fiverr 名称', 'zh-TW': '你的 Fiverr 名稱' },
    'China': { 'zh-CN': '中国', 'zh-TW': '中國' },
    'Quick links': { 'zh-CN': '快速链接', 'zh-TW': '快速連結' },
    'Overview': { 'zh-CN': '概览', 'zh-TW': '概覽' },
    'Share details about yourself, your business, and what services you’re looking to order.': {
      'zh-CN': '分享你的个人情况、业务信息，以及你希望订购的服务。',
      'zh-TW': '分享你的個人情況、業務資訊，以及你希望訂購的服務。',
    },
    'Add': { 'zh-CN': '添加', 'zh-TW': '新增' },
    'Communication preferences': { 'zh-CN': '沟通偏好', 'zh-TW': '溝通偏好' },
    'Speaks': { 'zh-CN': '使用语言', 'zh-TW': '使用語言' },
    'Preferred hours': { 'zh-CN': '首选时段', 'zh-TW': '偏好時段' },
    'Chinese (Basic)': { 'zh-CN': '中文（基础）', 'zh-TW': '中文（基礎）' },
    'Chinese': { 'zh-CN': '中文', 'zh-TW': '中文' },
    '(Basic)': { 'zh-CN': '（基础）', 'zh-TW': '（基礎）' },
    'Add preferred hours': { 'zh-CN': '添加首选时段', 'zh-TW': '新增偏好時段' },
    'Reviews from freelancers': { 'zh-CN': '来自自由职业者的评价', 'zh-TW': '來自自由工作者的評價' },
    "Here you'll see when freelancers you've worked with write a review about you.": {
      'zh-CN': '与你合作过的自由职业者为你撰写评价后，会显示在这里。',
      'zh-TW': '與你合作過的自由工作者為你撰寫評價後，會顯示在這裡。',
    },
    'Use the search box to find the digital services you need.': {
      'zh-CN': '使用搜索框查找你需要的数字服务。',
      'zh-TW': '使用搜尋框尋找你需要的數位服務。',
    },
    'My Orders': { 'zh-CN': '我的订单', 'zh-TW': '我的訂單' },
    'All orders': { 'zh-CN': '全部订单', 'zh-TW': '全部訂單' },
    'Active orders': { 'zh-CN': '进行中的订单', 'zh-TW': '進行中的訂單' },
    'Completed orders': { 'zh-CN': '已完成订单', 'zh-TW': '已完成訂單' },
    'Cancelled orders': { 'zh-CN': '已取消订单', 'zh-TW': '已取消訂單' },
    'Late orders': { 'zh-CN': '逾期订单', 'zh-TW': '逾期訂單' },
    'Order Details': { 'zh-CN': '订单详情', 'zh-TW': '訂單詳情' },
    'Order number': { 'zh-CN': '订单号', 'zh-TW': '訂單編號' },
    'Order date': { 'zh-CN': '下单日期', 'zh-TW': '下單日期' },
    'Order total': { 'zh-CN': '订单总额', 'zh-TW': '訂單總額' },
    'Order status': { 'zh-CN': '订单状态', 'zh-TW': '訂單狀態' },
    'Order summary': { 'zh-CN': '订单摘要', 'zh-TW': '訂單摘要' },
    'Order requirements': { 'zh-CN': '订单需求', 'zh-TW': '訂單需求' },
    'Provide requirements': { 'zh-CN': '填写需求', 'zh-TW': '填寫需求' },
    'Submit requirements': { 'zh-CN': '提交需求', 'zh-TW': '提交需求' },
    'Due date': { 'zh-CN': '到期日', 'zh-TW': '到期日' },
    'Due on': { 'zh-CN': '到期时间', 'zh-TW': '到期時間' },
    'Estimated delivery': { 'zh-CN': '预计交付', 'zh-TW': '預計交付' },
    'Delivery date': { 'zh-CN': '交付日期', 'zh-TW': '交付日期' },
    'Deliver now': { 'zh-CN': '立即交付', 'zh-TW': '立即交付' },
    'Request revision': { 'zh-CN': '申请修改', 'zh-TW': '申請修改' },
    'Approve & pay': { 'zh-CN': '批准并付款', 'zh-TW': '核准並付款' },
    'Contact seller': { 'zh-CN': '联系卖家', 'zh-TW': '聯絡賣家' },
    'Message seller': { 'zh-CN': '给卖家发消息', 'zh-TW': '傳訊息給賣家' },
    'Cancel order': { 'zh-CN': '取消订单', 'zh-TW': '取消訂單' },
    'View order': { 'zh-CN': '查看订单', 'zh-TW': '查看訂單' },
    'Order again': { 'zh-CN': '再次下单', 'zh-TW': '再次下單' },
    'Download files': { 'zh-CN': '下载文件', 'zh-TW': '下載檔案' },
    'In progress': { 'zh-CN': '进行中', 'zh-TW': '進行中' },
    'Delivered': { 'zh-CN': '已交付', 'zh-TW': '已交付' },
    'Completed': { 'zh-CN': '已完成', 'zh-TW': '已完成' },
    'Cancelled': { 'zh-CN': '已取消', 'zh-TW': '已取消' },
    'Pending': { 'zh-CN': '待处理', 'zh-TW': '待處理' },
    'Active': { 'zh-CN': '进行中', 'zh-TW': '進行中' },
    'Filter by': { 'zh-CN': '筛选条件', 'zh-TW': '篩選條件' },
    'Search orders': { 'zh-CN': '搜索订单', 'zh-TW': '搜尋訂單' },
    'No orders yet': { 'zh-CN': '还没有订单', 'zh-TW': '還沒有訂單' },
    'Start exploring': { 'zh-CN': '开始探索', 'zh-TW': '開始探索' },
    'Payment summary': { 'zh-CN': '付款摘要', 'zh-TW': '付款摘要' },
    'Subtotal': { 'zh-CN': '小计', 'zh-TW': '小計' },
    'Service fee': { 'zh-CN': '服务费', 'zh-TW': '服務費' },
    'Processing fee': { 'zh-CN': '处理费', 'zh-TW': '處理費' },
    'Paid': { 'zh-CN': '已付款', 'zh-TW': '已付款' },
    'Refund': { 'zh-CN': '退款', 'zh-TW': '退款' },
    'Request refund': { 'zh-CN': '申请退款', 'zh-TW': '申請退款' },
    'Report a problem': { 'zh-CN': '报告问题', 'zh-TW': '回報問題' },
    'Get help': { 'zh-CN': '获取帮助', 'zh-TW': '取得協助' },
    'Inbox': { 'zh-CN': '收件箱', 'zh-TW': '收件匣' },
    'All messages': { 'zh-CN': '全部消息', 'zh-TW': '全部訊息' },
    'Unread': { 'zh-CN': '未读', 'zh-TW': '未讀' },
    'Archived': { 'zh-CN': '已归档', 'zh-TW': '已封存' },
    'Spam': { 'zh-CN': '垃圾信息', 'zh-TW': '垃圾訊息' },
    'Select a conversation': { 'zh-CN': '选择一个对话', 'zh-TW': '選擇一個對話' },
    'Type a message': { 'zh-CN': '输入消息', 'zh-TW': '輸入訊息' },
    'Type a message...': { 'zh-CN': '输入消息...', 'zh-TW': '輸入訊息...' },
    'Send message': { 'zh-CN': '发送消息', 'zh-TW': '傳送訊息' },
    'Attach file': { 'zh-CN': '附加文件', 'zh-TW': '附加檔案' },
    'Add attachment': { 'zh-CN': '添加附件', 'zh-TW': '新增附件' },
    'Mark as unread': { 'zh-CN': '标记为未读', 'zh-TW': '標記為未讀' },
    'Mark as read': { 'zh-CN': '标记为已读', 'zh-TW': '標記為已讀' },
    'Archive conversation': { 'zh-CN': '归档对话', 'zh-TW': '封存對話' },
    'Unarchive': { 'zh-CN': '取消归档', 'zh-TW': '取消封存' },
    'Report spam': { 'zh-CN': '举报垃圾信息', 'zh-TW': '檢舉垃圾訊息' },
    'Block user': { 'zh-CN': '屏蔽用户', 'zh-TW': '封鎖使用者' },
    'Report user': { 'zh-CN': '举报用户', 'zh-TW': '檢舉使用者' },
    'Custom offer': { 'zh-CN': '定制报价', 'zh-TW': '自訂報價' },
    'Send offer': { 'zh-CN': '发送报价', 'zh-TW': '傳送報價' },
    'Create custom offer': { 'zh-CN': '创建定制报价', 'zh-TW': '建立自訂報價' },
    'No messages yet': { 'zh-CN': '还没有消息', 'zh-TW': '還沒有訊息' },
    'Start the conversation': { 'zh-CN': '开始对话', 'zh-TW': '開始對話' },
    'Search messages': { 'zh-CN': '搜索消息', 'zh-TW': '搜尋訊息' },
    'New message': { 'zh-CN': '新消息', 'zh-TW': '新訊息' },
    'Write a message...': { 'zh-CN': '写消息...', 'zh-TW': '寫訊息...' },
    'Mark all as read': { 'zh-CN': '全部标为已读', 'zh-TW': '全部標為已讀' },
    'No notifications': { 'zh-CN': '没有通知', 'zh-TW': '沒有通知' },
    'Account settings': { 'zh-CN': '账户设置', 'zh-TW': '帳戶設定' },
    'Profile settings': { 'zh-CN': '资料设置', 'zh-TW': '檔案設定' },
    'Password & security': { 'zh-CN': '密码与安全', 'zh-TW': '密碼與安全' },
    'Payment methods': { 'zh-CN': '付款方式', 'zh-TW': '付款方式' },
    'Billing': { 'zh-CN': '账单', 'zh-TW': '帳單' },
    'Billing information': { 'zh-CN': '账单信息', 'zh-TW': '帳單資訊' },
    'Email notifications': { 'zh-CN': '邮件通知', 'zh-TW': '電子郵件通知' },
    'Push notifications': { 'zh-CN': '推送通知', 'zh-TW': '推播通知' },
    'Notification settings': { 'zh-CN': '通知设置', 'zh-TW': '通知設定' },
    'Language & region': { 'zh-CN': '语言与地区', 'zh-TW': '語言與地區' },
    'Delete account': { 'zh-CN': '删除账户', 'zh-TW': '刪除帳戶' },
    'Close account': { 'zh-CN': '关闭账户', 'zh-TW': '關閉帳戶' },
    'Two-factor authentication': { 'zh-CN': '双重验证', 'zh-TW': '雙重驗證' },
    'Enable 2FA': { 'zh-CN': '启用双重验证', 'zh-TW': '啟用雙重驗證' },
    'Disable 2FA': { 'zh-CN': '停用双重验证', 'zh-TW': '停用雙重驗證' },
    'Change password': { 'zh-CN': '修改密码', 'zh-TW': '修改密碼' },
    'Current password': { 'zh-CN': '当前密码', 'zh-TW': '目前密碼' },
    'New password': { 'zh-CN': '新密码', 'zh-TW': '新密碼' },
    'Confirm password': { 'zh-CN': '确认密码', 'zh-TW': '確認密碼' },
    'Favorites': { 'zh-CN': '收藏', 'zh-TW': '收藏' },
    'Saved': { 'zh-CN': '已保存', 'zh-TW': '已儲存' },
    'Saved Gigs': { 'zh-CN': '收藏的服务', 'zh-TW': '收藏的服務' },
    'My lists': { 'zh-CN': '我的列表', 'zh-TW': '我的清單' },
    'Create new list': { 'zh-CN': '创建新列表', 'zh-TW': '建立新清單' },
    'List name': { 'zh-CN': '列表名称', 'zh-TW': '清單名稱' },
    'Add to list': { 'zh-CN': '添加到列表', 'zh-TW': '加入清單' },
    'Remove from list': { 'zh-CN': '从列表移除', 'zh-TW': '從清單移除' },
    'Post a request': { 'zh-CN': '发布需求', 'zh-TW': '發布需求' },
    'Describe your project': { 'zh-CN': '描述你的项目', 'zh-TW': '描述你的專案' },
    'Project title': { 'zh-CN': '项目标题', 'zh-TW': '專案標題' },
    'Project description': { 'zh-CN': '项目描述', 'zh-TW': '專案描述' },
    'Publish request': { 'zh-CN': '发布需求', 'zh-TW': '發布需求' },
    'Get offers': { 'zh-CN': '获取报价', 'zh-TW': '取得報價' },
    'Receive offers': { 'zh-CN': '接收报价', 'zh-TW': '接收報價' },
    'Compare offers': { 'zh-CN': '比较报价', 'zh-TW': '比較報價' },
    'Hire now': { 'zh-CN': '立即雇佣', 'zh-TW': '立即雇用' },
    'My requests': { 'zh-CN': '我的需求', 'zh-TW': '我的需求' },
    'Manage requests': { 'zh-CN': '管理需求', 'zh-TW': '管理需求' },
    'Requests': { 'zh-CN': '需求', 'zh-TW': '需求' },
    'Offers': { 'zh-CN': '报价', 'zh-TW': '報價' },
    'My offers': { 'zh-CN': '我的报价', 'zh-TW': '我的報價' },
    'Pending offers': { 'zh-CN': '待处理报价', 'zh-TW': '待處理報價' },
    'Order activity': { 'zh-CN': '订单动态', 'zh-TW': '訂單動態' },
    'Order timeline': { 'zh-CN': '订单时间线', 'zh-TW': '訂單時間軸' },
    'Delivery files': { 'zh-CN': '交付文件', 'zh-TW': '交付檔案' },
    'View delivery': { 'zh-CN': '查看交付', 'zh-TW': '查看交付' },
    'Approve delivery': { 'zh-CN': '批准交付', 'zh-TW': '核准交付' },
    'Request changes': { 'zh-CN': '请求修改', 'zh-TW': '要求修改' },
    'Rate seller': { 'zh-CN': '评价卖家', 'zh-TW': '評價賣家' },
    'Leave a review': { 'zh-CN': '留下评价', 'zh-TW': '留下評價' },
    'Write a review': { 'zh-CN': '撰写评价', 'zh-TW': '撰寫評價' },
    'How was your experience?': { 'zh-CN': '你的体验如何？', 'zh-TW': '你的體驗如何？' },
    'Submit review': { 'zh-CN': '提交评价', 'zh-TW': '提交評價' },
    'Review submitted': { 'zh-CN': '评价已提交', 'zh-TW': '評價已提交' },
    'Add a tip': { 'zh-CN': '添加小费', 'zh-TW': '新增小費' },
    'View receipt': { 'zh-CN': '查看收据', 'zh-TW': '查看收據' },
    'Download invoice': { 'zh-CN': '下载发票', 'zh-TW': '下載發票' },
    'Invoice': { 'zh-CN': '发票', 'zh-TW': '發票' },
    'Payment receipt': { 'zh-CN': '付款收据', 'zh-TW': '付款收據' },
    'Transaction': { 'zh-CN': '交易', 'zh-TW': '交易' },
    'Billing history': { 'zh-CN': '账单历史', 'zh-TW': '帳單紀錄' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'No Notifications...yet': { 'zh-CN': '暂无通知……', 'zh-TW': '暫無通知……' },
    "The more you do out there, the more you'll see in here.": { 'zh-CN': '你在 Fiverr 上做得越多，这里显示的内容就越多。', 'zh-TW': '你在 Fiverr 上做得越多，這裡顯示的內容就越多。' },
    'No messages...yet': { 'zh-CN': '还没有消息……', 'zh-TW': '還沒有訊息……' },
    'It all starts with hello.': { 'zh-CN': '一切从一句“你好”开始。', 'zh-TW': '一切從一句「你好」開始。' },
    'It all starts with': { 'zh-CN': '一切从', 'zh-TW': '一切從' },
    'hello.': { 'zh-CN': '“你好”开始。', 'zh-TW': '「你好」開始。' },
    'hello': { 'zh-CN': '“你好”', 'zh-TW': '「你好」' },
    'See All Inbox': { 'zh-CN': '查看全部收件箱', 'zh-TW': '查看全部收件匣' },
    "Select the notifications you want and how you'd like to receive them. When necessary, we'll send essential account and order notifications.": { 'zh-CN': '选择你想要的通知以及接收方式。必要时，我们会发送重要的账户和订单通知。', 'zh-TW': '選擇你想要的通知以及接收方式。必要時，我們會傳送重要的帳戶和訂單通知。' },
    'Inbox messages': { 'zh-CN': '收件箱消息', 'zh-TW': '收件匣訊息' },
    'Order messages': { 'zh-CN': '订单消息', 'zh-TW': '訂單訊息' },
    'Order updates': { 'zh-CN': '订单更新', 'zh-TW': '訂單更新' },
    'Rating reminders': { 'zh-CN': '评分提醒', 'zh-TW': '評分提醒' },
    'Buyer briefs': { 'zh-CN': '买家需求简报', 'zh-TW': '買家需求簡報' },
    'Real-time notifications': { 'zh-CN': '实时通知', 'zh-TW': '即時通知' },
    'Receive on-screen updates, announcements, and more while online.': { 'zh-CN': '在线时接收屏幕更新、公告等内容。', 'zh-TW': '線上時接收螢幕更新、公告等內容。' },
    'Try me': { 'zh-CN': '试试看', 'zh-TW': '試試看' },
    'Sound effects': { 'zh-CN': '音效', 'zh-TW': '音效' },
    'Customer Support': { 'zh-CN': '客户支持', 'zh-TW': '客戶支援' },
    'Browse articles and guides to find answers to common questions on Fiverr.': { 'zh-CN': '浏览文章和指南，查找 Fiverr 常见问题的答案。', 'zh-TW': '瀏覽文章和指南，尋找 Fiverr 常見問題的答案。' },
    "Learn about Fiverr's policies, safety, and community standards.": { 'zh-CN': '了解 Fiverr 的政策、安全和社区准则。', 'zh-TW': '了解 Fiverr 的政策、安全和社群準則。' },
    'Contact Support for help with your account, orders, or payments.': { 'zh-CN': '联系支持团队，获取账户、订单或付款方面的帮助。', 'zh-TW': '聯絡支援團隊，取得帳戶、訂單或付款方面的協助。' },
    'Support tickets': { 'zh-CN': '支持工单', 'zh-TW': '支援工單' },
    'Track and manage your requests with Customer Support.': { 'zh-CN': '跟踪并管理与客户支持团队的请求。', 'zh-TW': '追蹤並管理與客戶支援團隊的請求。' },
    'Fiverr Customer Support': { 'zh-CN': 'Fiverr 客户支持', 'zh-TW': 'Fiverr 客戶支援' },
    'Chat content may be shared with trusted third-party providers to assist you. Please avoid sharing sensitive information in messages, images, or files.': {
      'zh-CN': '聊天内容可能会与协助提供服务的可信第三方共享。请勿在消息、图片或文件中分享敏感信息。',
      'zh-TW': '聊天內容可能會與協助提供服務的可信第三方分享。請勿在訊息、圖片或檔案中分享敏感資訊。',
    },
    'Thinking...': { 'zh-CN': '思考中...', 'zh-TW': '思考中...' },
    'Ask a question...': { 'zh-CN': '输入问题...', 'zh-TW': '輸入問題...' },
    'Powered by Forethought': { 'zh-CN': '由 Forethought 提供支持', 'zh-TW': '由 Forethought 提供支援' },
    'Edit your profile overview': { 'zh-CN': '编辑你的资料概览', 'zh-TW': '編輯你的資料概覽' },
    'Knowing more about your goals helps us tailor your experience to ensure you achieve them.': { 'zh-CN': '了解你的目标有助于我们为你量身定制体验，帮助你实现目标。', 'zh-TW': '了解你的目標有助於我們為你量身打造體驗，幫助你實現目標。' },
    'What do you plan to do at Fiverr?': { 'zh-CN': '你打算在 Fiverr 做什么？', 'zh-TW': '你打算在 Fiverr 做什麼？' },
    'I am a client': { 'zh-CN': '我是客户', 'zh-TW': '我是客戶' },
    'I want to order freelance services.': { 'zh-CN': '我想订购自由职业服务。', 'zh-TW': '我想訂購自由工作服務。' },
    'I am a freelancer': { 'zh-CN': '我是自由职业者', 'zh-TW': '我是自由工作者' },
    "I'm looking to offer my services.": { 'zh-CN': '我想提供我的服务。', 'zh-TW': '我想提供我的服務。' },
    'Edit your communication preferences': { 'zh-CN': '编辑你的沟通偏好', 'zh-TW': '編輯你的溝通偏好' },
    'Share your collaboration preferences and availability to streamline your communication with freelancers.': { 'zh-CN': '分享你的协作偏好和空闲时间，简化与自由职业者的沟通。', 'zh-TW': '分享你的協作偏好和空閒時間，簡化與自由工作者的溝通。' },
    'Working days': { 'zh-CN': '工作日', 'zh-TW': '工作日' },
    'Start day': { 'zh-CN': '开始日期', 'zh-TW': '開始日期' },
    'End day': { 'zh-CN': '结束日期', 'zh-TW': '結束日期' },
    'Working hours': { 'zh-CN': '工作时间', 'zh-TW': '工作時間' },
    'Start time': { 'zh-CN': '开始时间', 'zh-TW': '開始時間' },
    'End time': { 'zh-CN': '结束时间', 'zh-TW': '結束時間' },
    'Native/Bilingual': { 'zh-CN': '母语/双语', 'zh-TW': '母語/雙語' },
    'Fluent': { 'zh-CN': '流利', 'zh-TW': '流利' },
    'Add language': { 'zh-CN': '添加语言', 'zh-TW': '新增語言' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Talent headhunting, reimagined.': { 'zh-CN': '重新定义人才猎寻。', 'zh-TW': '重新定義人才獵尋。' },
    "Describe the role or job you're looking for, and let Mira find the right talent.": { 'zh-CN': '描述你正在寻找的职位或工作，让 Mira 为你找到合适的人才。', 'zh-TW': '描述你正在尋找的職位或工作，讓 Mira 為你找到合適的人才。' },
    'Meet Mira, your AI headhunter': { 'zh-CN': '认识 Mira，你的 AI 猎头', 'zh-TW': '認識 Mira，你的 AI 獵頭' },
    'How does Mira work?': { 'zh-CN': 'Mira 如何运作？', 'zh-TW': 'Mira 如何運作？' },
    'How long does it take to get my talent shortlist?': { 'zh-CN': '多久能拿到人才候选名单？', 'zh-TW': '多久能拿到人才候選名單？' },
    'What details can I tell Mira?': { 'zh-CN': '我可以告诉 Mira 哪些细节？', 'zh-TW': '我可以告訴 Mira 哪些細節？' },
    'Does Mira remember my business and preferences?': { 'zh-CN': 'Mira 会记住我的业务和偏好吗？', 'zh-TW': 'Mira 會記住我的業務和偏好嗎？' },
    'What happens after Mira creates my shortlist?': { 'zh-CN': 'Mira 生成候选名单后会发生什么？', 'zh-TW': 'Mira 生成候選名單後會發生什麼？' },
    'Does Mira cost extra?': { 'zh-CN': '使用 Mira 需要额外付费吗？', 'zh-TW': '使用 Mira 需要額外付費嗎？' },
    'Where can I get support?': { 'zh-CN': '在哪里可以获得支持？', 'zh-TW': '在哪裡可以獲得支援？' },
    'Finding talent with Mira': { 'zh-CN': '使用 Mira 寻找人才', 'zh-TW': '使用 Mira 尋找人才' },
    'review and edit your profile': { 'zh-CN': '查看并编辑你的资料', 'zh-TW': '查看並編輯你的資料' },
    'Search Fiverr instead': { 'zh-CN': '改为搜索 Fiverr', 'zh-TW': '改為搜尋 Fiverr' },
    'Fiverr Help Center': { 'zh-CN': 'Fiverr 帮助中心', 'zh-TW': 'Fiverr 幫助中心' },
    'Submit a request': { 'zh-CN': '提交请求', 'zh-TW': '提交請求' },
    "Mira is Fiverr's AI headhunter, built to make finding the right talent simple: all it takes is a few words about your project. Mira turns your answers into a job description, finds talent with a track record of work like yours, contacts each one to confirm interest, availability, and pricing, and brings you a shortlist with a clear explanation of why each person fits.": {
      'zh-CN': 'Mira 是 Fiverr 的 AI 猎头，目标是把「找到合适人才」变简单：你只需用几句话描述项目。Mira 会把你的回答整理成职位描述，找出有同类项目实绩的人才，逐一联系确认意向、档期与报价，最后给出一份候选名单，并说明每个人为什么合适。',
      'zh-TW': 'Mira 是 Fiverr 的 AI 獵頭，目標是把「找到合適人才」變簡單：你只需用幾句話描述專案。Mira 會把你的回答整理成職位描述，找出有同類專案實績的人才，逐一聯繫確認意願、檔期與報價，最後給出一份候選名單，並說明每個人為什麼合適。',
    },
    'You choose: within 2, 4, or 12 hours. A longer window gives Mira more time to search and may lead to stronger talent. You can follow the sourcing progress live, and you’ll get an email when your shortlist is ready.': {
      'zh-CN': '由你决定：2 小时、4 小时或 12 小时内。时间拉得越长，Mira 的搜索越充分，也可能找到更合适的人选。你可以实时查看寻访进度，名单就绪时会收到邮件。',
      'zh-TW': '由你決定：2 小時、4 小時或 12 小時內。時間拉得越長，Mira 的搜尋越充分，也可能找到更合適的人選。你可以即時查看尋訪進度，名單就緒時會收到電子郵件。',
    },
    'Want to start right away? Get an instant list of relevant talent, each with Mira’s recommendation and reasoning.': {
      'zh-CN': '想马上开始？直接获取一份即时相关人才列表，每个人都附上 Mira 的推荐理由。',
      'zh-TW': '想馬上開始？直接取得一份即時相關人才清單，每個人都附上 Mira 的推薦理由。',
    },
    'As many as you like. Mira asks about your project goals, budget, and timeline, plus your preferences for time zone, location, availability, experience, and language. But you can also get as specific as you want: a particular skill, a working style, an on-site requirement, or any small detail that matters to you. Mira factors everything you share into the sourcing process, so the more precisely you describe what you need, the more precise your shortlist will be.': {
      'zh-CN': '想讲多少都可以。Mira 会询问项目目标、预算与时间安排，以及你对时区、所在地、档期、经验与语言的偏好。你也可以尽量具体：某项技能、某种工作方式、需要到场，或任何你在意的小细节。你提供的信息都会进入寻访流程——描述得越准确，名单就越精准。',
      'zh-TW': '想講多少都可以。Mira 會詢問專案目標、預算與時間安排，以及你對時區、所在地、檔期、經驗與語言的偏好。你也可以盡量具體：某項技能、某種工作方式、需要到場，或任何你在意的小細節。你提供的資訊都會進入尋訪流程——描述得越準確，名單就越精準。',
    },
    'Yes. As you chat, Mira builds a profile of you and your business, covering your personal details (display name, company, industry, and website), professional background, brand and voice, and any additional context. Mira also keeps a short summary of each project once your shortlist is ready, so Mira learns more about your needs over time.': {
      'zh-CN': '会。在对话过程中，Mira 会为你和你的业务建立档案，包括基本信息（显示名称、公司、行业、网站）、职业背景、品牌调性，以及你补充的其他背景。名单生成后，Mira 还会为每个项目保留一份简要总结，随着使用积累越来越了解你的需求。',
      'zh-TW': '會。在對話過程中，Mira 會為你和你的業務建立檔案，包括基本資訊（顯示名稱、公司、產業、網站）、職業背景、品牌調性，以及你補充的其他背景。名單產生後，Mira 還會為每個專案保留一份簡要總結，隨著使用累積越來越了解你的需求。',
    },
    'You’ll see talent cards explaining why each one fits. Compare them side by side, then message your favorite through your Fiverr inbox. From there, the order works like any other on Fiverr: you agree on the details, place the order, and approve the delivery.': {
      'zh-CN': '你会看到人才卡片，说明每个人为什么合适。可以并排对比，再通过 Fiverr 收件箱联系中意的那位。之后流程与 Fiverr 上的其他订单一样：确认细节、下单、验收交付。',
      'zh-TW': '你會看到人才卡片，說明每個人為什麼合適。可以並排對比，再透過 Fiverr 收件匣聯繫中意的那位。之後流程與 Fiverr 上的其他訂單一樣：確認細節、下單、驗收交付。',
    },
    'Not happy with the options? Click "Search Fiverr instead" for filtered search results.': {
      'zh-CN': '对结果不满意？点击「改为搜索 Fiverr」，查看带筛选条件的搜索结果。',
      'zh-TW': '對結果不滿意？點擊「改為搜尋 Fiverr」，查看帶篩選條件的搜尋結果。',
    },
    'Mira doesn’t add a separate fee. You only pay when you hire a freelancer.': {
      'zh-CN': 'Mira 不额外收费，只有在你正式聘用自由职业者时才需要付费。',
      'zh-TW': 'Mira 不額外收費，只有在你正式聘用自由工作者時才需要付費。',
    },
    'You start by describing who you\'re looking for and what your business needs are, whether it\'s a one-time task or an ongoing role. Mira asks follow-up questions to understand the talent, goals, and requirements you have in mind, and builds a clear job description for you to review. Once you approve it, Mira reaches out to relevant talent, checks their interest, availability, and pricing, and brings you a shortlist of top talent. Learn more in {0}.': {
      'zh-CN': '你先描述自己在找什么样的人、业务上需要什么——无论是一次性任务还是长期职位。Mira 会追问一些问题，弄清你设想的人才、目标与要求，并整理出一份清晰的职位描述供你确认。你通过后，Mira 会联系合适的人才，确认他们的意向、档期与报价，最后给你一份优秀人才名单。详情见{0:使用 Mira 寻找人才}。',
      'zh-TW': '你先描述自己在找什麼樣的人、業務上需要什麼——無論是一次性任務還是長期職位。Mira 會追問一些問題，釐清你設想的人才、目標與要求，並整理出一份清楚的職位描述供你確認。你通過後，Mira 會聯繫合適的人才，確認他們的意願、檔期與報價，最後給你一份優秀人才名單。詳情見{0:使用 Mira 尋找人才}。',
    },
    'Mira shares your personal details with the talent on your shortlist, so they know who they\'re working with. You can {0} anytime, and see all your existing projects in one place.': {
      'zh-CN': 'Mira 会把你的个人信息分享给名单上的人才，让他们知道在与谁合作。你可以随时{0:查看并编辑你的资料}，并在一处查看所有已有项目。',
      'zh-TW': 'Mira 會把你的個人資訊分享給名單上的人才，讓他們知道在與誰合作。你可以隨時{0:查看並編輯你的資料}，並在一處檢視所有既有專案。',
    },
    'Start with the {0}. Still stuck? {1} and Fiverr\'s support team will help.': {
      'zh-CN': '先看{0:Fiverr 帮助中心}。还是没解决？{1:提交请求}，Fiverr 支持团队会帮你。',
      'zh-TW': '先看{0:Fiverr 幫助中心}。還是沒解決？{1:提交請求}，Fiverr 支援團隊會幫你。',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Dashboard': { 'zh-CN': '仪表盘', 'zh-TW': '儀表板' },
    'My Dashboard': { 'zh-CN': '我的仪表盘', 'zh-TW': '我的儀表板' },
    'Seller Dashboard': { 'zh-CN': '卖家后台', 'zh-TW': '賣家後台' },
    'My Business': { 'zh-CN': '我的业务', 'zh-TW': '我的業務' },
    'My Gigs': { 'zh-CN': '我的服务', 'zh-TW': '我的服務' },
    'Active Gigs': { 'zh-CN': '进行中的服务', 'zh-TW': '進行中的服務' },
    'Create a new Gig': { 'zh-CN': '创建新服务', 'zh-TW': '建立新服務' },
    'Create a Gig': { 'zh-CN': '创建服务', 'zh-TW': '建立服務' },
    'Create new Gig': { 'zh-CN': '创建新服务', 'zh-TW': '建立新服務' },
    'Edit Gig': { 'zh-CN': '编辑服务', 'zh-TW': '編輯服務' },
    'Pause Gig': { 'zh-CN': '暂停服务', 'zh-TW': '暫停服務' },
    'Activate Gig': { 'zh-CN': '启用服务', 'zh-TW': '啟用服務' },
    'Delete Gig': { 'zh-CN': '删除服务', 'zh-TW': '刪除服務' },
    'Gig status': { 'zh-CN': '服务状态', 'zh-TW': '服務狀態' },
    'Pending approval': { 'zh-CN': '待审核', 'zh-TW': '待審核' },
    'Draft': { 'zh-CN': '草稿', 'zh-TW': '草稿' },
    'Paused': { 'zh-CN': '已暂停', 'zh-TW': '已暫停' },
    'Denied': { 'zh-CN': '未通过', 'zh-TW': '未通過' },
    'Gig impressions': { 'zh-CN': '服务曝光', 'zh-TW': '服務曝光' },
    'Gig views': { 'zh-CN': '服务浏览', 'zh-TW': '服務瀏覽' },
    'Gig clicks': { 'zh-CN': '服务点击', 'zh-TW': '服務點擊' },
    'Conversion rate': { 'zh-CN': '转化率', 'zh-TW': '轉換率' },
    'Earnings': { 'zh-CN': '收益', 'zh-TW': '收益' },
    'My earnings': { 'zh-CN': '我的收益', 'zh-TW': '我的收益' },
    'Available funds': { 'zh-CN': '可用余额', 'zh-TW': '可用餘額' },
    'Pending clearance': { 'zh-CN': '待结算', 'zh-TW': '待結算' },
    'Withdraw funds': { 'zh-CN': '提现', 'zh-TW': '提領' },
    'Withdraw': { 'zh-CN': '提现', 'zh-TW': '提領' },
    'Withdrawal': { 'zh-CN': '提现', 'zh-TW': '提領' },
    'Payout method': { 'zh-CN': '收款方式', 'zh-TW': '收款方式' },
    'Transaction history': { 'zh-CN': '交易记录', 'zh-TW': '交易紀錄' },
    'Analytics': { 'zh-CN': '数据分析', 'zh-TW': '資料分析' },
    'Performance': { 'zh-CN': '表现', 'zh-TW': '表現' },
    'Response rate': { 'zh-CN': '响应率', 'zh-TW': '回應率' },
    'Order completion': { 'zh-CN': '订单完成率', 'zh-TW': '訂單完成率' },
    'On-time delivery': { 'zh-CN': '准时交付率', 'zh-TW': '準時交付率' },
    'Customer satisfaction': { 'zh-CN': '客户满意度', 'zh-TW': '客戶滿意度' },
    'Buyer requests': { 'zh-CN': '买家需求', 'zh-TW': '買家需求' },
    'Briefs': { 'zh-CN': '需求简报', 'zh-TW': '需求簡報' },
    'Sent offers': { 'zh-CN': '已发送报价', 'zh-TW': '已傳送報價' },
    'Create offer': { 'zh-CN': '创建报价', 'zh-TW': '建立報價' },
    'Progress to next level': { 'zh-CN': '距离下一等级', 'zh-TW': '距離下一等級' },
    'Requirements': { 'zh-CN': '需求', 'zh-TW': '需求' },
    'Orders in queue': { 'zh-CN': '排队中的订单', 'zh-TW': '排隊中的訂單' },
    'Revenue': { 'zh-CN': '收入', 'zh-TW': '收入' },
    'Impressions': { 'zh-CN': '曝光', 'zh-TW': '曝光' },
    'Clicks': { 'zh-CN': '点击', 'zh-TW': '點擊' },
    'Views': { 'zh-CN': '浏览', 'zh-TW': '瀏覽' },
    'Unique views': { 'zh-CN': '独立浏览', 'zh-TW': '獨立瀏覽' },
    'Average selling price': { 'zh-CN': '平均售价', 'zh-TW': '平均售價' },
    'Total sales': { 'zh-CN': '总销售额', 'zh-TW': '總銷售額' },
    'This month': { 'zh-CN': '本月', 'zh-TW': '本月' },
    'Last month': { 'zh-CN': '上个月', 'zh-TW': '上個月' },
    'Last 7 days': { 'zh-CN': '最近 7 天', 'zh-TW': '最近 7 天' },
    'Last 30 days': { 'zh-CN': '最近 30 天', 'zh-TW': '最近 30 天' },
    'Last 90 days': { 'zh-CN': '最近 90 天', 'zh-TW': '最近 90 天' },
    'Export': { 'zh-CN': '导出', 'zh-TW': '匯出' },
    'Download report': { 'zh-CN': '下载报告', 'zh-TW': '下載報告' },
    'Gig title': { 'zh-CN': '服务标题', 'zh-TW': '服務標題' },
    'Gig description': { 'zh-CN': '服务描述', 'zh-TW': '服務描述' },
    'Gig category': { 'zh-CN': '服务分类', 'zh-TW': '服務分類' },
    'Search tags': { 'zh-CN': '搜索标签', 'zh-TW': '搜尋標籤' },
    'Pricing': { 'zh-CN': '定价', 'zh-TW': '定價' },
    'Description': { 'zh-CN': '描述', 'zh-TW': '描述' },
    'Gallery': { 'zh-CN': '作品展示', 'zh-TW': '作品展示' },
    'Publish': { 'zh-CN': '发布', 'zh-TW': '發布' },
    'Save & continue': { 'zh-CN': '保存并继续', 'zh-TW': '儲存並繼續' },
    'Preview': { 'zh-CN': '预览', 'zh-TW': '預覽' },
    'Buyer': { 'zh-CN': '买家', 'zh-TW': '買家' },
    'Manage Gigs': { 'zh-CN': '管理服务', 'zh-TW': '管理服務' },
    'View Gig': { 'zh-CN': '查看服务', 'zh-TW': '查看服務' },
    'Share Gig': { 'zh-CN': '分享服务', 'zh-TW': '分享服務' },
    'Promote Gig': { 'zh-CN': '推广服务', 'zh-TW': '推廣服務' },
    'Gig packages': { 'zh-CN': '服务套餐', 'zh-TW': '服務套餐' },
    'Package name': { 'zh-CN': '套餐名称', 'zh-TW': '套餐名稱' },
    'Package description': { 'zh-CN': '套餐描述', 'zh-TW': '套餐描述' },
    'Publish Gig': { 'zh-CN': '发布服务', 'zh-TW': '發布服務' },
    'Save draft': { 'zh-CN': '保存草稿', 'zh-TW': '儲存草稿' },
    'Under review': { 'zh-CN': '审核中', 'zh-TW': '審核中' },
    'Requires modification': { 'zh-CN': '需要修改', 'zh-TW': '需要修改' },
    'Pending Gigs': { 'zh-CN': '待审核服务', 'zh-TW': '待審核服務' },
    'Paused Gigs': { 'zh-CN': '已暂停服务', 'zh-TW': '已暫停服務' },
    'Earnings summary': { 'zh-CN': '收益摘要', 'zh-TW': '收益摘要' },
    'Net earnings': { 'zh-CN': '净收益', 'zh-TW': '淨收益' },
    'Withdrawal fee': { 'zh-CN': '提现手续费', 'zh-TW': '提領手續費' },
    'Minimum withdrawal': { 'zh-CN': '最低提现额', 'zh-TW': '最低提領額' },
    'Payout schedule': { 'zh-CN': '结算周期', 'zh-TW': '結算週期' },
    'Next payout': { 'zh-CN': '下次结算', 'zh-TW': '下次結算' },
    'Order cancellations': { 'zh-CN': '订单取消数', 'zh-TW': '訂單取消數' },
    'Late deliveries': { 'zh-CN': '逾期交付', 'zh-TW': '逾期交付' },
    'Repeat buyers': { 'zh-CN': '回头客', 'zh-TW': '回頭客' },
    'Upgrade to Seller Plus': { 'zh-CN': '升级到 Seller Plus', 'zh-TW': '升級到 Seller Plus' },
    'Available': { 'zh-CN': '可接单', 'zh-TW': '可接單' },
    "You're not visible yet. Finish your tasks to show up for clients.": {
      'zh-CN': '你目前还不会显示给客户。完成任务后，客户就能看到你。',
      'zh-TW': '你目前還不會顯示給客戶。完成任務後，客戶就能看到你。',
    },
    'Profile strength': { 'zh-CN': '资料完整度', 'zh-TW': '資料完整度' },
    'Build a stronger profile to stand out to potential clients.': {
      'zh-CN': '完善资料，让你在潜在客户面前更突出。',
      'zh-TW': '完善資料，讓你在潛在客戶面前更突出。',
    },
    'Showcase portfolio': { 'zh-CN': '展示作品集', 'zh-TW': '展示作品集' },
    'Add your best work so clients can see what you deliver.': {
      'zh-CN': '添加你的优秀作品，让客户了解你能交付的成果。',
      'zh-TW': '新增你的優秀作品，讓客戶了解你能交付的成果。',
    },
    'Add portfolio': { 'zh-CN': '添加作品集', 'zh-TW': '新增作品集' },
    'Complete these steps to become visible to clients': {
      'zh-CN': '完成以下步骤，让客户能看到你',
      'zh-TW': '完成以下步驟，讓客戶能看到你',
    },
    'Start strong with these tasks. Unlock new tips as you progress on Fiverr.': {
      'zh-CN': '从这些任务开始，迈出坚实的第一步。随着你在 Fiverr 上不断进展，还会解锁新的提示。',
      'zh-TW': '從這些任務開始，邁出堅實的第一步。隨著你在 Fiverr 上不斷進展，還會解鎖新的提示。',
    },
    'Complete the Trust & Safety training (Optional)': {
      'zh-CN': '完成信任与安全培训（可选）',
      'zh-TW': '完成信任與安全培訓（選填）',
    },
    'Learn how to stay safe, spot spam, and protect your business on Fiverr.': {
      'zh-CN': '了解如何在 Fiverr 上保持安全、识别垃圾信息并保护你的业务。',
      'zh-TW': '了解如何在 Fiverr 上保持安全、辨識垃圾訊息並保護你的業務。',
    },
    'Complete training': { 'zh-CN': '完成培训', 'zh-TW': '完成培訓' },
    'Create your first service': { 'zh-CN': '创建你的第一个服务', 'zh-TW': '建立你的第一個服務' },
    'Offer your expertise to clients all over the world.': {
      'zh-CN': '向全球客户提供你的专业服务。',
      'zh-TW': '向全球客戶提供你的專業服務。',
    },
    'ID verification': { 'zh-CN': '身份验证', 'zh-TW': '身分驗證' },
    'Verify your ID to help maintain a trustworthy marketplace.': {
      'zh-CN': '验证你的身份，共同维护值得信赖的交易环境。',
      'zh-TW': '驗證你的身分，共同維護值得信賴的交易環境。',
    },
    'Submit your Form W-9': { 'zh-CN': '提交 W-9 表格', 'zh-TW': '提交 W-9 表格' },
    'Required for U.S. freelancers to offer services on Fiverr.': {
      'zh-CN': '美国自由职业者在 Fiverr 提供服务时必须提交。',
      'zh-TW': '美國自由工作者在 Fiverr 提供服務時必須提交。',
    },
    'Publish your service': { 'zh-CN': '发布你的服务', 'zh-TW': '發布你的服務' },
    'Start offering your services and advancing your business.': {
      'zh-CN': '开始提供服务，推动你的业务发展。',
      'zh-TW': '開始提供服務，推動你的業務發展。',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Manage Orders': { 'zh-CN': '管理订单', 'zh-TW': '管理訂單' },
    'Priority': { 'zh-CN': '优先', 'zh-TW': '優先' },
    'Incomplete': { 'zh-CN': '未完成', 'zh-TW': '未完成' },
    'Late': { 'zh-CN': '已逾期', 'zh-TW': '已逾期' },
    'Starred': { 'zh-CN': '已加星标', 'zh-TW': '已加星號' },
    "You don't have any orders in this status right now": {
      'zh-CN': '此状态下目前没有订单',
      'zh-TW': '此狀態下目前沒有訂單',
    },
    'My Contacts': { 'zh-CN': '我的联系人', 'zh-TW': '我的聯絡人' },
    'MY BUYERS': { 'zh-CN': '我的买家', 'zh-TW': '我的買家' },
    'MY SELLERS': { 'zh-CN': '我的卖家', 'zh-TW': '我的賣家' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Self View': { 'zh-CN': '本人视角', 'zh-TW': '本人視角' },
    'Gigs': { 'zh-CN': '服务', 'zh-TW': '服務' },
    'Start portfolio': { 'zh-CN': '开始创建作品集', 'zh-TW': '開始建立作品集' },
    'Create new project': { 'zh-CN': '创建新项目', 'zh-TW': '建立新專案' },
    'Made on Fiverr': { 'zh-CN': '用 Fiverr 制作', 'zh-TW': '以 Fiverr 製作' },
    'Intro video': { 'zh-CN': '介绍视频', 'zh-TW': '介紹影片' },
    'Record a short video to introduce yourself and your services.': {
      'zh-CN': '录制一段短视频，介绍你自己和你的服务。',
      'zh-TW': '錄製一段短影片，介紹你自己與你的服務。',
    },
    'Add intro video': { 'zh-CN': '添加介绍视频', 'zh-TW': '新增介紹影片' },
    'Experience headline': { 'zh-CN': '经验标题', 'zh-TW': '經驗標題' },
    'Help clients instantly see what you do best.': {
      'zh-CN': '让客户一眼看出你最擅长什么。',
      'zh-TW': '讓客戶一眼看出你最擅長什麼。',
    },
    'Work experience': { 'zh-CN': '工作经历', 'zh-TW': '工作經歷' },
    'Add your job history and achievements to give clients insight into your expertise.': {
      'zh-CN': '添加你的工作履历和成就，让客户了解你的专业能力。',
      'zh-TW': '新增你的工作經歷與成就，讓客戶了解你的專業能力。',
    },
    'Add work experience': { 'zh-CN': '添加工作经历', 'zh-TW': '新增工作經歷' },
    'Skills and expertise': { 'zh-CN': '技能与专长', 'zh-TW': '技能與專長' },
    'Add new': { 'zh-CN': '添加', 'zh-TW': '新增' },
    'Education': { 'zh-CN': '教育背景', 'zh-TW': '教育背景' },
    'Back up your skills by adding any educational degrees or programs.': {
      'zh-CN': '添加学历或培训项目，为你的技能提供佐证。',
      'zh-TW': '新增學歷或培訓課程，為你的技能提供佐證。',
    },
    'Add education': { 'zh-CN': '添加教育背景', 'zh-TW': '新增教育背景' },
    'Certifications': { 'zh-CN': '认证', 'zh-TW': '認證' },
    'Showcase your mastery with certifications earned in your field.': {
      'zh-CN': '展示你在所在领域获得的认证，证明你的专业水平。',
      'zh-TW': '展示你在所在領域獲得的認證，證明你的專業水平。',
    },
    'Add certifications': { 'zh-CN': '添加认证', 'zh-TW': '新增認證' },
    'Create Intro video': { 'zh-CN': '创建介绍视频', 'zh-TW': '建立介紹影片' },
    'Create an Intro video': { 'zh-CN': '创建介绍视频', 'zh-TW': '建立介紹影片' },
    'List experience': { 'zh-CN': '列出工作经历', 'zh-TW': '列出工作經歷' },
    'Include education': { 'zh-CN': '添加教育背景', 'zh-TW': '新增教育背景' },
    'List certifications': { 'zh-CN': '列出认证', 'zh-TW': '列出認證' },
    'Add experience': { 'zh-CN': '添加工作经历', 'zh-TW': '新增工作經歷' },
    'Make a strong first impression and earn client trust.': {
      'zh-CN': '打造有力的第一印象，赢得客户信任。',
      'zh-TW': '打造有力的第一印象，贏得客戶信任。',
    },
    'Show your credentials to boost client confidence.': {
      'zh-CN': '展示你的资质，增强客户信心。',
      'zh-TW': '展示你的資歷，增強客戶信心。',
    },
    'Add your professional background to show clients your expertise.': {
      'zh-CN': '添加你的专业背景，向客户展示你的专长。',
      'zh-TW': '新增你的專業背景，向客戶展示你的專長。',
    },
    'Show your degrees and training to strengthen your profile.': {
      'zh-CN': '展示你的学历和培训，让资料更完整。',
      'zh-TW': '展示你的學歷和培訓，讓資料更完整。',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Learn more about this page': { 'zh-CN': '了解此页面', 'zh-TW': '瞭解此頁面' },
    'Financial documents': { 'zh-CN': '财务文件', 'zh-TW': '財務文件' },
    'Balance available for use': {
      'zh-CN': '可用于支付的余额',
      'zh-TW': '可用於付款的餘額',
    },
    'Add payout method': { 'zh-CN': '添加收款方式', 'zh-TW': '新增收款方式' },
    'Future payments': { 'zh-CN': '未来付款', 'zh-TW': '未來付款' },
    'Payments being cleared': { 'zh-CN': '清算中的付款', 'zh-TW': '清算中的付款' },
    'Payments for active orders': {
      'zh-CN': '进行中订单的付款',
      'zh-TW': '進行中訂單的付款',
    },
    'Earnings & expenses': { 'zh-CN': '收益与支出', 'zh-TW': '收益與支出' },
    'Since joining': { 'zh-CN': '加入以来', 'zh-TW': '加入以來' },
    'Earnings to date': { 'zh-CN': '累计收益', 'zh-TW': '累計收益' },
    'Your earnings since joining.': {
      'zh-CN': '你加入以来的收益。',
      'zh-TW': '你加入以來的收益。',
    },
    'Expenses to date': { 'zh-CN': '累计支出', 'zh-TW': '累計支出' },
    'Earnings spent on purchases since joining.': {
      'zh-CN': '加入以来用于购物的收益。',
      'zh-TW': '加入以來用於購物的收益。',
    },
    'Activity': { 'zh-CN': '动态', 'zh-TW': '動態' },
    'Email activity report': {
      'zh-CN': '通过邮件发送动态报告',
      'zh-TW': '透過電子郵件寄送動態報告',
    },
    'Beginnings are so exciting!': {
      'zh-CN': '起步总是令人兴奋！',
      'zh-TW': '起步總是令人興奮！',
    },
    'You’ll find all your earnings info here once you complete your first order.': {
      'zh-CN': '完成第一笔订单后，你就能在这里看到所有收益信息。',
      'zh-TW': '完成第一筆訂單後，你就能在這裡看到所有收益資訊。',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Level overview': { 'zh-CN': '等级概览', 'zh-TW': '等級概覽' },
    'How the level system works': {
      'zh-CN': '等级系统如何运作',
      'zh-TW': '等級系統如何運作',
    },
    'Progress tracker': { 'zh-CN': '进度追踪', 'zh-TW': '進度追蹤' },
    'My performance metrics': {
      'zh-CN': '我的表现指标',
      'zh-TW': '我的表現指標',
    },
    'Keep an eye on these stats to monitor your progress in the level system.': {
      'zh-CN': '关注这些数据，了解你在等级系统中的进展。',
      'zh-TW': '關注這些數據，了解你在等級系統中的進展。',
    },
    'Success score': { 'zh-CN': '成功评分', 'zh-TW': '成功評分' },
    'Unique clients': { 'zh-CN': '独立客户', 'zh-TW': '獨立客戶' },
    'Moving up': { 'zh-CN': '升级', 'zh-TW': '升級' },
    'Moving down': { 'zh-CN': '降级', 'zh-TW': '降級' },
    'What you get as a Fiverr freelancer': {
      'zh-CN': '作为 Fiverr 自由职业者可获得的权益',
      'zh-TW': '作為 Fiverr 自由工作者可獲得的權益',
    },
    'Compare benefits': { 'zh-CN': '对比权益', 'zh-TW': '比較權益' },
    'Get more as a Vetted Pro': {
      'zh-CN': '成为认证 Pro，获得更多',
      'zh-TW': '成為認證 Pro，獲得更多',
    },
    'Check application status': {
      'zh-CN': '查看申请状态',
      'zh-TW': '查看申請狀態',
    },
    'ACCOUNT FLAGGED': { 'zh-CN': '账户被标记', 'zh-TW': '帳戶被標記' },
    'Milestones': { 'zh-CN': '里程碑', 'zh-TW': '里程碑' },
    'Join Seller Plus Standard': {
      'zh-CN': '加入 Seller Plus 标准版',
      'zh-TW': '加入 Seller Plus 標準版',
    },
    'Subscriptions': { 'zh-CN': '订阅', 'zh-TW': '訂閱' },
    'Fiverr Ads': { 'zh-CN': 'Fiverr 广告', 'zh-TW': 'Fiverr 廣告' },
    'Join Seller Plus Premium': {
      'zh-CN': '加入 Seller Plus 高级版',
      'zh-TW': '加入 Seller Plus 進階版',
    },
    'Consultations': { 'zh-CN': '咨询', 'zh-TW': '諮詢' },
    'Top clients': { 'zh-CN': '重要客户', 'zh-TW': '重要客戶' },
    'Early payout': { 'zh-CN': '提前放款', 'zh-TW': '提前撥款' },
    'Faster payments': { 'zh-CN': '更快收款', 'zh-TW': '更快收款' },
    'Priority support': { 'zh-CN': '优先支持', 'zh-TW': '優先支援' },
    'Level system FAQ': { 'zh-CN': '等级系统常见问题', 'zh-TW': '等級系統常見問題' },
    'How does the level system affect me as a freelancer?': {
      'zh-CN': '等级系统对自由职业者有什么影响？',
      'zh-TW': '等級系統對自由工作者有什麼影響？',
    },
    'How can I move up to the next level?': {
      'zh-CN': '如何晋升到下一等级？',
      'zh-TW': '如何晉升到下一等級？',
    },
    'Can I move down to a lower level?': {
      'zh-CN': '会降级吗？',
      'zh-TW': '會降級嗎？',
    },
    'How is the level system reflected in the marketplace?': {
      'zh-CN': '等级系统如何体现在市场中？',
      'zh-TW': '等級系統如何體現在市場中？',
    },
    'How often can my level change?': {
      'zh-CN': '等级多久会变化一次？',
      'zh-TW': '等級多久會變化一次？',
    },
    'How are these levels related to Pro?': {
      'zh-CN': '这些等级与 Pro 有什么关系？',
      'zh-TW': '這些等級與 Pro 有什麼關係？',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Growth & Marketing': { 'zh-CN': '增长与营销', 'zh-TW': '成長與行銷' },
    'Contacts': { 'zh-CN': '联系人', 'zh-TW': '聯絡人' },
    'Program Benefits': { 'zh-CN': '计划权益', 'zh-TW': '計畫權益' },
    'Introduce yourself and let buyers know why they should work with you.': {
      'zh-CN': '介绍你自己，让买家了解为什么该与你合作。',
      'zh-TW': '介紹你自己，讓買家瞭解為什麼該與你合作。',
    },
    'Earn trust by showcasing your skills and past projects.': {
      'zh-CN': '通过展示你的技能和过往项目赢得信任。',
      'zh-TW': '透過展示你的技能與過往專案贏得信任。',
    },
    'Access all level benefits, appear in an exclusive catalog with a Vetted Pro badge, and more.': {
      'zh-CN': '解锁全部等级权益，以认证 Pro 徽章出现在专属目录中，还有更多。',
      'zh-TW': '解鎖全部等級權益，以認證 Pro 徽章出現在專屬目錄中，還有更多。',
    },
    'Set predefined order goals, each with its own deadline, delivery, and payment.': {
      'zh-CN': '设置预设的订单目标，各自带有截止时间、交付与付款安排。',
      'zh-TW': '設定預設的訂單目標，各自帶有截止時間、交付與付款安排。',
    },
    'Jumpstart your business growth with exclusive tools and insights.': {
      'zh-CN': '用专属工具与洞察快速启动业务增长。',
      'zh-TW': '用專屬工具與洞察快速啟動業務成長。',
    },
    'Generate steady work and reliable income with recurring orders.': {
      'zh-CN': '通过循环订单获得稳定的工作与可靠收入。',
      'zh-TW': '透過循環訂單獲得穩定的工作與可靠收入。',
    },
    'Increase your visibility and gain more orders.': {
      'zh-CN': '提升曝光，获得更多订单。',
      'zh-TW': '提升曝光，獲得更多訂單。',
    },
    'Optimize your performance with this paid program': {
      'zh-CN': '通过这项付费计划优化你的表现',
      'zh-TW': '透過這項付費計畫優化你的表現',
    },
    'Optimize your performance with this paid program.': {
      'zh-CN': '通过这项付费计划优化你的表现',
      'zh-TW': '透過這項付費計畫優化你的表現',
    },
    'Help buyers reach their goals with paid video call consultations.': {
      'zh-CN': '通过付费视频通话咨询帮助买家达成目标。',
      'zh-TW': '透過付費視訊通話諮詢幫助買家達成目標。',
    },
    "Build credibility by featuring past clients and brands you've worked with.": {
      'zh-CN': '展示合作过的客户与品牌，建立可信度。',
      'zh-TW': '展示合作過的客戶與品牌，建立可信度。',
    },
    'Skip the clearing period and get paid immediately. (Fee applies)': {
      'zh-CN': '跳过清算期，立即收款。（需支付费用）',
      'zh-TW': '跳過清算期，立即收款。（需支付費用）',
    },
    'Your earnings clear in 7 days instead of 14.': {
      'zh-CN': '你的收益 7 天即可清算，而不是 14 天。',
      'zh-TW': '你的收益 7 天即可清算，而不是 14 天。',
    },
    'Get faster responses to your Help Center tickets.': {
      'zh-CN': '帮助中心工单获得更快回复。',
      'zh-TW': '幫助中心工單獲得更快回覆。',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Referrals': { 'zh-CN': '推荐奖励', 'zh-TW': '推薦獎勵' },
    'Track your referral activity, related orders, and earned benefits.': {
      'zh-CN': '追踪你的推荐活动、相关订单和已获得的权益。',
      'zh-TW': '追蹤你的推薦活動、相關訂單與已獲得的權益。',
    },
    'You’re not currently eligible for the freelancer referral program': {
      'zh-CN': '你目前不符合自由职业者推荐计划的资格',
      'zh-TW': '你目前不符合自由工作者推薦計畫的資格',
    },
    'This program is open to Level 1, Level 2, Top Rated, and Pro freelancers.': {
      'zh-CN': '该计划面向等级 1、等级 2、顶级卖家和 Pro 自由职业者。',
      'zh-TW': '該計畫面向等級 1、等級 2、頂級賣家與 Pro 自由工作者。',
    },
    'Meet the freelancer referral program': {
      'zh-CN': '了解自由职业者推荐计划',
      'zh-TW': '了解自由工作者推薦計畫',
    },
    'Referrals I’ve given': { 'zh-CN': '我发出的推荐', 'zh-TW': '我發出的推薦' },
    'Total referrals given': {
      'zh-CN': '已发出推荐总数',
      'zh-TW': '已發出推薦總數',
    },
    'Orders created': { 'zh-CN': '已创建订单', 'zh-TW': '已建立訂單' },
    'Orders completed': { 'zh-CN': '已完成订单', 'zh-TW': '已完成訂單' },
    'Fiverr Credits received': {
      'zh-CN': '已获得 Fiverr 积分',
      'zh-TW': '已獲得 Fiverr 積分',
    },
    'Referrals I’ve received': {
      'zh-CN': '我收到的推荐',
      'zh-TW': '我收到的推薦',
    },
    'Freelancers who referred me': {
      'zh-CN': '推荐我的自由职业者',
      'zh-TW': '推薦我的自由工作者',
    },
    'Total referrals received': {
      'zh-CN': '已收到推荐总数',
      'zh-TW': '已收到推薦總數',
    },
    'Orders I’ve completed': {
      'zh-CN': '我完成的订单',
      'zh-TW': '我完成的訂單',
    },
    'Referrals badge': { 'zh-CN': '推荐徽章', 'zh-TW': '推薦徽章' },
    'Badge requirements': { 'zh-CN': '徽章要求', 'zh-TW': '徽章要求' },
    'Referral history': { 'zh-CN': '推荐历史', 'zh-TW': '推薦歷史' },
    'Freelancers I’ve referred': {
      'zh-CN': '我推荐过的自由职业者',
      'zh-TW': '我推薦過的自由工作者',
    },
    'You haven’t made any referrals yet': {
      'zh-CN': '你还没有发出过推荐',
      'zh-TW': '你還沒有發出過推薦',
    },
    'Once you start referring freelancers, you’ll see their details here.': {
      'zh-CN': '开始推荐自由职业者后，你会在这里看到他们的详情。',
      'zh-TW': '開始推薦自由工作者後，你會在這裡看到他們的詳情。',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Avg. selling price': { 'zh-CN': '平均售价', 'zh-TW': '平均售價' },
    'Sales': { 'zh-CN': '销售额', 'zh-TW': '銷售額' },
    'New Orders': { 'zh-CN': '新订单', 'zh-TW': '新訂單' },
    'World Domination': { 'zh-CN': '全球覆盖', 'zh-TW': '全球覆蓋' },
    'Choose a subcategory': { 'zh-CN': '选择子分类', 'zh-TW': '選擇子分類' },
    'Your repeat business score': {
      'zh-CN': '你的复购评分',
      'zh-TW': '你的重複購買評分',
    },
    'Find out how your repeat business compares to other sellers in your subcategory.': {
      'zh-CN': '了解你的复购表现与同子分类其他卖家相比如何。',
      'zh-TW': '瞭解你的重複購買表現與同子分類其他賣家相比如何。',
    },
    'There are not enough orders to calculate your score, yet.': {
      'zh-CN': '订单数量不足，暂时无法计算评分。',
      'zh-TW': '訂單數量不足，暫時無法計算評分。',
    },
    'Factors affecting your score': {
      'zh-CN': '影响评分的因素',
      'zh-TW': '影響評分的因素',
    },
    'Repeat buyers (%)': { 'zh-CN': '回头客（%）', 'zh-TW': '回頭客（%）' },
    'Earnings from repeat buyers': {
      'zh-CN': '回头客带来的收益',
      'zh-TW': '回頭客帶來的收益',
    },
    'Earnings from repeat buyers (%)': {
      'zh-CN': '回头客收益占比（%）',
      'zh-TW': '回頭客收益佔比（%）',
    },
    'Find out more about repeat business score': {
      'zh-CN': '进一步了解复购评分',
      'zh-TW': '進一步瞭解重複購買評分',
    },
    'Get more repeat business with these tips:': {
      'zh-CN': '用这些技巧获得更多复购：',
      'zh-TW': '用這些技巧獲得更多重複購買：',
    },
    'Offer Gig subscriptions': {
      'zh-CN': '提供服务的订阅方案',
      'zh-TW': '提供服務的訂閱方案',
    },
    'See more tips': { 'zh-CN': '查看更多技巧', 'zh-TW': '查看更多技巧' },
    'Follow buyer requirements to the detail': {
      'zh-CN': '严格遵循买家要求',
      'zh-TW': '嚴格遵循買家要求',
    },
    'Keep your buyers updated': {
      'zh-CN': '让买家随时了解进展',
      'zh-TW': '讓買家隨時瞭解進展',
    },
    'Get early feedback on your work': {
      'zh-CN': '尽早获取工作反馈',
      'zh-TW': '儘早取得工作回饋',
    },
    'Tell buyers what else you have to offer': {
      'zh-CN': '告诉买家你还能提供什么',
      'zh-TW': '告訴買家你還能提供什麼',
    },
    'Discover which keywords get results': {
      'zh-CN': '发现哪些关键词有效',
      'zh-TW': '發現哪些關鍵字有效',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Repeat business': { 'zh-CN': '复购业务', 'zh-TW': '重複購買業務' },
    'Keyword research': { 'zh-CN': '关键词研究', 'zh-TW': '關鍵字研究' },
    'See which keywords buyers are searching for, how likely those searches result in orders, and the average price paid for those orders.': {
      'zh-CN': '查看买家在搜索哪些关键词、这些搜索转化为订单的可能性，以及这些订单的平均成交价。',
      'zh-TW': '查看買家在搜尋哪些關鍵字、這些搜尋轉化為訂單的可能性，以及這些訂單的平均成交價。',
    },
    'Then, use these insights to optimize your Gigs.': {
      'zh-CN': '然后，用这些洞察优化你的服务。',
      'zh-TW': '然後，用這些洞察優化你的服務。',
    },
    'See which keywords buyers are searching for, how likely those searches result in orders, and the average price paid for those orders. Then, use these insights to optimize your Gigs.': {
      'zh-CN': '查看买家在搜索哪些关键词、这些搜索转化为订单的可能性，以及这些订单的平均成交价。然后，用这些洞察优化你的服务。',
      'zh-TW': '查看買家在搜尋哪些關鍵字、這些搜尋轉化為訂單的可能性，以及這些訂單的平均成交價。然後，用這些洞察優化你的服務。',
    },
    'Tell me more': { 'zh-CN': '详细了解', 'zh-TW': '詳細瞭解' },
    'Discover new keywords': { 'zh-CN': '发现新关键词', 'zh-TW': '發現新關鍵字' },
    'Learn how this data can help you identify new keywords for your existing or new Gigs.': {
      'zh-CN': '了解这些数据如何帮你为现有服务或新服务找到关键词。',
      'zh-TW': '瞭解這些數據如何幫你為現有服務或新服務找到關鍵字。',
    },
    "Fiverr's Tips": { 'zh-CN': 'Fiverr 技巧', 'zh-TW': 'Fiverr 技巧' },
    'Metrics': { 'zh-CN': '指标', 'zh-TW': '指標' },
    'Title and description': { 'zh-CN': '标题与描述', 'zh-TW': '標題與描述' },
    'Top keywords': { 'zh-CN': '热门关键词', 'zh-TW': '熱門關鍵字' },
    'Keyword performance': { 'zh-CN': '关键词表现', 'zh-TW': '關鍵字表現' },
    'Determine which metrics are most important to you (avg. rank, search volume, avg. order price, conversion rate, etc.), filter the table accordingly, and place the strongest-performing keyword(s) in that metric category front and center in your Gig title.': {
      'zh-CN': '判断哪些指标对你最重要（平均排名、搜索量、平均订单价、转化率等），据此筛选表格，再把该指标下表现最强的关键词放到服务标题最显眼的位置。',
      'zh-TW': '判斷哪些指標對你最重要（平均排名、搜尋量、平均訂單價、轉換率等），據此篩選表格，再把該指標下表現最強的關鍵字放到服務標題最顯眼的位置。',
    },
    'Keep in mind that low competition is better than high competition.': {
      'zh-CN': '记住：竞争度低比竞争度高更好。',
      'zh-TW': '記住：競爭度低比競爭度高更好。',
    },
    'Keep your Gig title and description clear, readable, and relevant to your Gig. Confusing titles and descriptions that are overloaded with keywords might negatively impact conversion rates.': {
      'zh-CN': '让服务标题和描述保持清晰、易读，并与服务本身相关。堆砌关键词、让人费解的标题和描述可能会拉低转化率。',
      'zh-TW': '讓服務標題與描述保持清晰、易讀，並與服務本身相關。堆砌關鍵字、讓人費解的標題與描述可能會拉低轉換率。',
    },
    'See which keyword search terms are currently earning the most exposure for your Gig, leading buyers to your Gig page, and landing you orders.': {
      'zh-CN': '查看目前哪些关键词为你的服务带来最多曝光、把买家引到服务页并最终成交。',
      'zh-TW': '查看目前哪些關鍵字為你的服務帶來最多曝光、把買家引到服務頁並最終成交。',
    },
    'View Top Keywords': { 'zh-CN': '查看热门关键词', 'zh-TW': '查看熱門關鍵字' },
    "Give new keywords at least 30 days to impact your Gig's visibility and performance. Then check back in to see if you should change things up again.": {
      'zh-CN': '给新关键词至少 30 天时间，观察它对服务曝光和表现的影响，然后再回来看看是否需要再次调整。',
      'zh-TW': '給新關鍵字至少 30 天時間，觀察它對服務曝光與表現的影響，然後再回來看看是否需要再次調整。',
    },
    'currently': { 'zh-CN': '目前', 'zh-TW': '目前' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'How the Fiverr level system works': {
      'zh-CN': 'Fiverr 等级系统如何运作',
      'zh-TW': 'Fiverr 等級系統如何運作',
    },
    'Ongoing evaluations': { 'zh-CN': '持续评估', 'zh-TW': '持續評估' },
    'When you have active Gigs, there are daily evaluations of all 6 metrics: Success score, rating, response rate, orders, Unique clients, and earnings.': {
      'zh-CN': '当你有上架服务时，系统会每天评估全部 6 项指标：成功评分、评分、响应率、订单、独立客户和收益。',
      'zh-TW': '當你有上架服務時，系統會每天評估全部 6 項指標：成功評分、評分、回應率、訂單、獨立客戶和收益。',
    },
    "Once all 6 metrics qualify for the next level, you'll be eligible to move up.": {
      'zh-CN': '当 6 项指标全部达到下一等级的要求，你就有资格升级。',
      'zh-TW': '當 6 項指標全部達到下一等級的要求，你就有資格升級。',
    },
    'Note: Eligibility for Top Rated requires an additional evaluation.': {
      'zh-CN': '注意：顶级卖家资格需要额外评估。',
      'zh-TW': '注意：頂級賣家資格需要額外評估。',
    },
    "If any of your top row metrics (success score, rating, or response rate) fall below the required criteria for your current level, you'll have a grace period to improve and maintain your current level.": {
      'zh-CN': '如果你的核心指标（成功评分、评分或响应率）中有任何一项低于当前等级的要求，你会有一段宽限期来改进并维持当前等级。',
      'zh-TW': '如果你的核心指標（成功評分、評分或回應率）中有任何一項低於當前等級的要求，你會有一段寬限期來改進並維持當前等級。',
    },
    "If you're unable to improve during this time, you will move to the level corresponding to your stats.": {
      'zh-CN': '如果你在此期间未能改善，将按你的数据调整到对应等级。',
      'zh-TW': '如果你在此期間未能改善，將按你的數據調整到對應等級。',
    },
    'Learn more about the level system': {
      'zh-CN': '进一步了解等级系统',
      'zh-TW': '進一步瞭解等級系統',
    },
    'All freelancers on Fiverr can add their portfolio, top clients, and an intro video to their profile, as well as offer milestone payments, send custom offers, and meet over Zoom in active order chats.': {
      'zh-CN': 'Fiverr 上的所有自由职业者都可以在资料中添加作品集、重要客户和介绍视频，还可以提供里程碑付款、发送定制报价，并在进行中的订单聊天里通过 Zoom 会面。',
      'zh-TW': 'Fiverr 上的所有自由工作者都可以在資料中新增作品集、重要客戶和介紹影片，還可以提供里程碑付款、傳送自訂報價，並在進行中的訂單聊天裡透過 Zoom 會面。',
    },
    'Get even more benefits as a Pro': {
      'zh-CN': '成为 Pro，解锁更多权益',
      'zh-TW': '成為 Pro，解鎖更多權益',
    },
    'Work with Pro clients on business projects, increase visibility, add previous experience, and more by becoming a Pro freelancer.': {
      'zh-CN': '成为 Pro 自由职业者，即可与 Pro 客户合作商业项目、提升曝光、添加过往经历等。',
      'zh-TW': '成為 Pro 自由工作者，即可與 Pro 客戶合作商業專案、提升曝光、新增過往經歷等。',
    },
    'See eligibility details': {
      'zh-CN': '查看资格详情',
      'zh-TW': '查看資格詳情',
    },
    'The level system provides a clear and transparent reflection of your performance on Fiverr throughout your freelancing journey and is a contributing factor to visibility in the marketplace. As you gain more experience on the platform and advance to higher levels, you will access new benefits and tools to help you succeed.': {
      'zh-CN': '等级系统清晰、透明地反映你在 Fiverr 自由职业历程中的表现，也是影响你在市场中曝光度的因素之一。随着你在平台上积累经验并晋升到更高等级，你将获得新的权益与工具来帮助你取得成功。',
      'zh-TW': '等級系統清晰、透明地反映你在 Fiverr 自由工作歷程中的表現，也是影響你在市場中曝光度的因素之一。隨著你在平台上累積經驗並晉升到更高等級，你將獲得新的權益與工具來幫助你取得成功。',
    },
    'Each level has specific criteria for each of the 6 metrics (success score, rating, response rate, orders, unique clients, and earnings). Once you meet the criteria for Level 1 and Level 2, you will move up automatically. To progress to Top Rated, you will need to meet the criteria for all 6 metrics, plus pass an evaluation to confirm your eligibility.': {
      'zh-CN': '每个等级对 6 项指标（成功评分、评分、响应率、订单、独立客户和收益）都有各自的达标要求。当你满足等级 1 和等级 2 的要求后，会自动升级。要晋升到顶级卖家，需要满足全部 6 项指标的要求，并通过一次评估来确认资格。',
      'zh-TW': '每個等級對 6 項指標（成功評分、評分、回應率、訂單、獨立客戶和收益）都有各自的達標要求。當你滿足等級 1 和等級 2 的要求後，會自動升級。要晉升到頂級賣家，需要滿足全部 6 項指標的要求，並通過一次評估來確認資格。',
    },
    'Yes. If any of your top row metrics (success score, rating, response rate) fall below the required criteria for your current level, you will enter a grace period of 30 days. If you are unable to improve your stats during that time, you will move down to the level corresponding with your metrics.': {
      'zh-CN': '会。如果你的核心指标（成功评分、评分、响应率）中有任何一项低于当前等级的要求，你将进入为期 30 天的宽限期。如果在此期间未能改善数据，就会降到与你的指标相对应的等级。',
      'zh-TW': '會。如果你的核心指標（成功評分、評分、回應率）中有任何一項低於當前等級的要求，你將進入為期 30 天的寬限期。如果在此期間未能改善數據，就會降到與你的指標相對應的等級。',
    },
    'If you are Top Rated and are unable to improve your stats during a grace period, your account will be reviewed to determine whether you can remain Top Rated or need to move to a lower level.': {
      'zh-CN': '如果你是顶级卖家，且在宽限期内未能改善数据，你的账户会被重新审核，以确定你是可以保留顶级卖家身份，还是需要降到更低等级。',
      'zh-TW': '如果你是頂級賣家，且在寬限期內未能改善數據，你的帳戶會被重新審核，以確定你是可以保留頂級賣家身分，還是需要降到更低等級。',
    },
    'For metrics below the criteria for Level 1, you will move to Level 0.': {
      'zh-CN': '若指标低于等级 1 的要求，你将降为等级 0。',
      'zh-TW': '若指標低於等級 1 的要求，你將降為等級 0。',
    },
    'Badges for Level 1, Level 2, and Top Rated are shown in the marketplace on Gig cards, Gig pages, and freelancer profiles.': {
      'zh-CN': '等级 1、等级 2 和顶级卖家的徽章会显示在市场上的服务卡片、服务页和自由职业者资料中。',
      'zh-TW': '等級 1、等級 2 和頂級賣家的徽章會顯示在市場上的服務卡片、服務頁和自由工作者資料中。',
    },
    'There are no badges for new freelancers or Level 0.': {
      'zh-CN': '新加入的自由职业者和等级 0 没有徽章。',
      'zh-TW': '新加入的自由工作者和等級 0 沒有徽章。',
    },
    "Each freelancer's metrics are evaluated daily. As soon as you qualify to move up to Level 1 or Level 2 in all 6 metrics, you will automatically progress to that level. Advancing to Top Rated takes longer since there is an additional evaluation to review eligibility.": {
      'zh-CN': '每位自由职业者的指标每天都会评估。一旦你在全部 6 项指标上都达到等级 1 或等级 2 的要求，就会自动晋升到该等级。晋升到顶级卖家需要更长时间，因为还要额外做一次资格评估。',
      'zh-TW': '每位自由工作者的指標每天都會評估。一旦你在全部 6 項指標上都達到等級 1 或等級 2 的要求，就會自動晉升至該等級。晉升至頂級賣家需要更長時間，因為還要額外做一次資格評估。',
    },
    'If you are a Level 1 or Level 2 freelancer, and one or more of your top row metrics falls below the criteria for your current level, you will enter a 30-day grace period to recover. If you cannot improve your stats during that period, you will be moved to a lower level after the grace period.': {
      'zh-CN': '如果你是等级 1 或等级 2 的自由职业者，且有一项或多项核心指标低于当前等级的要求，你将进入 30 天宽限期来恢复。如果在此期间无法改善数据，宽限期结束后你会被降级。',
      'zh-TW': '如果你是等級 1 或等級 2 的自由工作者，且有一項或多項核心指標低於當前等級的要求，你將進入 30 天寬限期來恢復。如果在此期間無法改善數據，寬限期結束後你會遭到降級。',
    },
    "If you're a Top Rated freelancer who is unable to improve during the grace period, your level will not change immediately after the grace period. Instead, there will be an additional review to evaluate your eligibility to maintain Top Rated status.": {
      'zh-CN': '如果你是顶级卖家且在宽限期内未能改善，等级不会在宽限期结束后立即变化，而是会通过一次额外审核来评估你是否能保留顶级卖家身份。',
      'zh-TW': '如果你是頂級賣家且在寬限期內未能改善，等級不會在寬限期結束後立即變化，而是會透過一次額外審核來評估你是否能保留頂級賣家身分。',
    },
    'Pro freelancers are vetted and approved based on their professional experience, not their performance in the marketplace. Like all freelancers, their level status will depend on their metrics.': {
      'zh-CN': 'Pro 自由职业者是根据其专业经验审核并批准的，而不是依据其在市场中的表现。和其他自由职业者一样，他们的等级状态取决于其指标。',
      'zh-TW': 'Pro 自由工作者是依據其專業經驗審核並批准的，而不是依據其在市場中的表現。和其他自由工作者一樣，他們的等級狀態取決於其指標。',
    },
    'How is my success score calculated and how can I Improve?': {
      'zh-CN': '我的成功评分如何计算，怎样才能提升？',
      'zh-TW': '我的成功評分如何計算，怎樣才能提升？',
    },
    'Eligible freelancers can {0} to be Pro freelancers.': {
      'zh-CN': '符合条件的自由职业者可以{0:申请}成为 Pro 自由职业者。',
      'zh-TW': '符合條件的自由工作者可以{0:申請}成為 Pro 自由工作者。',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Want to know what potential clients are looking for?': {
      'zh-CN': '想知道潜在客户在找什么吗？',
      'zh-TW': '想知道潛在客戶在找什麼嗎？',
    },
    'Join Seller Plus Kickstart for exclusive access to market research tools, insights, and analytics to create Gigs that get noticed.': {
      'zh-CN': '加入 Seller Plus Kickstart，独家使用市场调研工具、洞察与数据分析，打造更容易被看见的服务。',
      'zh-TW': '加入 Seller Plus Kickstart，獨家使用市場調研工具、洞察與資料分析，打造更容易被看見的服務。',
    },
    'Tell me more →': { 'zh-CN': '详细了解 →', 'zh-TW': '詳細瞭解 →' },
    'Choose the category and sub-category most suitable for your Gig.': {
      'zh-CN': '选择最适合你的服务的分类和子分类。',
      'zh-TW': '選擇最適合你的服務的分類和子分類。',
    },
    'SELECT A CATEGORY': { 'zh-CN': '选择分类', 'zh-TW': '選擇分類' },
    'SELECT A SUBCATEGORY': { 'zh-CN': '选择子分类', 'zh-TW': '選擇子分類' },
    'Tag your Gig with buzz words that are relevant to the services you offer. Use all 5 tags to get found.': {
      'zh-CN': '用与你所提供服务相关的热门关键词为服务打标签。用满 5 个标签，更容易被找到。',
      'zh-TW': '用與你所提供服務相關的熱門關鍵字為服務加上標籤。用滿 5 個標籤，更容易被找到。',
    },
    'Positive keywords': { 'zh-CN': '正向关键词', 'zh-TW': '正向關鍵字' },
    'Enter search terms you feel your buyers will use when looking for your service.': {
      'zh-CN': '输入你认为买家在寻找你的服务时会使用的搜索词。',
      'zh-TW': '輸入你認為買家在尋找你的服務時會使用的搜尋詞。',
    },
    '5 tags maximum. Use letters and numbers only.': {
      'zh-CN': '最多 5 个标签。只能使用字母和数字。',
      'zh-TW': '最多 5 個標籤。只能使用字母和數字。',
    },
    "I will do something I'm really good at": {
      'zh-CN': '我将做我真正擅长的事情',
      'zh-TW': '我將做我真正擅長的事情',
    },
    'As your Gig storefront, your title is the most important place to include keywords that buyers would likely use to search for a service like yours.': {
      'zh-CN': '作为你的服务门面，标题是放置关键词最重要的位置，买家很可能会用这些关键词搜索像你这样的服务。',
      'zh-TW': '作為你的服務門面，標題是放置關鍵字最重要的位置，買家很可能會用這些關鍵字搜尋像你這樣的服務。',
    },
    'As your Gig storefront, your': {
      'zh-CN': '你的服务门面里，',
      'zh-TW': '你的服務門面裡，',
    },
    'title is the most important place': {
      'zh-CN': '标题是最重要的位置',
      'zh-TW': '標題是最重要的位置',
    },
    'to include keywords that buyers would likely use to search for a service like yours.': {
      'zh-CN': '用来放置买家搜索同类服务时很可能输入的关键词。',
      'zh-TW': '用來放置買家搜尋同類服務時很可能輸入的關鍵字。',
    },
    'Start Defining Your Gig': {
      'zh-CN': '开始完善你的服务',
      'zh-TW': '開始完善你的服務',
    },
    'Create a catchy title.': {
      'zh-CN': '拟一个吸引人的标题。',
      'zh-TW': '擬一個吸引人的標題。',
    },
    'Choose a category that fits your Gig.': {
      'zh-CN': '选择适合你服务的分类。',
      'zh-TW': '選擇適合你服務的分類。',
    },
    'Add meta data to help buyers find more information regarding your Gig.': {
      'zh-CN': '添加元数据，帮助买家找到更多关于你服务的信息。',
      'zh-TW': '新增中繼資料，幫助買家找到更多關於你服務的資訊。',
    },
    'Add tags to help buyers find your Gig while searching.': {
      'zh-CN': '添加标签，让买家在搜索时更容易找到你的服务。',
      'zh-TW': '新增標籤，讓買家在搜尋時更容易找到你的服務。',
    },
    'General Gig Policy': { 'zh-CN': '服务通用政策', 'zh-TW': '服務通用政策' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Get to that first order faster with Kickstart': {
      'zh-CN': '用 Kickstart 更快拿下第一笔订单',
      'zh-TW': '用 Kickstart 更快拿下第一筆訂單',
    },
    'Join Kickstart and access exclusive tools, features, and Fiverr insights designed to fast-track your success': {
      'zh-CN': '加入 Kickstart，获取专为加速你的成功而设计的专属工具、功能与 Fiverr 洞察',
      'zh-TW': '加入 Kickstart，取得專為加速你的成功而設計的專屬工具、功能與 Fiverr 洞察',
    },
    'Join now': { 'zh-CN': '立即加入', 'zh-TW': '立即加入' },
    'Unlock these benefits for just $15 per month': {
      'zh-CN': '每月仅需 15 美元即可解锁这些权益',
      'zh-TW': '每月僅需 15 美元即可解鎖這些權益',
    },
    'Get up and running': { 'zh-CN': '快速完成起步', 'zh-TW': '快速完成起步' },
    'Enjoy step-by-step guidance including live sessions to successfully set up your business.': {
      'zh-CN': '通过包含直播课程的分步指导，顺利完成业务搭建。',
      'zh-TW': '透過包含直播課程的分步指導，順利完成業務搭建。',
    },
    "Show them what you've got": {
      'zh-CN': '让他们看到你的实力',
      'zh-TW': '讓他們看到你的實力',
    },
    'Build trust and credibility by showcasing your work experience to potential clients.': {
      'zh-CN': '向潜在客户展示你的工作经历，建立信任与可信度。',
      'zh-TW': '向潛在客戶展示你的工作經歷，建立信任與可信度。',
    },
    'Move ahead of the competition': {
      'zh-CN': '领先竞争对手',
      'zh-TW': '領先競爭對手',
    },
    'Create services that match your target market, and optimize them with AI-powered feedback.': {
      'zh-CN': '创建契合目标市场的服务，并借助 AI 反馈进行优化。',
      'zh-TW': '建立契合目標市場的服務，並藉助 AI 回饋進行優化。',
    },
    '*After your ID has been verified': {
      'zh-CN': '*身份验证通过后',
      'zh-TW': '*身分驗證通過後',
    },
    'Onboard in a breeze': { 'zh-CN': '轻松上手', 'zh-TW': '輕鬆上手' },
    'You will be invited to a live onboarding session led by dedicated specialists from the Fiverr team. These sessions will be hosted exclusively for Kickstart freelancers—covering best practices and how to stand out in Fiverr.': {
      'zh-CN': '你将受邀参加由 Fiverr 团队专属专家主讲的直播入门课程。这些课程仅面向 Kickstart 自由职业者，内容涵盖最佳实践以及如何在 Fiverr 上脱颖而出。',
      'zh-TW': '你將受邀參加由 Fiverr 團隊專屬專家主講的直播入門課程。這些課程僅面向 Kickstart 自由工作者，內容涵蓋最佳實踐以及如何在 Fiverr 上脫穎而出。',
    },
    "You'll enjoy access to onboarding guidance and insightful tips & articles to help you get started.": {
      'zh-CN': '你还将获得入门指导以及实用的技巧与文章，帮助你顺利开始。',
      'zh-TW': '你還將獲得入門指導以及實用的技巧與文章，幫助你順利開始。',
    },
    'Get advice from AI': { 'zh-CN': '获取 AI 建议', 'zh-TW': '取得 AI 建議' },
    'Optimize your Gig with AI-powered insights and recommendations by Fiverr.': {
      'zh-CN': '借助 Fiverr 提供的 AI 洞察与建议优化你的服务。',
      'zh-TW': '藉助 Fiverr 提供的 AI 洞察與建議優化你的服務。',
    },
    'GIG FEEDBACK': { 'zh-CN': '服务反馈', 'zh-TW': '服務回饋' },
    'Optimize your Gig title:': {
      'zh-CN': '优化你的服务标题：',
      'zh-TW': '優化你的服務標題：',
    },
    'Your Gig title is clear, but it could be more impactful. Consider using action words and benefits to grab attention.': {
      'zh-CN': '你的服务标题清晰，但还可以更有冲击力。不妨用动词和利益点来吸引注意。',
      'zh-TW': '你的服務標題清晰，但還可以更有衝擊力。不妨用動詞和利益點來吸引注意。',
    },
    'Access exclusive tools designed to help freelancers new to Fiverr make the right moves to get their first order faster.': {
      'zh-CN': '使用专为 Fiverr 新自由职业者打造的专属工具，做出正确选择，更快拿到第一笔订单。',
      'zh-TW': '使用專為 Fiverr 新自由工作者打造的專屬工具，做出正確選擇，更快拿到第一筆訂單。',
    },
    'Ready to get ahead?': {
      'zh-CN': '准备好领先一步了吗？',
      'zh-TW': '準備好領先一步了嗎？',
    },
    'Master your market': { 'zh-CN': '掌握你的市场', 'zh-TW': '掌握你的市場' },
    'Gain advanced insights from analytics so you can position yourself and your Gigs for success in the marketplace.': {
      'zh-CN': '从数据分析中获取深度洞察，让你和服务在市场中占据有利位置。',
      'zh-TW': '從資料分析中取得深度洞察，讓你和服務在市場中佔據有利位置。',
    },
    'Ready to kickstart your Fiverr career?': {
      'zh-CN': '准备好在 Fiverr 开启你的职业生涯了吗？',
      'zh-TW': '準備好在 Fiverr 開啟你的職業生涯了嗎？',
    },
    'Enjoy Kickstart for just $15 a month': {
      'zh-CN': '每月仅需 15 美元即可享用 Kickstart',
      'zh-TW': '每月僅需 15 美元即可享用 Kickstart',
    },
    'How much does Kickstart cost?': {
      'zh-CN': 'Kickstart 多少钱？',
      'zh-TW': 'Kickstart 多少錢？',
    },
    '$15 per month': { 'zh-CN': '每月 15 美元', 'zh-TW': '每月 15 美元' },
    'How do I pay for Kickstart?': {
      'zh-CN': '如何支付 Kickstart 费用？',
      'zh-TW': '如何支付 Kickstart 費用？',
    },
    "By clicking the Join button, you'll be transferred to a payment page.": {
      'zh-CN': '点击“加入”按钮后，你会被跳转到付款页面。',
      'zh-TW': '點擊「加入」按鈕後，你會跳轉到付款頁面。',
    },
    'Can I leave the program?': {
      'zh-CN': '我可以退出该计划吗？',
      'zh-TW': '我可以退出該計畫嗎？',
    },
    "Kickstart program refund cannot be issued once you unlock the features. But, keep in mind that achieving the best results doesn't happen overnight, so we recommend sticking with your plan for the full 3 months to get the maximum benefit.": {
      'zh-CN': '解锁功能后，Kickstart 计划将无法退款。但请注意，最佳效果不会一蹴而就，建议你坚持完整的 3 个月以获取最大收益。',
      'zh-TW': '解鎖功能後，Kickstart 計畫將無法退款。但請注意，最佳效果不會一蹴而就，建議你堅持完整的 3 個月以取得最大收益。',
    },
    'Find all terms & conditions for Kickstart program here.': {
      'zh-CN': '在此查看 Kickstart 计划的全部条款与条件。',
      'zh-TW': '在此查看 Kickstart 計畫的全部條款與條件。',
    },
    'The program provides tools and insights and does not guarantee any specific outcomes or results.': {
      'zh-CN': '该计划提供工具与洞察，不保证任何特定成果或结果。',
      'zh-TW': '該計畫提供工具與洞察，不保證任何特定成果或結果。',
    },
    'faster': { 'zh-CN': '更快', 'zh-TW': '更快' },
    'here': { 'zh-CN': '此处', 'zh-TW': '此處' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Gig creation policies': { 'zh-CN': '服务创建政策', 'zh-TW': '服務建立政策' },
    'Things you need to know': {
      'zh-CN': '你需要了解的事项',
      'zh-TW': '你需要瞭解的事項',
    },
    'Got It': { 'zh-CN': '知道了', 'zh-TW': '知道了' },
    'Complete the Trust & Safety training': {
      'zh-CN': '完成信任与安全培训',
      'zh-TW': '完成信任與安全培訓',
    },
    '(Optional)': { 'zh-CN': '（可选）', 'zh-TW': '（選填）' },
    'Edit your availability': {
      'zh-CN': '编辑可接单时间',
      'zh-TW': '編輯可接單時間',
    },
    'Choose dates': { 'zh-CN': '选择日期', 'zh-TW': '選擇日期' },
    'First day': { 'zh-CN': '起始日', 'zh-TW': '起始日' },
    'Last day': { 'zh-CN': '结束日', 'zh-TW': '結束日' },
    'All buyers can contact me': {
      'zh-CN': '所有买家都可以联系我',
      'zh-TW': '所有買家都可以聯絡我',
    },
    'Add a message': { 'zh-CN': '添加留言', 'zh-TW': '新增留言' },
    'While unavailable, your Gigs are hidden and you will not receive new orders. During this time you can still message buyers with active orders.': {
      'zh-CN': '不可接单期间，你的服务会被隐藏，也不会收到新订单。这段时间你仍然可以给有进行中订单的买家发消息。',
      'zh-TW': '不可接單期間，你的服務會被隱藏，也不會收到新訂單。這段時間你仍然可以給有進行中訂單的買家發訊息。',
    },
    'Only enable if you can reply, since your response time to new messages will affect your response rate.': {
      'zh-CN': '只有在你能回复时才启用，因为你对新消息的响应速度会影响响应率。',
      'zh-TW': '只有在你能回覆時才啟用，因為你對新訊息的回應速度會影響回應率。',
    },
    'Buyers will see this message on your profile and Gig pages.': {
      'zh-CN': '买家会在你的个人资料页和服务页看到这条留言。',
      'zh-TW': '買家會在你的個人資料頁和服務頁看到這則留言。',
    },
    'Delete scheduled dates': {
      'zh-CN': '删除已安排的日期',
      'zh-TW': '刪除已安排的日期',
    },
    'Switch to Buying': { 'zh-CN': '切换到买家模式', 'zh-TW': '切換到買家模式' },
    'Refer a friend': { 'zh-CN': '推荐好友', 'zh-TW': '推薦好友' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Get the right freelancer, without the search': {
      'zh-CN': '无需搜索，直接找到合适的自由职业者',
      'zh-TW': '無需搜尋，直接找到合適的自由工作者',
    },
    "We'll handle the sourcing, interviewing, and vetting so you don't have to.": {
      'zh-CN': '寻源、面试和审核都由我们负责，你无需操心。',
      'zh-TW': '尋源、面試和審核都由我們負責，你無需操心。',
    },
    'Source for me': { 'zh-CN': '为我寻找人选', 'zh-TW': '為我尋找人才' },
    'Freelancer sourcing by Fiverr Pro': {
      'zh-CN': 'Fiverr Pro 自由职业者寻源服务',
      'zh-TW': 'Fiverr Pro 自由工作者尋源服務',
    },
    'Set up a kickoff meeting': { 'zh-CN': '安排启动会议', 'zh-TW': '安排啟動會議' },
    'After payment, schedule a call with our team to discuss your needs, requirements, and ideal freelancer.': {
      'zh-CN': '付款后与我们的团队预约通话，讨论你的需求、要求和理想的自由职业者。',
      'zh-TW': '付款後與我們的團隊預約通話，討論你的需求、要求和理想的自由工作者。',
    },
    "We'll source freelance talent for you": {
      'zh-CN': '我们将为你寻找自由职业人才',
      'zh-TW': '我們將為你尋找自由工作人才',
    },
    'A Fiverr Pro expert will screen, vet, and interview candidates based on your exact needs.': {
      'zh-CN': 'Fiverr Pro 专家会根据你的具体需求筛选、审核并面试候选人。',
      'zh-TW': 'Fiverr Pro 專家會根據你的具體需求篩選、審核並面試候選人。',
    },
    'Get 2 recommendations': { 'zh-CN': '获得 2 位推荐人选', 'zh-TW': '獲得 2 位推薦人選' },
    'Receive a detailed report with recommended freelancers within a week.': {
      'zh-CN': '一周内收到含推荐自由职业者的详细报告。',
      'zh-TW': '一週內收到含推薦自由工作者的詳細報告。',
    },
    'Time saving': { 'zh-CN': '节省时间', 'zh-TW': '節省時間' },
    'Quality freelancers': { 'zh-CN': '优质自由职业者', 'zh-TW': '優質自由工作者' },
    'Learn more about sourcing': { 'zh-CN': '进一步了解寻源服务', 'zh-TW': '進一步瞭解尋源服務' },
    "You won't be charged yet": { 'zh-CN': '你目前还不会被收费', 'zh-TW': '你目前還不會被收費' },
    'Your projects, managed and delivered for you': {
      'zh-CN': '你的项目，由我们管理与交付',
      'zh-TW': '你的專案，由我們管理與交付',
    },
    'Experienced project managers will serve as an extension of your team, helping you tackle projects that require strategic consultation, multi-disciplinary expertise, and high-volume deliverables.': {
      'zh-CN': '资深项目经理将作为你团队的延伸，协助你处理需要战略咨询、跨领域专业能力和大批量交付的项目。',
      'zh-TW': '資深專案經理將作為你團隊的延伸，協助你處理需要策略諮詢、跨領域專業能力和大批量交付的專案。',
    },
    'Satisfaction guaranteed-or your money back': {
      'zh-CN': '满意保障——否则全额退款',
      'zh-TW': '滿意保障——否則全額退款',
    },
    'The benefits of working with a dedicated project manager': {
      'zh-CN': '与专属项目经理合作的好处',
      'zh-TW': '與專屬專案經理合作的好處',
    },
    'Industry-specific expertise': { 'zh-CN': '行业专属能力', 'zh-TW': '行業專屬能力' },
    'Work with experienced project managers who specialize in your field, and who offer strategic consultation.': {
      'zh-CN': '与深耕你所在领域的资深项目经理合作，并获得战略咨询。',
      'zh-TW': '與深耕你所在領域的資深專案經理合作，並獲得策略諮詢。',
    },
    'Effort and time saved': { 'zh-CN': '省时省力', 'zh-TW': '省時省力' },
    'Your project manager will handle all the aspects of the project for you, so you can scale fast.': {
      'zh-CN': '项目经理会为你处理项目的各个方面，让你快速扩张。',
      'zh-TW': '專案經理會為你處理專案的各個方面，讓你快速擴張。',
    },
    'Cost-effective': { 'zh-CN': '高性价比', 'zh-TW': '高性價比' },
    'Take advantage of a fully managed process, committed to balancing your budget with top quality deliverables.': {
      'zh-CN': '全托管流程，在预算与高质量交付之间取得平衡。',
      'zh-TW': '全託管流程，在預算與高品質交付之間取得平衡。',
    },
    'Customized to your needs': { 'zh-CN': '按需定制', 'zh-TW': '按需客製' },
    "Whether it's on a one-time or on-going basis, we tailor every aspect of your project plan to align with your goals, timeline, and level of involvement.": {
      'zh-CN': '无论是一次性还是长期合作，我们都会按你的目标、时间安排和参与程度定制项目计划的每个环节。',
      'zh-TW': '無論是一次性還是長期合作，我們都會按你的目標、時間安排和參與程度客製專案計畫的每個環節。',
    },
    'Seamless integration': { 'zh-CN': '无缝整合', 'zh-TW': '無縫整合' },
    'Enjoy effortless integration into your existing systems and workflows, following your protocols or recommending best practices.': {
      'zh-CN': '轻松融入你现有的系统与工作流，遵循你的规范或推荐最佳实践。',
      'zh-TW': '輕鬆融入你現有的系統與工作流程，遵循你的規範或推薦最佳實踐。',
    },
    'Simplified collaboration': { 'zh-CN': '简化协作', 'zh-TW': '簡化協作' },
    'Fiverr Pro project managers act as an extension of your team, providing consistent communication and full transparency throughout the process.': {
      'zh-CN': 'Fiverr Pro 项目经理充当你团队的延伸，在整个过程中保持沟通顺畅与完全透明。',
      'zh-TW': 'Fiverr Pro 專案經理充當你團隊的延伸，在整個過程中保持溝通順暢與完全透明。',
    },
    'We tackle any project from strategy to execution': {
      'zh-CN': '从策略到执行，我们承接各类项目',
      'zh-TW': '從策略到執行，我們承接各類專案',
    },
    'Take one of two routes to project success': {
      'zh-CN': '通往项目成功的两条路径',
      'zh-TW': '通往專案成功的兩條路徑',
    },
    'Choose to hand over the planning phase or your entire project from start to finish.': {
      'zh-CN': '你可以只交托规划阶段，也可以把整个项目从头到尾交给我们。',
      'zh-TW': '你可以只交託規劃階段，也可以把整個專案從頭到尾交給我們。',
    },
    'Strategic project planning': { 'zh-CN': '战略性项目规划', 'zh-TW': '策略性專案規劃' },
    'Detailed project brief': { 'zh-CN': '详细项目简报', 'zh-TW': '詳細專案簡報' },
    'Selection of hand-picked freelance talent': {
      'zh-CN': '精选自由职业人才',
      'zh-TW': '精選自由工作人才',
    },
    'Execution plan that outlines deliverables, timeline, and budget': {
      'zh-CN': '明确交付物、时间线与预算的执行计划',
      'zh-TW': '明確交付物、時間線與預算的執行計畫',
    },
    'End-to-end project management': { 'zh-CN': '端到端项目管理', 'zh-TW': '端到端專案管理' },
    'Everything included in strategic project planning, plus:': {
      'zh-CN': '包含战略性项目规划的全部内容，另加：',
      'zh-TW': '包含策略性專案規劃的全部內容，另加：',
    },
    'Timeline tracking & status reports': { 'zh-CN': '时间线跟踪与状态报告', 'zh-TW': '時間線追蹤與狀態報告' },
    'Team coordination and leadership': { 'zh-CN': '团队协调与领导', 'zh-TW': '團隊協調與領導' },
    'Daily operations management': { 'zh-CN': '日常运营管理', 'zh-TW': '日常營運管理' },
    'Assurance of quality deliverables': { 'zh-CN': '交付质量保障', 'zh-TW': '交付品質保障' },
    'Scope your project': { 'zh-CN': '界定项目范围', 'zh-TW': '界定專案範圍' },
    'Kick off your project': { 'zh-CN': '启动你的项目', 'zh-TW': '啟動你的專案' },
    'How does it work?': { 'zh-CN': '它如何运作？', 'zh-TW': '它如何運作？' },
    'Our project managers, certified by Fiverr': {
      'zh-CN': '由 Fiverr 认证的项目经理',
      'zh-TW': '由 Fiverr 認證的專案經理',
    },
    'Clients': { 'zh-CN': '客户', 'zh-TW': '客戶' },
    'Client success stories': { 'zh-CN': '客户成功案例', 'zh-TW': '客戶成功案例' },
    'Working with a project manager': { 'zh-CN': '与项目经理合作', 'zh-TW': '與專案經理合作' },
    'The freelancers': { 'zh-CN': '自由职业者', 'zh-TW': '自由工作者' },
    'How much does this service cost? Is it a one-time fee or retainer-based?': {
      'zh-CN': '这项服务收费多少？是一次性费用还是按月收取？',
      'zh-TW': '這項服務收費多少？是一次性費用還是按月收取？',
    },
    "I have a project in mind but don't know the specific services I need for it. What should I do?": {
      'zh-CN': '我有项目想法，但不确定需要哪些具体服务，该怎么办？',
      'zh-TW': '我有專案想法，但不確定需要哪些具體服務，該怎麼辦？',
    },
    'When should I rely on a project manager, and why?': {
      'zh-CN': '什么时候该引入项目经理，为什么？',
      'zh-TW': '什麼時候該引入專案經理，為什麼？',
    },
    'What types of projects can I use this service for?': {
      'zh-CN': '这项服务适用于哪些类型的项目？',
      'zh-TW': '這項服務適用於哪些類型的專案？',
    },
    'How much of the work will a project manager do for me?': {
      'zh-CN': '项目经理会替我完成多少工作？',
      'zh-TW': '專案經理會替我完成多少工作？',
    },
    'What is the delivery and who is accountable for it?': {
      'zh-CN': '交付指什么，由谁负责？',
      'zh-TW': '交付指什麼，由誰負責？',
    },
    'How is communication handled by the project manager?': {
      'zh-CN': '项目经理如何负责沟通？',
      'zh-TW': '專案經理如何負責溝通？',
    },
    'What types of freelancers can I work with?': {
      'zh-CN': '我可以和哪些类型的自由职业者合作？',
      'zh-TW': '我可以和哪些類型的自由工作者合作？',
    },
    'Can I review the freelancers who will work on my project?': {
      'zh-CN': '我可以审核参与项目的自由职业者吗？',
      'zh-TW': '我可以審核參與專案的自由工作者嗎？',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Upgrade to Fiverr Pro Essential and experience our premium business solution': {
      'zh-CN': '升级到 Fiverr Pro Essential，体验我们的高级商业解决方案',
      'zh-TW': '升級至 Fiverr Pro Essential，體驗我們的高階商業解決方案',
    },
    'Stay on Fiverr': { 'zh-CN': '继续使用 Fiverr', 'zh-TW': '繼續使用 Fiverr' },
    'Plan': { 'zh-CN': '方案', 'zh-TW': '方案' },
    'features': { 'zh-CN': '功能', 'zh-TW': '功能' },
    "You're eligible for access: Continue accessing the plan by ordering services worth over US$1,000 every year.": {
      'zh-CN': '你已符合开通条件：每年订购价值超过 US$1,000 的服务，即可继续使用该方案。',
      'zh-TW': '你已符合開通條件：每年訂購價值超過 US$1,000 的服務，即可繼續使用該方案。',
    },
    'Skilled freelance talent': { 'zh-CN': '优质自由职业人才', 'zh-TW': '優質自由工作人才' },
    'Fiverr will refund you if unsatisfied with a service by a Pro freelancer.': {
      'zh-CN': '使用 Pro 自由职业者的服务若不满意，Fiverr 会将款项退还给你。',
      'zh-TW': '使用 Pro 自由工作者的服務若不滿意，Fiverr 會將款項退還給你。',
    },
    'Assign roles, manage a team budget and your hired freelancers.': {
      'zh-CN': '分配角色、管理团队预算和你雇用的自由职业者。',
      'zh-TW': '分配角色、管理團隊預算和你雇用的自由工作者。',
    },
    'Credit card, Paypal': { 'zh-CN': '信用卡、PayPal', 'zh-TW': '信用卡、PayPal' },
    'Credit card, PayPal, Wire transfers, ACH, SEPA, BACS, monthly invoicing': {
      'zh-CN': '信用卡、PayPal、电汇、ACH、SEPA、BACS、月度开票',
      'zh-TW': '信用卡、PayPal、電匯、ACH、SEPA、BACS、每月開立發票',
    },
    '(Additional fees apply)': { 'zh-CN': '（需额外付费）', 'zh-TW': '（需額外付費）' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Share the expertise': { 'zh-CN': '分享专长', 'zh-TW': '分享專業' },
    'Let people know about this freelancer.': {
      'zh-CN': '让更多人了解这位自由职业者。',
      'zh-TW': '讓更多人認識這位自由工作者。',
    },
    'Copy Link': { 'zh-CN': '复制链接', 'zh-TW': '複製連結' },
    "This is where Fiverr's best come to connect": {
      'zh-CN': '这里是 Fiverr 顶尖人才的连接之地',
      'zh-TW': '這裡是 Fiverr 頂尖人才的連結之地',
    },
    'Join 200,000+ freelancers asking smart questions, sharing what works, and building careers they\'re proud of.': {
      'zh-CN': '加入 200,000+ 位自由职业者：提出好问题、分享有效经验、打造引以为傲的事业。',
      'zh-TW': '加入 200,000+ 位自由工作者：提出好問題、分享有效經驗、打造引以為傲的事業。',
    },
    'The place where freelancers get ahead': {
      'zh-CN': '自由职业者在这里更进一步',
      'zh-TW': '自由工作者在這裡更進一步',
    },
    'Real peer conversations, resources for every stage of your journey, and a platform that rewards you for showing up.': {
      'zh-CN': '真实的同行对话、覆盖你每个阶段的资源，以及一个会回报你积极参与的平台。',
      'zh-TW': '真實的同行對話、涵蓋你每個階段的資源，以及一個會回報你積極參與的平台。',
    },
    'Join our Community': { 'zh-CN': '加入我们的社区', 'zh-TW': '加入我們的社群' },
    'Pinned': { 'zh-CN': '置顶', 'zh-TW': '置頂' },
    'Hot': { 'zh-CN': '热门', 'zh-TW': '熱門' },
    'Question': { 'zh-CN': '提问', 'zh-TW': '提問' },
    'Community Member @ Fiverr': { 'zh-CN': 'Fiverr 社区成员', 'zh-TW': 'Fiverr 社群成員' },
    'From the Fiverr Team': { 'zh-CN': 'Fiverr 官方团队', 'zh-TW': 'Fiverr 官方團隊' },
    'Your Fiverr Journey': { 'zh-CN': '你的 Fiverr 之旅', 'zh-TW': '你的 Fiverr 之旅' },
    'Feedback & Suggestions': { 'zh-CN': '反馈与建议', 'zh-TW': '意見回饋與建議' },
    'Your Business & Growth': { 'zh-CN': '你的业务与成长', 'zh-TW': '你的業務與成長' },
    'All things AI': { 'zh-CN': 'AI 相关话题', 'zh-TW': 'AI 相關話題' },
    '# Fiverr Feedback & Suggestions': {
      'zh-CN': '# Fiverr 反馈与建议',
      'zh-TW': '# Fiverr 意見回饋與建議',
    },
    '# Success Scores & Levels': { 'zh-CN': '# 成功评分与等级', 'zh-TW': '# 成功評分與等級' },
    '# Marketplace Insights': { 'zh-CN': '# 市场洞察', 'zh-TW': '# 市場洞察' },
    '# Scaling & Operations': { 'zh-CN': '# 规模化与运营', 'zh-TW': '# 規模化與營運' },
    '# Success Stories & Milestones': {
      'zh-CN': '# 成功故事与里程碑',
      'zh-TW': '# 成功故事與里程碑',
    },
    '# Profile Optimization': { 'zh-CN': '# 资料优化', 'zh-TW': '# 資料優化' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    "Hmm, I couldn't open your chat. Please log in to continue and verify your access for security and privacy.": {
      'zh-CN': '嗯，我没能打开你的对话。请登录后继续，并验证访问权限以保障安全与隐私。',
      'zh-TW': '嗯，我無法開啟你的對話。請登入後繼續，並驗證存取權限以保障安全與隱私。',
    },
    'For security, please verify your access before continuing.': {
      'zh-CN': '为保障安全，请先验证访问权限再继续。',
      'zh-TW': '為保障安全，請先驗證存取權限再繼續。',
    },
    'Verify access': { 'zh-CN': '验证访问权限', 'zh-TW': '驗證存取權限' },
    'Refresh': { 'zh-CN': '刷新', 'zh-TW': '重新整理' },
    'Minimize': { 'zh-CN': '最小化', 'zh-TW': '最小化' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Trust Matters Most': { 'zh-CN': '信任最重要', 'zh-TW': '信任最重要' },
    'Millions of Gigs. Millions of users.': {
      'zh-CN': '数百万服务，数百万用户。',
      'zh-TW': '數百萬服務，數百萬使用者。',
    },
    'But your trust & safety is our #1 priority.': {
      'zh-CN': '但你的信任与安全是我们的第一要务。',
      'zh-TW': '但你的信任與安全是我們的第一要務。',
    },
    'Getting to know your sellers is easy': {
      'zh-CN': '了解你的卖家并不难',
      'zh-TW': '了解你的賣家並不難',
    },
    "Feedback and reputation are essential to the Fiverr marketplace. With seller ratings, levels and buyer feedback, we've made it simple to review, compare and purchase the services you need.": {
      'zh-CN': '评价与口碑是 Fiverr 市场的基石。借助卖家评分、等级与买家反馈，你可以轻松查看、比较并购买所需服务。',
      'zh-TW': '評價與口碑是 Fiverr 市場的基石。藉由賣家評分、等級與買家回饋，你可以輕鬆查看、比較並購買所需服務。',
    },
    "Seller's feedback": { 'zh-CN': '卖家反馈', 'zh-TW': '賣家回饋' },
    'Seller Ratings': { 'zh-CN': '卖家评分', 'zh-TW': '賣家評分' },
    'After a seller completes a Gig, buyers can rate their experience based on criteria all made visible to you.': {
      'zh-CN': '卖家完成服务后，买家可按全部公开的评分标准评价体验。',
      'zh-TW': '賣家完成服務後，買家可按全部公開的評分標準評價體驗。',
    },
    'Buyer Feedback': { 'zh-CN': '买家反馈', 'zh-TW': '買家回饋' },
    'Full transparency. Buyers can leave feedback on their interaction with sellers, and share their order for all to see.': {
      'zh-CN': '完全透明。买家可对与卖家的互动留下反馈，并公开分享订单。',
      'zh-TW': '完全透明。買家可對與賣家的互動留下回饋，並公開分享訂單。',
    },
    'Seller Levels': { 'zh-CN': '卖家等级', 'zh-TW': '賣家等級' },
    'Sellers who deliver high quality work and maintain strong ratings can earn new levels of status that provide additional benefits.': {
      'zh-CN': '持续提供高质量作品并保持良好评分的卖家可获得更高等级，享受更多权益。',
      'zh-TW': '持續提供高品質作品並保持良好評分的賣家可獲得更高等級，享有更多權益。',
    },
    'Buy and sell, worry free': { 'zh-CN': '买卖无忧', 'zh-TW': '買賣無憂' },
    'With millions of orders taking place, Fiverr uses the latest high tech anti-fraud and data security measures to keep your transactions and data safe.': {
      'zh-CN': '面对数百万笔订单，Fiverr 采用最新的反欺诈与数据安全技术，保障你的交易与数据安全。',
      'zh-TW': '面對數百萬筆訂單，Fiverr 採用最新的反詐欺與資料安全技術，保障你的交易與資料安全。',
    },
    'Personal Details': { 'zh-CN': '个人信息', 'zh-TW': '個人資訊' },
    "Fiverr values your privacy. Your data is secure at all times and we'll never share your personal information with third parties.": {
      'zh-CN': 'Fiverr 重视你的隐私。你的数据始终安全，我们绝不向第三方共享你的个人信息。',
      'zh-TW': 'Fiverr 重視你的隱私。你的資料始終安全，我們絕不向第三方分享你的個人資訊。',
    },
    'Safe Payments': { 'zh-CN': '安全支付', 'zh-TW': '安全付款' },
    'All transactions are conducted on the Fiverr platform. Whether a buyer uses a credit card, PayPal or other form of payment, we handle everything, and ensure the security of your personal details. Fiverr is committed to the highest security standards as a Level 1 PCI-DSS service provider.': {
      'zh-CN': '所有交易均在 Fiverr 平台完成。无论买家使用信用卡、PayPal 还是其他支付方式，全流程由我们处理，并保障你的个人信息安全。作为 Level 1 PCI-DSS 服务提供商，Fiverr 遵循最高安全标准。',
      'zh-TW': '所有交易均在 Fiverr 平台完成。無論買家使用信用卡、PayPal 還是其他付款方式，全流程由我們處理，並保障你的個人資訊安全。作為 Level 1 PCI-DSS 服務提供者，Fiverr 遵循最高安全標準。',
    },
    'Secure Communications': { 'zh-CN': '安全沟通', 'zh-TW': '安全溝通' },
    'You can safely communicate and exchange files with any Seller on Fiverr through our secure messaging system.': {
      'zh-CN': '你可以通过我们的安全消息系统，与 Fiverr 上的任何卖家安全沟通并交换文件。',
      'zh-TW': '你可以透過我們的安全訊息系統，與 Fiverr 上的任何賣家安全溝通並交換檔案。',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Making an Impact': { 'zh-CN': '创造影响', 'zh-TW': '創造影響' },
    "Join Fiverr's movement toward a more meaningful future": {
      'zh-CN': '加入 Fiverr 的行动，共建更有意义的未来',
      'zh-TW': '加入 Fiverr 的行動，共建更有意義的未來',
    },
    'Our Social Impact Mission': { 'zh-CN': '我们的社会影响使命', 'zh-TW': '我們的社會影響使命' },
    'Make way for community breakthroughs by nurturing equity, well-being, and impact.': {
      'zh-CN': '通过培育公平、福祉与影响力，为社区的突破铺路。',
      'zh-TW': '透過培育公平、福祉與影響力，為社群的突破鋪路。',
    },
    'Empowering breakthroughs across key focus areas': {
      'zh-CN': '在重点领域推动突破',
      'zh-TW': '在重點領域推動突破',
    },
    'Economic Opportunity': { 'zh-CN': '经济机会', 'zh-TW': '經濟機會' },
    'By launching targeted programs and partnerships that empower underrepresented groups, Fiverr can globally boost economic opportunities for freelancers and businesses.': {
      'zh-CN': '通过推出针对性项目与合作、为弱势群体赋能，Fiverr 可在全球范围内为自由职业者与企业创造更多经济机会。',
      'zh-TW': '透過推出針對性計畫與合作、為弱勢族群賦能，Fiverr 可在全球範圍內為自由工作者與企業創造更多經濟機會。',
    },
    'Freelancer Well-being': { 'zh-CN': '自由职业者福祉', 'zh-TW': '自由工作者福祉' },
    'By advocating for freelancers and establishing support mechanisms during times of crisis, Fiverr is helping to foster a more sustainable workforce.': {
      'zh-CN': '通过为自由职业者发声、在危机时期建立支持机制，Fiverr 助力打造更可持续的劳动力队伍。',
      'zh-TW': '透過為自由工作者發聲、在危機時期建立支持機制，Fiverr 助力打造更永續的勞動力隊伍。',
    },
    'Nonprofit Impact': { 'zh-CN': '公益影响', 'zh-TW': '公益影響' },
    'By donating funds, volunteering employee time, and empowering nonprofits to leverage freelance talent, Fiverr seeks to augment positive impact.': {
      'zh-CN': '通过捐款、员工志愿服务，以及帮助非营利组织借助自由职业人才，Fiverr 致力于放大正向影响。',
      'zh-TW': '透過捐款、員工志願服務，以及協助非營利組織借助自由工作人才，Fiverr 致力於放大正向影響。',
    },
    'key programs': { 'zh-CN': '重点项目', 'zh-TW': '重點計畫' },
    "See how we're making an impact": { 'zh-CN': '看看我们如何创造影响', 'zh-TW': '看看我們如何創造影響' },
    'Giving at a glance': { 'zh-CN': '公益数据一览', 'zh-TW': '公益數據一覽' },
    "Donated to date through Fiverr's Colors Foundation": {
      'zh-CN': '迄今通过 Fiverr Colors 基金会的捐赠',
      'zh-TW': '迄今透過 Fiverr Colors 基金會的捐贈',
    },
    'Employee volunteer hours in 2023': {
      'zh-CN': '2023 年员工志愿服务时长',
      'zh-TW': '2023 年員工志願服務時數',
    },
    'Underrepresented entrepreneurs uplifted with credits and mentorship': {
      'zh-CN': '获得额度与指导支持的弱势创业者',
      'zh-TW': '獲得額度與指導支持的弱勢創業者',
    },
    'Donated to on-the-ground NGOs in times of crisis': {
      'zh-CN': '危机时期捐赠给一线非政府组织',
      'zh-TW': '危機時期捐贈給一線非政府組織',
    },
    "Nonprofits received donations from Fiverr's Colors Foundation": {
      'zh-CN': '收到 Fiverr Colors 基金会捐赠的非营利组织',
      'zh-TW': '收到 Fiverr Colors 基金會捐贈的非營利組織',
    },
    'Given directly to underrepresented entrepreneurs alongside mentorship': {
      'zh-CN': '直接提供给弱势创业者并配套指导',
      'zh-TW': '直接提供給弱勢創業者並搭配指導',
    },
    "Fiverr is committed to a more sustainable future. Read more about how we're making that happen in our Annual ESG report.": {
      'zh-CN': 'Fiverr 致力于更可持续的未来。在我们的年度 ESG 报告中了解具体进展。',
      'zh-TW': 'Fiverr 致力於更永續的未來。在我們的年度 ESG 報告中瞭解具體進展。',
    },
    'Testimonials': { 'zh-CN': '客户评价', 'zh-TW': '客戶評價' },
    'What our partners are saying': { 'zh-CN': '合作伙伴怎么说', 'zh-TW': '合作夥伴怎麼說' },
    'Digital Workforce Development': { 'zh-CN': '数字人才培育', 'zh-TW': '數位人才培育' },
    'Crisis Response': { 'zh-CN': '危机响应', 'zh-TW': '危機應變' },
    'Freelance Community Impact Grant': {
      'zh-CN': '自由职业社区影响基金',
      'zh-TW': '自由工作社群影響基金',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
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
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Email or username': { 'zh-CN': '邮箱或用户名', 'zh-TW': '電子郵件或使用者名稱' },
    'Show password': { 'zh-CN': '显示密码', 'zh-TW': '顯示密碼' },
    'Hide password': { 'zh-CN': '隐藏密码', 'zh-TW': '隱藏密碼' },
    'Continue another way': { 'zh-CN': '换一种方式继续', 'zh-TW': '改用其他方式繼續' },
    'We need an email address to create your account': {
      'zh-CN': '我们需要一个邮箱地址来创建你的账户',
      'zh-TW': '我們需要一個電子郵件地址來建立你的帳戶',
    },
    "Your social account doesn't include email. Without an email address we won’t be able to send you important updates.": {
      'zh-CN': '你的社交账号没有提供邮箱。没有邮箱地址，我们将无法向你发送重要通知。',
      'zh-TW': '你的社群帳號沒有提供電子郵件。沒有電子郵件地址，我們將無法傳送重要通知給你。',
    },
    'Check your inbox': { 'zh-CN': '查看你的收件箱', 'zh-TW': '查看你的收件匣' },
    "Enter your email address and we'll send you a link to reset your password.": {
      'zh-CN': '输入你的邮箱地址，我们会发送一封包含重置密码链接的邮件。',
      'zh-TW': '輸入你的電子郵件地址，我們會寄出一封包含重設密碼連結的郵件。',
    },
    "If your email is registered, you’ll receive a link to reset your password.": {
      'zh-CN': '如果你的邮箱已注册，你会收到一封重置密码的链接。',
      'zh-TW': '如果你的電子郵件已註冊，你會收到一封重設密碼的連結。',
    },
    "Didn’t receive it? Wait a few minutes, or resend link": {
      'zh-CN': '没收到？请等几分钟，或重新发送链接',
      'zh-TW': '沒收到？請等幾分鐘，或重新傳送連結',
    },
    "Instructions will be sent to your email if it’s registered.": {
      'zh-CN': '如果该邮箱已注册，操作说明将发送到你的邮箱。',
      'zh-TW': '如果該電子郵件已註冊，操作說明將寄送到你的電子郵件。',
    },
    "If your address is registered, we’ll email you instructions.": {
      'zh-CN': '如果你的邮箱已注册，我们会通过邮件发送操作说明。',
      'zh-TW': '如果你的電子郵件已註冊，我們會透過郵件寄送操作說明。',
    },
    'Couldn’t send link. Try again later.': {
      'zh-CN': '链接发送失败，请稍后再试。',
      'zh-TW': '連結傳送失敗，請稍後再試。',
    },
    'Time to reset your password has expired, please request a new link.': {
      'zh-CN': '重置密码的时限已过，请重新申请链接。',
      'zh-TW': '重設密碼的時限已過，請重新申請連結。',
    },
    'The passwords you entered do not match': {
      'zh-CN': '两次输入的密码不一致',
      'zh-TW': '兩次輸入的密碼不一致',
    },
    'This password has already been used, please select a new one.': {
      'zh-CN': '该密码此前已使用过，请设置新密码。',
      'zh-TW': '該密碼先前已使用過，請設定新密碼。',
    },
    'Choose a password': { 'zh-CN': '设置密码', 'zh-TW': '設定密碼' },
    'Looks like this email is incomplete': {
      'zh-CN': '这个邮箱似乎没填完整',
      'zh-TW': '這個電子郵件似乎沒填完整',
    },
    'Looks like this username / email is incomplete': {
      'zh-CN': '用户名或邮箱似乎没填完整',
      'zh-TW': '使用者名稱或電子郵件似乎沒填完整',
    },
    "This email's format is not valid. Please try another one.": {
      'zh-CN': '邮箱格式不正确，请换一个试试。',
      'zh-TW': '電子郵件格式不正確，請換一個試試。',
    },
    'Sorry, this email is not available. Please use a different address.': {
      'zh-CN': '抱歉，该邮箱不可用，请更换其他地址。',
      'zh-TW': '抱歉，該電子郵件不可用，請更換其他地址。',
    },
    'This email is already registered. Please use a different address.': {
      'zh-CN': '该邮箱已注册，请更换其他地址。',
      'zh-TW': '該電子郵件已註冊，請更換其他地址。',
    },
    'The email address you entered could not be found.': {
      'zh-CN': '找不到你输入的邮箱地址。',
      'zh-TW': '找不到你輸入的電子郵件地址。',
    },
    'Wrong username or password, please try again.': {
      'zh-CN': '用户名或密码错误，请重试。',
      'zh-TW': '使用者名稱或密碼錯誤，請重試。',
    },
    'Password must be min. 8 characters. Combine numbers, upper and lowercase letters.': {
      'zh-CN': '密码至少 8 个字符，需包含数字与大小写字母。',
      'zh-TW': '密碼至少 8 個字元，需包含數字與大小寫字母。',
    },
    'At least 8 characters': { 'zh-CN': '至少 8 个字符', 'zh-TW': '至少 8 個字元' },
    'At least 1 number': { 'zh-CN': '至少 1 个数字', 'zh-TW': '至少 1 個數字' },
    'At least 1 lowercase letter': { 'zh-CN': '至少 1 个小写字母', 'zh-TW': '至少 1 個小寫字母' },
    'At least 1 uppercase letter': { 'zh-CN': '至少 1 个大写字母', 'zh-TW': '至少 1 個大寫字母' },
    'Looks like there’s been a glitch. Please try again.': {
      'zh-CN': '好像出了点小故障，请重试。',
      'zh-TW': '好像出了點小故障，請重試。',
    },
    'Something went wrong. Try again.': { 'zh-CN': '出了问题，请重试。', 'zh-TW': '出了問題，請重試。' },
  });
  ns.dictionary.add(
    {},
    [
      {
        test: /^Looks like there's a problem to connect via your (.+) account\. Please try again\.$/,
        'zh-CN': '通过你的 $1 账号连接时出现问题，请重试。',
        'zh-TW': '透過你的 $1 帳號連線時發生問題，請重試。',
      },
    ],
  );
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add(
    {
      Away: { 'zh-CN': '暂时离开', 'zh-TW': '暫時離開' },
      'People Who Viewed This Service Also Viewed': {
        'zh-CN': '看过此服务的人也看过',
        'zh-TW': '看過此服務的人也看過',
      },
      'Would it be possible to get a custom offer for…': {
        'zh-CN': '能否按以下需求定制报价…',
        'zh-TW': '能否依以下需求客製報價…',
      },
      'Do you think you can deliver an order by…': {
        'zh-CN': '你看能否在以下时间前交付…',
        'zh-TW': '你看能否在以下時間前交付…',
      },
    },
    [
      {
        test: /^Message ([A-Z][a-z]+ [A-Z]\.?[a-z]*)$/,
        'zh-CN': '给 $1 发消息',
        'zh-TW': '傳訊息給 $1',
      },
      {
        test: /^Ask (.+) a question or share your project details \(requirements, timeline, budget, etc\.\)$/,
        'zh-CN': '向 $1 提问，或分享你的项目详情（需求、时间线、预算等）',
        'zh-TW': '向 $1 提問，或分享你的專案詳情（需求、時間軸、預算等）',
      },
      {
        test: /^(?:👋\s*)?Hey (.+), can you help me with…$/,
        'zh-CN': '嗨 $1，能帮我处理…',
        'zh-TW': '嗨 $1，能幫我處理…',
      },
      {
        test: /^Avg\. response time: (\d+) Hours?$/,
        'zh-CN': '平均响应时间：$1 小时',
        'zh-TW': '平均回應時間：$1 小時',
      },
    ],
  );
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'I will plan your project': {
      'zh-CN': '我会为你的项目做规划',
      'zh-TW': '我會為你的專案做規劃',
    },
    'As a certified project manager by Fiverr Pro, I will plan your project and deliver a Brief and SOW': {
      'zh-CN': '作为 Fiverr Pro 认证的项目经理，我会为你的项目做规划，并交付项目简报（Brief）与工作说明书（SOW）',
      'zh-TW': '作為 Fiverr Pro 認證的專案經理，我會為你的專案做規劃，並交付專案簡報（Brief）與工作說明書（SOW）',
    },
    Package: { 'zh-CN': '套餐', 'zh-TW': '方案' },
    Unlimited: { 'zh-CN': '不限次', 'zh-TW': '不限次' },
    'General project consulting': { 'zh-CN': '通用项目咨询', 'zh-TW': '通用專案諮詢' },
    'Define project goals': { 'zh-CN': '确定项目目标', 'zh-TW': '確定專案目標' },
    'Define deliveries & KPIs': { 'zh-CN': '确定交付物与 KPI', 'zh-TW': '確定交付項目與 KPI' },
    'Establish schedule & milestones': { 'zh-CN': '制定进度与里程碑', 'zh-TW': '制定進度與里程碑' },
    'Risk management': { 'zh-CN': '风险管理', 'zh-TW': '風險管理' },
    'Resource management': { 'zh-CN': '资源管理', 'zh-TW': '資源管理' },
    'Budget management': { 'zh-CN': '预算管理', 'zh-TW': '預算管理' },
    'Generate project reports': { 'zh-CN': '生成项目报告', 'zh-TW': '產生專案報告' },
    'Generate project diagrams': { 'zh-CN': '生成项目图表', 'zh-TW': '產生專案圖表' },
    'SUPPORT AND MAINTENANCE (MONTHLY)': {
      'zh-CN': '支持与维护（按月）',
      'zh-TW': '支援與維護（按月）',
    },
    'One month of light Smartsheet support: maintenance, fixes, small updates, and help as needed.': {
      'zh-CN': '一个月的 Smartsheet 轻度支持：维护、修复、小幅更新，以及按需协助。',
      'zh-TW': '一個月的 Smartsheet 輕度支援：維護、修正、小幅更新，以及按需協助。',
    },
    'BUILDER RETAINER (MONTHLY)': { 'zh-CN': '搭建方留任（按月）', 'zh-TW': '建置方留任（按月）' },
    'One month of light Smartsheet development: workflows, reports, dashboards, and automations.': {
      'zh-CN': '一个月的 Smartsheet 轻度开发：工作流、报表、仪表板与自动化。',
      'zh-TW': '一個月的 Smartsheet 輕度開發：工作流程、報表、儀表板與自動化。',
    },
    'IMPLEMENTATION RETAINER (MONTHLY)': {
      'zh-CN': '实施方留任（按月）',
      'zh-TW': '實施方留任（按月）',
    },
    'One month of standard to medium build work: workflows, dashboards, automations, and rollout support.': {
      'zh-CN': '一个月的标准至中等规模搭建：工作流、仪表板、自动化与上线支持。',
      'zh-TW': '一個月的標準至中等規模建置：工作流程、儀表板、自動化與上線支援。',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'ABOUT US': { 'zh-CN': '关于我们', 'zh-TW': '關於我們' },
    'Making way for': { 'zh-CN': '为', 'zh-TW': '為' },
    breakthroughs: { 'zh-CN': '突破铺路', 'zh-TW': '突破鋪路' },
    "At Fiverr, we're connecting every business to the world's most skilled digital freelancers, in the simplest way possible.": {
      'zh-CN': '在 Fiverr，我们以尽可能简单的方式，把每一家企业与全球最优秀的数字自由职业者连接起来。',
      'zh-TW': '在 Fiverr，我們以盡可能簡單的方式，把每一家企業與全球最優秀的數位自由工作者連結起來。',
    },
    'Fiverr operates all over the world with freelancers and businesses spanning an estimated 160 countries. The company was founded in 2010, is headquartered in Tel Aviv, and has satellite offices in New York, London, Kyiv, Berlin, and Orlando.': {
      'zh-CN': 'Fiverr 的业务遍布全球，自由职业者与企业覆盖约 160 个国家。公司成立于 2010 年，总部位于特拉维夫，并在纽约、伦敦、基辅、柏林和奥兰多设有分部。',
      'zh-TW': 'Fiverr 的業務遍佈全球，自由工作者與企業覆蓋約 160 個國家。公司成立於 2010 年，總部位於特拉維夫，並在紐約、倫敦、基輔、柏林和奧蘭多設有分部。',
    },
    'Fiverr helps businesses use freelance to flex in a whole new way. Speeding up growth. Changing the game. Making way for breakthroughs.': {
      'zh-CN': 'Fiverr 帮助企业以全新方式灵活运用自由职业者：加快增长、改变格局，为突破铺路。',
      'zh-TW': 'Fiverr 幫助企業以全新方式靈活運用自由工作者：加快成長、改變格局，為突破鋪路。',
    },
    'Trusted by businesses worldwide, including': {
      'zh-CN': '深受全球企业信赖，其中包括',
      'zh-TW': '深受全球企業信賴，其中包括',
    },
    'Our solutions': { 'zh-CN': '我们的解决方案', 'zh-TW': '我們的解決方案' },
    'Today, Fiverr is a leading digital freelance solution on a global scale, providing you with access to high-quality, specialized, and diverse human talent on an AI-enhanced platform. You can find over 700 skills, ranging from AI to Programming, from Digital Marketing to Content Creation, from Video Editing to Architecture. We pride ourselves on being the best place to get the most value for your budget—whether you’re part of a startup or Fortune 500, whether you need help on a simple task or complex project.': {
      'zh-CN': '今天，Fiverr 已是全球领先的数字自由职业解决方案：在 AI 增强的平台上，为你提供高质量、专业且多样的人才。这里有 700 多项技能，从 AI 到编程，从数字营销到内容创作，从视频剪辑到建筑设计。无论你身处初创公司还是世界 500 强，无论要解决一个小任务还是一个复杂项目，我们都以「让预算产出最大价值」为傲。',
      'zh-TW': '今天，Fiverr 已是全球領先的數位自由工作解決方案：在 AI 增強的平台上，為你提供高品質、專業且多樣的人才。這裡有 700 多項技能，從 AI 到程式設計，從數位行銷到內容創作，從影片剪輯到建築設計。無論你身處新創公司還是世界 500 強，無論要解決一個小任務還是一個複雜專案，我們都以「讓預算產出最大價值」為傲。',
    },
    'An e-commerce jewelry brand founded by two sisters that powers their business with help from Fiverr 3D Product Designers, Web Developers and Graphic Designers.': {
      'zh-CN': '一对姐妹创立的电商珠宝品牌，依靠 Fiverr 上的 3D 产品设计师、Web 开发者和平面设计师支撑业务运转。',
      'zh-TW': '一對姊妹創立的電商珠寶品牌，依靠 Fiverr 上的 3D 產品設計師、Web 開發者和平面設計師支撐業務運轉。',
    },
    'A growing AI startup that utilizes Fiverr voiceover artists, translators and proofreaders to augment their projects for clients.': {
      'zh-CN': '一家成长中的 AI 初创公司，借助 Fiverr 的配音演员、译者和校对人员，为客户项目补足能力。',
      'zh-TW': '一家成長中的 AI 新創公司，藉助 Fiverr 的配音員、譯者和校對人員，為客戶專案補足能力。',
    },
    'An eyewear company that makes frames for diverse faces, Vontelle uses Fiverr freelancers for everything from 3D Product Design, Logo, Klaviyo Ecommerce Development, Email Marketing and more.': {
      'zh-CN': '一家为不同脸型设计镜框的眼镜公司，从 3D 产品设计、Logo、Klaviyo 电商开发到邮件营销，都用 Fiverr 上的自由职业者来完成。',
      'zh-TW': '一家為不同臉型設計鏡框的眼鏡公司，從 3D 產品設計、Logo、Klaviyo 電商開發到電子郵件行銷，都用 Fiverr 上的自由工作者來完成。',
    },
    'Fiverr Marketplace': { 'zh-CN': 'Fiverr 服务市场', 'zh-TW': 'Fiverr 服務市場' },
    'Businesses and people all over the world use Fiverr Marketplace to connect with skilled freelancers across 700+ categories, in the simplest way possible.': {
      'zh-CN': '世界各地的企业与个人都在使用 Fiverr 服务市场，以尽可能简单的方式，在 700 多个分类中找到熟练的自由职业者。',
      'zh-TW': '世界各地的企業與個人都在使用 Fiverr 服務市場，以盡可能簡單的方式，在 700 多個分類中找到熟練的自由工作者。',
    },
    'Our catalog is suitable for any project budget and helps you to quickly find the perfect freelancer who has the right skillset and can produce fast, but quality, work.': {
      'zh-CN': '我们的目录适配任何项目预算，帮你快速找到技能匹配、又能兼顾速度与质量的理想自由职业者。',
      'zh-TW': '我們的目錄適配任何專案預算，幫你快速找到技能匹配、又能兼顧速度與品質的理想自由工作者。',
    },
    'Fiverr Business Solutions': { 'zh-CN': 'Fiverr 企业解决方案', 'zh-TW': 'Fiverr 企業解決方案' },
    'Fiverr Business Solutions helps businesses bring in freelance partners quickly and manage them effectively with a product suite that meets any business need.': {
      'zh-CN': 'Fiverr 企业解决方案帮助企业快速引入自由职业伙伴，并通过满足各类业务需求的产品套件高效管理他们。',
      'zh-TW': 'Fiverr 企業解決方案幫助企業快速引入自由工作夥伴，並透過滿足各類業務需求的產品套件高效管理他們。',
    },
    'All of our solutions are built to empower businesses to utilize their freelance workforce as a strategic tool designed to accelerate growth.': {
      'zh-CN': '我们所有解决方案的目标，都是让企业把自由职业人才当作加速增长的战略工具来使用。',
      'zh-TW': '我們所有解決方案的目標，都是讓企業把自由工作人才當作加速成長的策略工具來使用。',
    },
    'Success Stories': { 'zh-CN': '成功案例', 'zh-TW': '成功案例' },
    'Watch the video': { 'zh-CN': '观看视频', 'zh-TW': '觀看影片' },
    'OUR MISSION': { 'zh-CN': '我们的使命', 'zh-TW': '我們的使命' },
    'Change how the world works together.': {
      'zh-CN': '改变世界协作的方式。',
      'zh-TW': '改變世界協作的方式。',
    },
    'OUR VALUES': { 'zh-CN': '我们的价值观', 'zh-TW': '我們的價值觀' },
    'Community first': { 'zh-CN': '社区优先', 'zh-TW': '社群優先' },
    'There’s no Fiverr without our community and employees.': {
      'zh-CN': '没有我们的社区与员工，就没有 Fiverr。',
      'zh-TW': '沒有我們的社群與員工，就沒有 Fiverr。',
    },
    Simplify: { 'zh-CN': '化繁为简', 'zh-TW': '化繁為簡' },
    'In a complex world, simplicity is powerful and refreshing.': {
      'zh-CN': '在复杂的世界里，简单本身就是一种力量，也让人耳目一新。',
      'zh-TW': '在複雜的世界裡，簡單本身就是一種力量，也讓人耳目一新。',
    },
    'Embrace change': { 'zh-CN': '拥抱变化', 'zh-TW': '擁抱變化' },
    'We dive into what’s new and harness it to make Fiverr better.': {
      'zh-CN': '我们积极投入新事物，并借它把 Fiverr 做得更好。',
      'zh-TW': '我們積極投入新事物，並藉它把 Fiverr 做得更好。',
    },
    'Get it done': { 'zh-CN': '说到做到', 'zh-TW': '說到做到' },
    'When we see an opportunity, we seize it- and see it through.': {
      'zh-CN': '看到机会就抓住，并且一路做到底。',
      'zh-TW': '看到機會就抓住，並且一路做到底。',
    },
    'Push limits': { 'zh-CN': '突破边界', 'zh-TW': '突破邊界' },
    'We challenge ourselves to think differently and go beyond what feels familiar.': {
      'zh-CN': '我们要求自己换一种思路，走出习以为常的范围。',
      'zh-TW': '我們要求自己換一種思路，走出習以為常的範圍。',
    },
    'Browse job openings at Fiverr': { 'zh-CN': '浏览 Fiverr 在招职位', 'zh-TW': '瀏覽 Fiverr 徵才職缺' },
    'How-to’s on Fiverr': { 'zh-CN': 'Fiverr 实用指南', 'zh-TW': 'Fiverr 實用指南' },
    'Discover more guides': { 'zh-CN': '发现更多指南', 'zh-TW': '發現更多指南' },
    'Our Social Impact': { 'zh-CN': '我们的社会影响', 'zh-TW': '我們的社會影響' },
    'By launching targeted programs and partnerships that empower underrepresented groups, Fiverr is boosting economic opportunities for freelancers and businesses.': {
      'zh-CN': '通过推出赋能弱势群体的专项计划与合作，Fiverr 正在为自由职业者与企业创造更多经济机会。',
      'zh-TW': '透過推出賦能弱勢族群的專項計畫與合作，Fiverr 正在為自由工作者與企業創造更多經濟機會。',
    },
    'By donating funds, volunteering employee time, and empowering nonprofits to leverage freelance talent, Fiverr is seeking to augment positive impact.': {
      'zh-CN': '通过捐款、员工志愿服务，以及帮助公益组织善用自由职业人才，Fiverr 致力于放大正向影响。',
      'zh-TW': '透過捐款、員工志願服務，以及幫助公益組織善用自由工作人才，Fiverr 致力於放大正向影響。',
    },
    'Our catalog is suitable for any project budget and helps you to quickly find the perfect freelancer who has the right skills for the job.': {
      'zh-CN': '我们的服务目录适配各种项目预算，帮你快速找到技能匹配的合适自由职业者。',
      'zh-TW': '我們的服務目錄適配各種專案預算，幫你快速找到技能匹配的合適自由工作者。',
    },
    'Are you a freelancer looking for work?': {
      'zh-CN': '你是自由职业者，正在寻找工作机会吗？',
      'zh-TW': '你是自由工作者，正在尋找工作機會嗎？',
    },
    'Are you a business needing help on a project?': {
      'zh-CN': '你是企业，正在为某个项目寻找帮手吗？',
      'zh-TW': '你是企業，正在為某個專案尋找幫手嗎？',
    },
    'Sign up today': { 'zh-CN': '立即注册', 'zh-TW': '立即註冊' },
    Community: { 'zh-CN': '社区', 'zh-TW': '社群' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Here are your steps to success, from finding a freelancer to deliveries at your virtual doorstep': {
      'zh-CN': '从找到合适的自由职业者，到交付直接送到你的线上门口，成功就这几步',
      'zh-TW': '從找到合適的自由工作者，到交付直接送到你的線上門口，成功就這幾步',
    },
    '4 simple steps to your success.': { 'zh-CN': '四步到位，直达成功。', 'zh-TW': '四步到位，直達成功。' },
    "Find a freelancer you like with the skills you need. Here's how to get started:": {
      'zh-CN': '找到你中意、技能又对口的自由职业者。可以这样开始：',
      'zh-TW': '找到你中意、技能又對口的自由工作者。可以這樣開始：',
    },
    'Browse & search': { 'zh-CN': '浏览与搜索', 'zh-TW': '瀏覽與搜尋' },
    'Explore services using categories, keywords, filters to find what you’re looking for.': {
      'zh-CN': '通过分类、关键词和筛选条件浏览服务，找到你需要的。',
      'zh-TW': '透過分類、關鍵字和篩選條件瀏覽服務，找到你需要的。',
    },
    'Get in touch': { 'zh-CN': '取得联系', 'zh-TW': '取得聯繫' },
    'Reach out to your preferred freelancers to discuss your project.': {
      'zh-CN': '联系中意的自由职业者，沟通你的项目。',
      'zh-TW': '聯繫中意的自由工作者，溝通你的專案。',
    },
    'Place your order': { 'zh-CN': '下单', 'zh-TW': '下單' },
    'Choose a Gig package or request a custom offer before providing your requirements.': {
      'zh-CN': '选择服务套餐或申请定制报价，然后再提交你的需求。',
      'zh-TW': '選擇服務方案或申請客製報價，然後再提交你的需求。',
    },
    'Review & approve': { 'zh-CN': '验收与确认', 'zh-TW': '驗收與確認' },
    'Receive the delivery and share your feedback with the community.': {
      'zh-CN': '收下交付成果，并把你的评价分享到社区。',
      'zh-TW': '收下交付成果，並把你的評價分享到社群。',
    },
    'Start a project': { 'zh-CN': '开始一个项目', 'zh-TW': '開始一個專案' },
    'TIPS TO THRIVE ON FIVERR': { 'zh-CN': '在 Fiverr 上做大做好的窍门', 'zh-TW': '在 Fiverr 上做大做好的訣竅' },
    'Perfecting your search process will save you time and effort—and we’ve got the perfect tips.': {
      'zh-CN': '把搜索流程理顺，能省下大量时间和精力——这里正好有几条实用建议。',
      'zh-TW': '把搜尋流程理順，能省下大量時間和精力——這裡正好有幾條實用建議。',
    },
    'Freelancer reviews': { 'zh-CN': '自由职业者评价', 'zh-TW': '自由工作者評價' },
    'Make the most of reviews and ratings to assess the quality of freelancers.': {
      'zh-CN': '借助评价与评分判断自由职业者的水平。',
      'zh-TW': '藉助評價與評分判斷自由工作者的水準。',
    },
    Portfolios: { 'zh-CN': '作品集', 'zh-TW': '作品集' },
    'Check out samples of previous work to get an idea of their style and capabilities.': {
      'zh-CN': '看看过往作品，了解对方的风格与能力。',
      'zh-TW': '看看過往作品，了解對方的風格與能力。',
    },
    Communication: { 'zh-CN': '沟通', 'zh-TW': '溝通' },
    'Message before ordering to align on project expectations and order with confidence.': {
      'zh-CN': '下单前先沟通，对齐项目预期，下单更放心。',
      'zh-TW': '下單前先溝通，對齊專案預期，下單更放心。',
    },
    'Custom offers': { 'zh-CN': '定制报价', 'zh-TW': '客製報價' },
    'Get a Gig tailored to your unique needs with a custom offer that fits your project.': {
      'zh-CN': '用贴合项目的定制报价，拿到为你单独定制的服务。',
      'zh-TW': '用貼合專案的客製報價，拿到為你單獨訂製的服務。',
    },
    'Order-enhancing Extras': { 'zh-CN': '增强型附加服务', 'zh-TW': '增強型附加服務' },
    'Review your package’s additional services, such as fast delivery or extra revisions.': {
      'zh-CN': '确认套餐里的附加服务，例如加急交付或额外修改。',
      'zh-TW': '確認方案裡的附加服務，例如加急交付或額外修改。',
    },
    'Fiverr’s app': { 'zh-CN': 'Fiverr 应用', 'zh-TW': 'Fiverr 應用' },
    'Download Fiverr’s mobile app to keep up the productivity from wherever you are.': {
      'zh-CN': '下载 Fiverr 移动应用，随时随地保持效率。',
      'zh-TW': '下載 Fiverr 行動應用，隨時隨地保持效率。',
    },
    Inspiration: { 'zh-CN': '灵感', 'zh-TW': '靈感' },
    'On the app, explore stunning works made on Fiverr to spark your next big idea.': {
      'zh-CN': '在应用里逛逛 Fiverr 上的精彩作品，为下一个想法找灵感。',
      'zh-TW': '在應用裡逛逛 Fiverr 上的精彩作品，為下一個想法找靈感。',
    },
    'TRUSTED BY MILLIONS OF SATISFIED CUSTOMERS': {
      'zh-CN': '数百万满意客户的共同选择',
      'zh-TW': '數百萬滿意客戶的共同選擇',
    },
    'Time frames & project prices are pre-set with Fiverr freelancers.': {
      'zh-CN': '工期与项目价格在自由职业者的服务里都是预先标明的。',
      'zh-TW': '工期與專案價格在自由工作者的服務裡都是預先標明的。',
    },
    'Payments are protected until your personal delivery approval.': {
      'zh-CN': '在你本人确认交付之前，款项始终受到保护。',
      'zh-TW': '在你本人確認交付之前，款項始終受到保護。',
    },
    '24/7 Customer Support is always available for your questions.': {
      'zh-CN': '客服 7×24 小时在线，随时解答你的问题。',
      'zh-TW': '客服 7×24 小時線上，隨時解答你的問題。',
    },
    'Take your first step, your way.': { 'zh-CN': '第一步，按你的方式走。', 'zh-TW': '第一步，按你的方式走。' },
    'You can find the right Gig by browsing our full catalog, submitting a brief, or starting with a consultation.': {
      'zh-CN': '你可以浏览完整目录、提交需求简报，或从一次咨询开始，找到合适的服务。',
      'zh-TW': '你可以瀏覽完整目錄、提交需求簡報，或從一次諮詢開始，找到合適的服務。',
    },
    'Search our catalog': { 'zh-CN': '搜索我们的目录', 'zh-TW': '搜尋我們的目錄' },
    'Explore 700+ services across different skills and industries, using filters to narrow your search.': {
      'zh-CN': '浏览跨技能、跨行业的 700 多项服务，用筛选条件缩小区间。',
      'zh-TW': '瀏覽跨技能、跨產業的 700 多項服務，用篩選條件縮小區間。',
    },
    'Browse by service →': { 'zh-CN': '按服务浏览 →', 'zh-TW': '依服務瀏覽 →' },
    'Get tailored offers': { 'zh-CN': '获取量身报价', 'zh-TW': '取得量身報價' },
    'Create a brief with help from AI and our algorithm will find you freelancers that fit your criteria': {
      'zh-CN': '在 AI 协助下写一份需求简报，我们的算法会为你匹配符合要求的自由职业者',
      'zh-TW': '在 AI 協助下寫一份需求簡報，我們的演算法會為你匹配符合要求的自由工作者',
    },
    'Post a project brief →': { 'zh-CN': '发布项目简报 →', 'zh-TW': '發布專案簡報 →' },
    'Schedule a consultation': { 'zh-CN': '预约咨询', 'zh-TW': '預約諮詢' },
    'Book a 1:1 meeting with a specialist to discuss your project, interview for an order, or figure out your next steps.': {
      'zh-CN': '与专家预约一对一会议，讨论项目、面试接单人选，或梳理下一步。',
      'zh-TW': '與專家預約一對一會議，討論專案、面試接單人選，或梳理下一步。',
    },
    'Start with a consultation →': { 'zh-CN': '从一次咨询开始 →', 'zh-TW': '從一次諮詢開始 →' },
    'START WITH SOME INSPIRATION': { 'zh-CN': '先从找灵感开始', 'zh-TW': '先從找靈感開始' },
    'Browse our most popular categories to find inspiration for your next project.': {
      'zh-CN': '逛逛最热门的分类，为下一个项目寻找灵感。',
      'zh-TW': '逛逛最熱門的分類，為下一個專案尋找靈感。',
    },
    'How can I trust sellers? Are there disclosures?': {
      'zh-CN': '我该怎么信任卖家？需要额外披露或签约吗？',
      'zh-TW': '我該怎麼信任賣家？需要額外揭露或簽約嗎？',
    },
    'Are there any safety measures I need to take with sellers (before and after placing my order)?': {
      'zh-CN': '与卖家打交道时（下单前后）我需要注意哪些安全事项？',
      'zh-TW': '與賣家打交道時（下單前後）我需要注意哪些安全事項？',
    },
    'What should I do if I have issues with a seller mid-order?': {
      'zh-CN': '订单进行中与卖家产生纠纷怎么办？',
      'zh-TW': '訂單進行中與賣家產生糾紛怎麼辦？',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Business, marketing, and branding guides': {
      'zh-CN': '商业、营销与品牌指南',
      'zh-TW': '商業、行銷與品牌指南',
    },
    'Everything you need to know to grow your business': {
      'zh-CN': '业务增长需要知道的一切',
      'zh-TW': '業務成長需要知道的一切',
    },
    'Practical online resources covering everything you need to know about digital marketing, video animation, writing and copywriting, programming and tech, graphics and design, and more!': {
      'zh-CN': '实用的在线资源，覆盖数字营销、视频动画、写作与文案、编程与技术、图形与设计等你需要了解的内容！',
      'zh-TW': '實用的線上資源，涵蓋數位行銷、影片動畫、寫作與文案、程式與技術、圖形與設計等你需要了解的內容！',
    },
    'Business guides': { 'zh-CN': '商业指南', 'zh-TW': '商業指南' },
    'Writing and copywriting guides': { 'zh-CN': '写作与文案指南', 'zh-TW': '寫作與文案指南' },
    'Cost Guides': { 'zh-CN': '费用指南', 'zh-TW': '費用指南' },
    'Digital marketing guides': { 'zh-CN': '数字营销指南', 'zh-TW': '數位行銷指南' },
    'Video animation guides': { 'zh-CN': '视频与动画指南', 'zh-TW': '影片與動畫指南' },
    'Programming and tech guides': { 'zh-CN': '编程与技术指南', 'zh-TW': '程式與技術指南' },
    'Graphics and design guides': { 'zh-CN': '图形与设计指南', 'zh-TW': '圖形與設計指南' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add(
    {},
    [
      {
        test: /^Results for (.+)$/,
        'zh-CN': '“$1”的搜索结果',
        'zh-TW': '「$1」的搜尋結果',
      },
      {
        test: /^Under (US\$|CN¥|\$)(\d[\d,]*)$/,
        'zh-CN': '$1$2 以下',
        'zh-TW': '$1$2 以下',
      },
    ],
  );
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Fiverr Success Spotlights': { 'zh-CN': 'Fiverr 成功聚光', 'zh-TW': 'Fiverr 成功聚光' },
    'Get inspired by businesses who have grown with Fiverr freelancers.': {
      'zh-CN': '看看这些借助 Fiverr 自由职业者成长起来的企业，从中获得启发。',
      'zh-TW': '看看這些藉助 Fiverr 自由工作者成長起來的企業，從中獲得啟發。',
    },
    'Discover Success Spotlights in your industry:': {
      'zh-CN': '按行业查看成功聚光：',
      'zh-TW': '依產業查看成功聚光：',
    },
    'e-Commerce': { 'zh-CN': '电商', 'zh-TW': '電商' },
    'Arts & Design': { 'zh-CN': '艺术与设计', 'zh-TW': '藝術與設計' },
    'Got a Fiverr success story to share?': {
      'zh-CN': '你有 Fiverr 上的成功故事想分享吗？',
      'zh-TW': '你有 Fiverr 上的成功故事想分享嗎？',
    },
    'Tell us all about it.': { 'zh-CN': '讲给我们听。', 'zh-TW': '講給我們聽。' },
    'Share your success': { 'zh-CN': '分享你的成功', 'zh-TW': '分享你的成功' },
    'PolyAI UK': { 'zh-CN': 'PolyAI（英国）', 'zh-TW': 'PolyAI（英國）' },
    'A growing AI startup that utilizes Fiverr voiceover artists, translators, and proofreaders to fast-track their projects for clients.': {
      'zh-CN': '一家成长中的 AI 初创公司，借助 Fiverr 的配音演员、译者和校对人员，加快为客户交付项目的速度。',
      'zh-TW': '一家成長中的 AI 新創公司，藉助 Fiverr 的配音員、譯者和校對人員，加快為客戶交付專案的速度。',
    },
    'Vontélle Eyewear USA': { 'zh-CN': 'Vontélle Eyewear（美国）', 'zh-TW': 'Vontélle Eyewear（美國）' },
    'An eyewear company that makes frames for diverse faces, Vontelle uses Fiverr freelancers for everything from 3D Product Design, Logo, Klaviyo e-Commerce Development, Email Marketing, and more.': {
      'zh-CN': '一家为不同脸型设计镜框的眼镜公司，从 3D 产品设计、Logo、Klaviyo 电商开发到邮件营销，都用 Fiverr 上的自由职业者来完成。',
      'zh-TW': '一家為不同臉型設計鏡框的眼鏡公司，從 3D 產品設計、Logo、Klaviyo 電商開發到電子郵件行銷，都用 Fiverr 上的自由工作者來完成。',
    },
    'Senia Modular Jewelry USA': { 'zh-CN': 'Senia Modular Jewelry（美国）', 'zh-TW': 'Senia Modular Jewelry（美國）' },
    'An e-Commerce jewelry brand founded by two sisters, powers their business with help from Fiverr 3D Product Designers, Web Developers, and Graphic Designers.': {
      'zh-CN': '一对姐妹创立的电商珠宝品牌，依靠 Fiverr 上的 3D 产品设计师、Web 开发者和平面设计师支撑业务运转。',
      'zh-TW': '一對姊妹創立的電商珠寶品牌，依靠 Fiverr 上的 3D 產品設計師、Web 開發者和平面設計師支撐業務運轉。',
    },
    'Project Alianza USA': { 'zh-CN': 'Project Alianza（美国）', 'zh-TW': 'Project Alianza（美國）' },
    'An NGO that teaches children in rural Central America how to read through in-person programs and learning apps, Project Alianza powers their organization with Fiverr voiceover artists, UX Designers and social content strategists who optimize their social presence to attract more donors.': {
      'zh-CN': '一家在中美洲农村通过线下项目与学习应用教孩子识字的公益组织，借助 Fiverr 的配音演员、UX 设计师和社媒内容策略师优化社交平台形象，吸引更多捐赠者。',
      'zh-TW': '一家在中美洲農村透過線下專案與學習應用教孩子識字的公益組織，藉助 Fiverr 的配音員、UX 設計師和社群內容策略師優化社群平台形象，吸引更多捐贈者。',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  ns.dictionary.add({
    'Checkout': { 'zh-CN': '结算', 'zh-TW': '結帳' },
    'Secure checkout': { 'zh-CN': '安全结算', 'zh-TW': '安全結帳' },
    'Payment': { 'zh-CN': '付款', 'zh-TW': '付款' },
    'Payment method': { 'zh-CN': '付款方式', 'zh-TW': '付款方式' },
    'Credit or debit card': { 'zh-CN': '信用卡或借记卡', 'zh-TW': '信用卡或簽帳金融卡' },
    'Credit card': { 'zh-CN': '信用卡', 'zh-TW': '信用卡' },
    'Debit card': { 'zh-CN': '借记卡', 'zh-TW': '簽帳金融卡' },
    'PayPal': { 'zh-CN': 'PayPal', 'zh-TW': 'PayPal' },
    'Payoneer': { 'zh-CN': 'Payoneer', 'zh-TW': 'Payoneer' },
    'Add new card': { 'zh-CN': '添加新卡', 'zh-TW': '新增卡片' },
    'Card number': { 'zh-CN': '卡号', 'zh-TW': '卡號' },
    'Expiration date': { 'zh-CN': '有效期', 'zh-TW': '有效期限' },
    'Security code': { 'zh-CN': '安全码', 'zh-TW': '安全碼' },
    'Name on card': { 'zh-CN': '持卡人姓名', 'zh-TW': '持卡人姓名' },
    'Billing address': { 'zh-CN': '账单地址', 'zh-TW': '帳單地址' },
    'Billing details': { 'zh-CN': '账单详情', 'zh-TW': '帳單詳情' },
    'Total due': { 'zh-CN': '应付总额', 'zh-TW': '應付總額' },
    'Place order': { 'zh-CN': '下单', 'zh-TW': '下單' },
    'Confirm and pay': { 'zh-CN': '确认并付款', 'zh-TW': '確認並付款' },
    'Pay now': { 'zh-CN': '立即付款', 'zh-TW': '立即付款' },
    'Promo code': { 'zh-CN': '优惠码', 'zh-TW': '優惠碼' },
    'Coupon code': { 'zh-CN': '优惠券代码', 'zh-TW': '優惠券代碼' },
    'Have a coupon?': { 'zh-CN': '有优惠券？', 'zh-TW': '有優惠券？' },
    'Secure payment': { 'zh-CN': '安全付款', 'zh-TW': '安全付款' },
    'Your payment is secure': { 'zh-CN': '你的付款是安全的', 'zh-TW': '你的付款是安全的' },
    'By placing your order, you agree to our': { 'zh-CN': '下单即表示你同意我们的', 'zh-TW': '下單即表示你同意我們的' },
    'Your order is protected': { 'zh-CN': '你的订单受到保障', 'zh-TW': '你的訂單受到保障' },
    'Payment successful': { 'zh-CN': '付款成功', 'zh-TW': '付款成功' },
    'Payment failed': { 'zh-CN': '付款失败', 'zh-TW': '付款失敗' },
    'Try a different payment method': { 'zh-CN': '尝试其他付款方式', 'zh-TW': '嘗試其他付款方式' },
    'Order confirmed': { 'zh-CN': '订单已确认', 'zh-TW': '訂單已確認' },
    'Add payment method': { 'zh-CN': '添加付款方式', 'zh-TW': '新增付款方式' },
    'Saved payment methods': { 'zh-CN': '已保存的付款方式', 'zh-TW': '已儲存的付款方式' },
    'Cardholder name': { 'zh-CN': '持卡人姓名', 'zh-TW': '持卡人姓名' },
    'ZIP code': { 'zh-CN': '邮政编码', 'zh-TW': '郵遞區號' },
    'Postal code': { 'zh-CN': '邮政编码', 'zh-TW': '郵遞區號' },
    'Address': { 'zh-CN': '地址', 'zh-TW': '地址' },
    'Address line 1': { 'zh-CN': '地址第一行', 'zh-TW': '地址第一行' },
    'Address line 2': { 'zh-CN': '地址第二行', 'zh-TW': '地址第二行' },
    'City': { 'zh-CN': '城市', 'zh-TW': '城市' },
    'State': { 'zh-CN': '州/省', 'zh-TW': '州/省' },
    'Phone number': { 'zh-CN': '电话号码', 'zh-TW': '電話號碼' },
    'Email address': { 'zh-CN': '电子邮箱', 'zh-TW': '電子郵件' },
    'Tax': { 'zh-CN': '税费', 'zh-TW': '稅費' },
    'VAT': { 'zh-CN': '增值税', 'zh-TW': '加值稅' },
    'Discount': { 'zh-CN': '折扣', 'zh-TW': '折扣' },
    'Grand total': { 'zh-CN': '总计', 'zh-TW': '總計' },
    'Billing Info': { 'zh-CN': '账单信息', 'zh-TW': '帳單資訊' },
    'Date range': { 'zh-CN': '日期范围', 'zh-TW': '日期範圍' },
    'Document': { 'zh-CN': '单据', 'zh-TW': '單據' },
    'Search by invoice or order number': { 'zh-CN': '按发票或订单号搜索', 'zh-TW': '依發票或訂單號搜尋' },
    'Date': { 'zh-CN': '日期', 'zh-TW': '日期' },
    'Service': { 'zh-CN': '服务', 'zh-TW': '服務' },
    'Order': { 'zh-CN': '订单', 'zh-TW': '訂單' },
    'No invoices yet...': { 'zh-CN': '还没有发票……', 'zh-TW': '還沒有發票……' },
    'Ready to place an order?': { 'zh-CN': '准备下单了吗？', 'zh-TW': '準備下單了嗎？' },
    'Make sure your billing info is up to date.': { 'zh-CN': '请确保你的账单信息是最新的。', 'zh-TW': '請確保你的帳單資訊是最新的。' },
    'Full name': { 'zh-CN': '姓名', 'zh-TW': '姓名' },
    'Company name': { 'zh-CN': '公司名称', 'zh-TW': '公司名稱' },
    'State/Region': { 'zh-CN': '州/省/地区', 'zh-TW': '州/省/地區' },
    'Street or POB': { 'zh-CN': '街道或邮政信箱', 'zh-TW': '街道或郵政信箱' },
    'Tax ID': { 'zh-CN': '税务识别号', 'zh-TW': '稅務識別號' },
    'Invoices': { 'zh-CN': '发票', 'zh-TW': '發票' },
    'You will find your invoices under the': { 'zh-CN': '你可以在', 'zh-TW': '你可以在' },
    'You will find your invoices under the Billing history tab.': { 'zh-CN': '你可以在账单历史标签页中找到发票。', 'zh-TW': '你可以在帳單歷史標籤頁中找到發票。' },
    'tab.': { 'zh-CN': '标签页。', 'zh-TW': '分頁。' },
    'I want to get invoices via email as well.': { 'zh-CN': '我还希望通过电子邮件接收发票。', 'zh-TW': '我還希望透過電子郵件接收發票。' },
    'Add a payment method': { 'zh-CN': '添加付款方式', 'zh-TW': '新增付款方式' },
    "Recurring payments are charged to your default payment method if you don't have enough available funds. You can change your default payment method at any time.": { 'zh-CN': '如果你的可用资金不足，定期付款会从默认付款方式扣款。你可以随时更改默认付款方式。', 'zh-TW': '如果你的可用資金不足，定期付款會從預設付款方式扣款。你可以隨時變更預設付款方式。' },
    'Available balance': { 'zh-CN': '可用余额', 'zh-TW': '可用餘額' },
    'Fiverr balance': { 'zh-CN': 'Fiverr 余额', 'zh-TW': 'Fiverr 餘額' },
    'Funds from canceled orders.': { 'zh-CN': '来自已取消订单的资金。', 'zh-TW': '來自已取消訂單的資金。' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  const patterns = [
    { test: /^(\d+)\s+seconds?\s+ago$/, 'zh-CN': '$1 秒前', 'zh-TW': '$1 秒前' },
    { test: /^(\d+)\s+minutes?\s+ago$/, 'zh-CN': '$1 分钟前', 'zh-TW': '$1 分鐘前' },
    { test: /^(\d+)\s+hours?\s+ago$/, 'zh-CN': '$1 小时前', 'zh-TW': '$1 小時前' },
    { test: /^(\d+)\s+days?\s+ago$/, 'zh-CN': '$1 天前', 'zh-TW': '$1 天前' },
    { test: /^(\d+)\s+weeks?\s+ago$/, 'zh-CN': '$1 周前', 'zh-TW': '$1 週前' },
    { test: /^(\d+)\s+months?\s+ago$/, 'zh-CN': '$1 个月前', 'zh-TW': '$1 個月前' },
    { test: /^(\d+)\s+years?\s+ago$/, 'zh-CN': '$1 年前', 'zh-TW': '$1 年前' },
    { test: /^an?\s+hour\s+ago$/, 'zh-CN': '1 小时前', 'zh-TW': '1 小時前' },
    { test: /^an?\s+day\s+ago$/, 'zh-CN': '1 天前', 'zh-TW': '1 天前' },
    { test: /^an?\s+week\s+ago$/, 'zh-CN': '1 周前', 'zh-TW': '1 週前' },
    { test: /^an?\s+month\s+ago$/, 'zh-CN': '1 个月前', 'zh-TW': '1 個月前' },
    { test: /^an?\s+year\s+ago$/, 'zh-CN': '1 年前', 'zh-TW': '1 年前' },
    { test: /^a few seconds ago$/, 'zh-CN': '刚刚', 'zh-TW': '剛剛' },
    { test: /^(\d+)-day delivery$/, 'zh-CN': '$1 天交付', 'zh-TW': '$1 天交付' },
    { test: /^(\d+)\s+days?\s+delivery$/, 'zh-CN': '$1 天交付', 'zh-TW': '$1 天交付' },
    { test: /^(\d+) Revisions?$/, 'zh-CN': '$1 次修改', 'zh-TW': '$1 次修改' },
    { test: /^(\d+) concepts? included$/, 'zh-CN': '包含 $1 个方案', 'zh-TW': '包含 $1 個方案' },
    { test: /^(\d+)\s+days?$/, 'zh-CN': '$1 天', 'zh-TW': '$1 天' },
    { test: /^(\d+)\s+weeks?$/, 'zh-CN': '$1 周', 'zh-TW': '$1 週' },
    { test: /^(\d+)\s+months?$/, 'zh-CN': '$1 个月', 'zh-TW': '$1 個月' },
    { test: /^(\d+)\s+hours?$/, 'zh-CN': '$1 小时', 'zh-TW': '$1 小時' },
    { test: /^(\d+) orders? in queue$/, 'zh-CN': '$1 个订单排队中', 'zh-TW': '$1 個訂單排隊中' },
    { test: /^([\d,]+)\+ results$/, 'zh-CN': '$1+ 个结果', 'zh-TW': '$1+ 個結果' },
    { test: /^([\d,]+) results$/, 'zh-CN': '$1 个结果', 'zh-TW': '$1 個結果' },
    { test: /^Showing ([\d,]+) results?\.$/, 'zh-CN': '显示 $1 条结果。', 'zh-TW': '顯示 $1 筆結果。' },
    { test: /^([\d,]+) reviews? for this Gig ([\d.]+)$/, 'zh-CN': '本服务共 $1 条评价 $2', 'zh-TW': '本服務共 $1 則評價 $2' },
    { test: /^([\d,]+) Reviews? ([\d.]+)$/, 'zh-CN': '$1 条评价 $2', 'zh-TW': '$1 則評價 $2' },
    { test: /^(\d+)-(\d+) out of ([\d,]+) Reviews$/, 'zh-CN': '第 $1-$2 条，共 $3 条评价', 'zh-TW': '第 $1-$2 則，共 $3 則評價' },
    { test: /^Only show reviews with files \(([\d,]+)\)$/, 'zh-CN': '仅显示带附件的评价（$1）', 'zh-TW': '僅顯示含附件的評價（$1）' },
    { test: /^(\d+) (?:person|people) found this review helpful\.?$/, 'zh-CN': '$1 人认为此评价有帮助。', 'zh-TW': '$1 人認為此評價有幫助。' },
    { test: /^(\d+) Stars?$/, 'zh-CN': '$1 星', 'zh-TW': '$1 星' },
    { test: /^Seller communication level ([\d.]+)$/, 'zh-CN': '卖家沟通水平 $1', 'zh-TW': '賣家溝通水準 $1' },
    { test: /^Quality of delivery ([\d.]+)$/, 'zh-CN': '交付质量 $1', 'zh-TW': '交付品質 $1' },
    { test: /^Value of delivery ([\d.]+)$/, 'zh-CN': '交付性价比 $1', 'zh-TW': '交付性價比 $1' },
    { test: /^([\d,]+) reviews?$/, 'zh-CN': '$1 条评价', 'zh-TW': '$1 則評價' },
    { test: /^Avg\. response time (\d+) hours?$/, 'zh-CN': '平均响应时间 $1 小时', 'zh-TW': '平均回應時間 $1 小時' },
    { test: /^Avg\. response time (\d+) minutes?$/, 'zh-CN': '平均响应时间 $1 分钟', 'zh-TW': '平均回應時間 $1 分鐘' },
    { test: /^Average response time:? (\d+) hours?$/, 'zh-CN': '平均响应时间：$1 小时', 'zh-TW': '平均回應時間：$1 小時' },
    { test: /^Average response time:? (\d+) minutes?$/, 'zh-CN': '平均响应时间：$1 分钟', 'zh-TW': '平均回應時間：$1 分鐘' },
    { test: /^Last delivery about (\d+) hours?(?: ago)?$/, 'zh-CN': '最近交付约 $1 小时前', 'zh-TW': '最近交付約 $1 小時前' },
    { test: /^Last delivery about (\d+) minutes?(?: ago)?$/, 'zh-CN': '最近交付约 $1 分钟前', 'zh-TW': '最近交付約 $1 分鐘前' },
    { test: /^Last delivery about (\d+) days?(?: ago)?$/, 'zh-CN': '最近交付约 $1 天前', 'zh-TW': '最近交付約 $1 天前' },
    { test: /^(\d+)[–-](\d+)\s+hours?\/week$/, 'zh-CN': '每周 $1–$2 小时', 'zh-TW': '每週 $1–$2 小時' },
    { test: /^(\d+)\s+hours?\/week$/, 'zh-CN': '每周 $1 小时', 'zh-TW': '每週 $1 小時' },
    { test: /^From\s+(US\$[\d,.]+)$/, 'zh-CN': '低至 $1', 'zh-TW': '低至 $1' },
    { test: /^From\s+((?:[A-Z]{1,3})?[¥$€£₹][\d,.]+)\/project$/, 'zh-CN': '低至 $1/项目', 'zh-TW': '低至 $1/專案' },
    { test: /^((?:[A-Z]{1,3})?[¥$€£₹][\d,.]+)\/project$/, 'zh-CN': '$1/项目', 'zh-TW': '$1/專案' },
    { test: /^Rated ([\d.]+)★ by ([\d,.]+[kKmM]?) clients?$/, 'zh-CN': '获得 $2 位客户 $1 星好评', 'zh-TW': '獲得 $2 位客戶 $1 星好評' },
    { test: /^Rated ([\d.]+)★ by ([\d,.]+[kKmM]?)$/, 'zh-CN': '获得 $2 位客户 $1 星好评', 'zh-TW': '獲得 $2 位客戶 $1 星好評' },
    { test: /^Over ([\d,.]+[kKmM]?) orders$/, 'zh-CN': '超过 $1 个订单', 'zh-TW': '超過 $1 個訂單' },
    { test: /^Clients from ([\d+]+) countries$/, 'zh-CN': '客户来自 $1 个国家', 'zh-TW': '客戶來自 $1 個國家' },
    { test: /^(\d+)\+ years? of experience$/, 'zh-CN': '$1+ 年经验', 'zh-TW': '$1+ 年經驗' },
    { test: /^(\d+)-employee agency$/, 'zh-CN': '$1 人代理机构', 'zh-TW': '$1 人代理機構' },
    { test: /^Become a Fiverr freelancer$/, 'zh-CN': '成为 Fiverr 自由职业者', 'zh-TW': '成為 Fiverr 自由工作者' },
    { test: /^\$(\d+)[–-]\$(\d+)\/hour$/, 'zh-CN': '每小时 $$$1–$$$2', 'zh-TW': '每小時 $$$1–$$$2' },
    { test: /^\+(\d+) Projects?$/, 'zh-CN': '+$1 个项目', 'zh-TW': '+$1 個專案' },
    { test: /^Show all \((\d+)\)$/, 'zh-CN': '显示全部（$1）', 'zh-TW': '顯示全部（$1）' },
    { test: /^Priority \((\d+)\)$/, 'zh-CN': '优先（$1）', 'zh-TW': '優先（$1）' },
    { test: /^(\d+) Active Gigs$/, 'zh-CN': '$1 个上架服务', 'zh-TW': '$1 個上架服務' },
    { test: /^Showing (\d+) projects?$/, 'zh-CN': '显示 $1 个项目', 'zh-TW': '顯示 $1 個專案' },
    { test: /^(\d+) \/ (\d+) max$/, 'zh-CN': '$1 / $2 上限', 'zh-TW': '$1 / $2 上限' },
    { test: /^Offer (\d+) Gigs on the Fiverr marketplace\.$/, 'zh-CN': '在 Fiverr 平台上提供 $1 个服务。', 'zh-TW': '在 Fiverr 平台上提供 $1 個服務。' },
    { test: /^Earned in January$/, 'zh-CN': '1 月收入', 'zh-TW': '1 月收入' },
    { test: /^Earned in February$/, 'zh-CN': '2 月收入', 'zh-TW': '2 月收入' },
    { test: /^Earned in March$/, 'zh-CN': '3 月收入', 'zh-TW': '3 月收入' },
    { test: /^Earned in April$/, 'zh-CN': '4 月收入', 'zh-TW': '4 月收入' },
    { test: /^Earned in May$/, 'zh-CN': '5 月收入', 'zh-TW': '5 月收入' },
    { test: /^Earned in June$/, 'zh-CN': '6 月收入', 'zh-TW': '6 月收入' },
    { test: /^Earned in July$/, 'zh-CN': '7 月收入', 'zh-TW': '7 月收入' },
    { test: /^Earned in August$/, 'zh-CN': '8 月收入', 'zh-TW': '8 月收入' },
    { test: /^Earned in September$/, 'zh-CN': '9 月收入', 'zh-TW': '9 月收入' },
    { test: /^Earned in October$/, 'zh-CN': '10 月收入', 'zh-TW': '10 月收入' },
    { test: /^Earned in November$/, 'zh-CN': '11 月收入', 'zh-TW': '11 月收入' },
    { test: /^Earned in December$/, 'zh-CN': '12 月收入', 'zh-TW': '12 月收入' },
    { test: /^Trusted by (.+)$/, 'zh-CN': '深受 $1 信赖', 'zh-TW': '深受 $1 信賴' },
    { test: /^Fiverr on (.+)$/, 'zh-CN': 'Fiverr 在 $1', 'zh-TW': 'Fiverr 在 $1' },
    { test: /^Get to know (.+)$/, 'zh-CN': '了解 $1', 'zh-TW': '了解 $1' },
    { test: /^Tell (.+) what you need\.$/, 'zh-CN': '告诉 $1 你的需求。', 'zh-TW': '告訴 $1 你的需求。' },
    { test: /^(.+) was selected by the Fiverr Pro team for their expertise\.$/, 'zh-CN': '$1 因专业能力入选 Fiverr Pro 团队。', 'zh-TW': '$1 因專業能力入選 Fiverr Pro 團隊。' },
    { test: /^(.+) tips from top-tier talent$/, 'zh-CN': '$1 资深人才建议', 'zh-TW': '$1 資深人才建議' },
    { test: /^Explore More (.+) Services$/, 'zh-CN': '探索更多 $1 服务', 'zh-TW': '探索更多 $1 服務' },
    { test: /^Hire freelancers related to (.+)$/, 'zh-CN': '雇佣与 $1 相关的自由职业者', 'zh-TW': '雇用與 $1 相關的自由工作者' },
    { test: /^(.+) FAQs$/, 'zh-CN': '$1 常见问题', 'zh-TW': '$1 常見問題' },
    { test: /^Guides related to (.+)$/, 'zh-CN': '与 $1 相关的指南', 'zh-TW': '與 $1 相關的指南' },
    { test: /^Average rating based on approx\. (.+) reviews in this category$/, 'zh-CN': '本分类平均评分，基于约 $1 条评价', 'zh-TW': '本分類平均評分，基於約 $1 則評價' },
    { test: /^Welcome back,\s*(.+?)[.!]?$/, 'zh-CN': '欢迎回来，$1。', 'zh-TW': '歡迎回來，$1。' },
    { test: /^Hi (.+?), what are you hiring for\?$/, 'zh-CN': '你好 $1，你今天想招聘什么？', 'zh-TW': '你好 $1，你今天想招聘什麼？' },
    { test: /^You['’]ve added ([\d.]+)% of your profile$/, 'zh-CN': '你的资料已完善 $1%', 'zh-TW': '你的資料已完善 $1%' },
    { test: /^([\d.]+)% of your profile$/, 'zh-CN': '$1% 的资料', 'zh-TW': '$1% 的資料' },
    { test: /^([\d,]+) freelancers?$/, 'zh-CN': '$1 位自由职业者', 'zh-TW': '$1 位自由工作者' },
    { test: /^(\d+)-person account$/, 'zh-CN': '$1 人账户', 'zh-TW': '$1 人帳戶' },
    { test: /^The account information linked to ([^\s,]+@[^\s,]+), including your order history and lists, will be part of a new team account\.$/, 'zh-CN': '关联到 $1 的账户信息（包括订单历史和列表）将成为新团队账户的一部分。', 'zh-TW': '關聯到 $1 的帳戶資訊（包括訂單歷史和清單）將成為新團隊帳戶的一部分。' },
    { test: /^(\d+)\/(\d+) characters$/, 'zh-CN': '$1/$2 个字符', 'zh-TW': '$1/$2 個字元' },
    { test: /^Experience: (\d+) Years?$/, 'zh-CN': '经验：$1 年', 'zh-TW': '經驗：$1 年' },
    { test: /^Continue \((.+)\)$/, 'zh-CN': '继续（$1）', 'zh-TW': '繼續（$1）' },
    { test: /^Response time:\s*(\d+)\s+hours?$/, 'zh-CN': '响应时间：$1 小时', 'zh-TW': '回應時間：$1 小時' },
    { test: /^Response time:\s*(\d+)\s+minutes?$/, 'zh-CN': '响应时间：$1 分钟', 'zh-TW': '回應時間：$1 分鐘' },
    { test: /^Response time:\s*(\d+)\s+days?$/, 'zh-CN': '响应时间：$1 天', 'zh-TW': '回應時間：$1 天' },
    { test: /^Response time:\s*within an hour$/i, 'zh-CN': '响应时间：1 小时内', 'zh-TW': '回應時間：1 小時內' },
    { test: /^Response time:\s*within a few hours$/i, 'zh-CN': '响应时间：几小时内', 'zh-TW': '回應時間：幾小時內' },
    { test: /^Avg\. response time:\s*(\d+)\s+hours?$/, 'zh-CN': '平均响应时间：$1 小时', 'zh-TW': '平均回應時間：$1 小時' },
    { test: /^Avg\. response time:\s*(\d+)\s+minutes?$/, 'zh-CN': '平均响应时间：$1 分钟', 'zh-TW': '平均回應時間：$1 分鐘' },
    { test: /^Avg\. response time:\s*(\d+)\s+days?$/, 'zh-CN': '平均响应时间：$1 天', 'zh-TW': '平均回應時間：$1 天' },
    { test: /^Based on (?:approx\.? )?([\d,]+) reviews?$/, 'zh-CN': '基于 $1 条评价', 'zh-TW': '基於 $1 則評價' },
    { test: /^Highly rated for (.+)$/, 'zh-CN': '在 $1 方面广受好评', 'zh-TW': '在 $1 方面廣受好評' },
  ];
  ns.dictionary.add(
    {
      'Just now': { 'zh-CN': '刚刚', 'zh-TW': '剛剛' },
    },
    patterns
  );
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  const cache = new Map(); // "源文本\0lang" -> 译文（仅缓存命中项）
  const CACHE_MAX = 5000; // 缓存上限，防止长时间浏览后无限增长
  let entriesIndex = null; // 规整化小写键 -> 词条对象
  let entriesVersion = -1; // 索引对应的 dictionary.version，词条热更新后自动重建
  const URL_RE = /^(?:https?:\/\/|www\.)\S+$/i;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const SYMBOL_OR_NUMBER_RE = /^[\d\s.,:;+\-–—%$€£¥/()]+$/;
  function normalizeLookup(text) {
    return dequote(text).toLowerCase();
  }
  function dequote(text) {
    return text
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[\u00a0\u2007\u202f]/g, ' ')
      .replace(/[\u200b-\u200d\ufeff]/g, '')
      .trim()
      .replace(/\s+/g, ' ');
  }
  function ensureEntriesIndex() {
    const version = ns.dictionary.version || 0;
    if (entriesIndex && entriesVersion === version) return;
    entriesIndex = new Map();
    const entries = ns.dictionary.entries || {};
    for (const src of Object.keys(entries)) {
      entriesIndex.set(normalizeLookup(src), entries[src]);
    }
    entriesVersion = version;
    cache.clear();
  }
  function monthNumber(name) {
    if (!name) return null;
    const key = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    return ns.dictionary.months[key] || ns.dictionary.monthsFull[key] || null;
  }
  function localizeDate(src) {
    let m = src.match(
      /^([A-Za-z]{3,9})\s+(\d{1,2}),\s+(\d{1,2}:\d{2})\s*[-–]\s*([A-Za-z]{3,9})\s+(\d{1,2}),\s+(\d{1,2}:\d{2})$/
    );
    if (m) {
      const a = monthNumber(m[1]);
      const b = monthNumber(m[4]);
      if (a && b) return `${a}月${m[2]}日 ${m[3]} - ${b}月${m[5]}日 ${m[6]}`;
      return null;
    }
    m = src.match(/^Member since ([A-Za-z]{3,9})\s+(\d{4})$/);
    if (m) {
      const mo = monthNumber(m[1]);
      return mo ? `${m[2]}年${mo}月加入` : null;
    }
    m = src.match(/^Joined in ([A-Za-z]{3,9})\s+(\d{4})$/);
    if (m) {
      const mo = monthNumber(m[1]);
      return mo ? `${m[2]}年${mo}月加入` : null;
    }
    m = src.match(/^([A-Za-z]{3,9})\s+(\d{4})$/);
    if (m) {
      const mo = monthNumber(m[1]);
      return mo ? `${m[2]}年${mo}月` : null;
    }
    m = src.match(/^([A-Za-z]{3,9})\s+(\d{1,2}),\s+(\d{4})$/);
    if (m) {
      const mo = monthNumber(m[1]);
      return mo ? `${m[3]}年${mo}月${m[2]}日` : null;
    }
    m = src.match(/^([A-Za-z]{3,9})\s+(\d{1,2}),\s+(\d{1,2}:\d{2})$/);
    if (m) {
      const mo = monthNumber(m[1]);
      return mo ? `${mo}月${m[2]}日 ${m[3]}` : null;
    }
    m = src.match(/^([A-Za-z]{3,9})\s+(\d{1,2})$/);
    if (m) {
      const mo = monthNumber(m[1]);
      return mo ? `${mo}月${m[2]}日` : null;
    }
    return null;
  }
  ns.translator = {
    apiProvider: null,
    translate(text, lang) {
      if (typeof text !== 'string' || !text || lang === 'en') return null;
      const src = text.trim().replace(/\s+/g, ' ');
      if (!src || src.length > ns.config.MAX_TEXT_LENGTH) return null;
      if (SYMBOL_OR_NUMBER_RE.test(src) || URL_RE.test(src) || EMAIL_RE.test(src)) return null;
      ensureEntriesIndex();
      const cacheKey = src + '\u0000' + lang;
      if (cache.has(cacheKey)) return cache.get(cacheKey);
      let result = null;
      let entry = entriesIndex.get(normalizeLookup(src));
      if (!entry) {
        const alt = /\.$/.test(src)
          ? src.slice(0, -1)
          : /[A-Za-z0-9)\]}'"”’]$/.test(src)
            ? src + '.'
            : null;
        if (alt) entry = entriesIndex.get(normalizeLookup(alt));
      }
      if (entry && entry[lang]) result = entry[lang];
      if (result === null) result = localizeDate(src);
      if (result === null) {
        const patterns = ns.dictionary.patterns || [];
        const flat = dequote(src);
        for (let i = 0; i < patterns.length; i++) {
          const p = patterns[i];
          const subject = p.test.test(src) ? src : p.test.test(flat) ? flat : null;
          if (subject === null) continue;
          const tpl = p[lang];
          if (!tpl) continue;
          const out = subject.replace(p.test, tpl);
          if (out !== subject) {
            result = out;
            break;
          }
        }
      }
      if (result !== null) {
        if (cache.size >= CACHE_MAX) {
          let drop = Math.floor(CACHE_MAX * 0.2);
          for (const k of cache.keys()) {
            cache.delete(k);
            if (--drop <= 0) break;
          }
        }
        cache.set(cacheKey, result);
      }
      return result;
    },
    async translateAsync(text, lang) {
      const sync = ns.translator.translate(text, lang);
      if (sync !== null) return sync;
      if (typeof ns.translator.apiProvider === 'function') {
        try {
          return await ns.translator.apiProvider(text, lang);
        } catch (e) {
          return null;
        }
      }
      return null;
    },
    clearCache() {
      cache.clear();
      entriesIndex = null;
      entriesVersion = -1;
    },
  };
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  const FORMAT_TAGS = new Set([
    'SPAN',
    'STRONG',
    'B',
    'EM',
    'I',
    'U',
    'SMALL',
    'MARK',
    'SUP',
    'SUB',
    'FONT',
  ]);
  const MARK_RE = /\{(\d+)(?::([^{}]*))?\}/g;
  const MAX_BLOCK_TEXT = 800; // 整块文案上限（Mira 长段落约 460 字符）
  const LINK_BLOCK_MIN_TEXT = 60; // 含链接长句的下限：未命中时整块跳过，不做逐节点翻译
  const records = new Map(); // block -> { nodes, out }，用于关闭开关时还原原始结构
  const written = new WeakSet(); // 由本模块写入的文本节点，不再参与逐节点翻译
  function textOf(block) {
    return (block.textContent || '').replace(/\s+/g, ' ').trim();
  }
  function compose(block) {
    const slots = [];
    let key = '';
    let ok = true;
    const walk = (parent) => {
      for (const child of parent.childNodes) {
        if (child.nodeType === Node.TEXT_NODE) {
          key += child.nodeValue;
          continue;
        }
        if (child.nodeType !== Node.ELEMENT_NODE) continue;
        const tag = child.tagName;
        if (tag === 'A') {
          key += `{${slots.length}}`;
          slots.push(child);
        } else if (tag === 'BR') {
          key += ' ';
        } else if (FORMAT_TAGS.has(tag)) {
          walk(child);
        } else {
          ok = false;
          return;
        }
        if (!ok) return;
      }
    };
    walk(block);
    if (!ok) return null;
    return { key: key.replace(/\s+/g, ' ').trim(), slots };
  }
  function hostOf(node) {
    let block = node.parentElement;
    if (!block) return null;
    while (block && (FORMAT_TAGS.has(block.tagName) || block.tagName === 'A')) {
      block = block.parentElement;
    }
    if (!block || block === document.body || block === document.documentElement) return null;
    if (block.childNodes.length < 2) return null; // 单节点块由常规逐节点通道处理
    if (block.querySelector('button,input,select,textarea,label,[role="button"]')) return null;
    return block;
  }
  function markWritten(block) {
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) written.add(node);
  }
  function apply(block, template, slots) {
    const names = Array.from(block.childNodes, (child) => child.cloneNode(true));
    const parts = [];
    let last = 0;
    let m;
    MARK_RE.lastIndex = 0;
    while ((m = MARK_RE.exec(template))) {
      if (m.index > last) parts.push(document.createTextNode(template.slice(last, m.index)));
      const slot = slots[Number(m[1])];
      if (slot) {
        if (m[2] != null) slot.textContent = m[2]; // 模板可覆盖链接文案
        parts.push(slot);
      }
      last = m.index + m[0].length;
    }
    if (last < template.length) parts.push(document.createTextNode(template.slice(last)));
    block.replaceChildren(...parts);
    records.set(block, { nodes: names, out: textOf(block) });
    markWritten(block);
  }
  function restore() {
    for (const [block, rec] of records) {
      if (block.isConnected && textOf(block) === rec.out) block.replaceChildren(...rec.nodes);
    }
    records.clear();
  }
  ns.scannerInline = {
    textOf,
    compose,
    hostOf,
    apply,
    restore,
    isWritten: (node) => written.has(node),
    LINK_BLOCK_MIN_TEXT,
    MAX_BLOCK_TEXT,
  };
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  const SKIP = ns.config.SKIP_SELECTORS;
  let skipSelector = ''; // 惰性拼接并缓存，避免每个文本节点重复 join
  let skipSelectorNoSelect = ''; // 同上，但排除 select（供 option 文案例外使用）
  ns.scanner = {
    enabled: false,
    lang: ns.config.DEFAULT_LANG,
    originals: new WeakMap(), // Text 节点 -> { src, out }（用于还原与识别外部更新）
    selfWrites: new WeakMap(), // 节点 -> 最近一次脚本写入值，用于过滤自身 Mutation 记录
    _markWrite(node, key, value) {
      let rec = ns.scanner.selfWrites.get(node);
      if (!rec) {
        rec = Object.create(null);
        ns.scanner.selfWrites.set(node, rec);
      }
      rec[key] = value;
    },
    _isSkipped(node) {
      const el = node.parentElement;
      if (!el) return true;
      if (!skipSelector) skipSelector = SKIP.join(',');
      if (el.tagName === 'OPTION') {
        if (!skipSelectorNoSelect) {
          skipSelectorNoSelect = SKIP.filter((s) => s !== 'select').join(',');
        }
        return !!el.closest(skipSelectorNoSelect);
      }
      return !!el.closest(skipSelector);
    },
    _isTranslatable(node) {
      if (node.nodeType !== Node.TEXT_NODE) return false;
      const v = node.nodeValue;
      if (!v || !v.trim()) return false;
      if (v.trim().length > ns.config.MAX_TEXT_LENGTH) return false;
      if (ns.scanner._isSkipped(node)) return false;
      return true;
    },
    translateNode(node) {
      if (!ns.scanner._isTranslatable(node)) return;
      if (ns.scannerInline.isWritten(node)) return; // 整块写入的译文不再逐节点改写
      const original = node.nodeValue;
      const prev = ns.scanner.originals.get(node);
      if (prev && original === prev.out) return; // 仍是本脚本写入的译文，避免回环
      if (prev) ns.scanner.originals.delete(node); // 页面已改写，丢弃旧映射
      const trimmed = original.trim();
      const idx = original.indexOf(trimmed);
      const leading = original.slice(0, idx);
      const trailing = original.slice(idx + trimmed.length);
      const block = ns.scannerInline.hostOf(node);
      if (block) {
        const info = ns.scannerInline.compose(block);
        if (info && info.key.length <= ns.scannerInline.MAX_BLOCK_TEXT) {
          if (info.key !== trimmed) {
            const blockOut = ns.translator.translate(info.key, ns.scanner.lang);
            const marks = blockOut ? blockOut.match(/\{\d+(?::[^{}]*)?\}/g) || [] : [];
            const keepsLinks = info.slots.length === 0 || marks.length === info.slots.length;
            if (blockOut !== null && blockOut !== info.key && keepsLinks) {
              ns.scannerInline.apply(block, blockOut, info.slots);
              return;
            }
          }
          if (info.slots.length > 0 && info.key.length >= ns.scannerInline.LINK_BLOCK_MIN_TEXT) return;
        }
      }
      const translated = ns.translator.translate(trimmed, ns.scanner.lang);
      if (translated === null || translated === trimmed) return;
      const output = leading + translated + trailing;
      ns.scanner.originals.set(node, { src: original, out: output });
      node.nodeValue = output;
      ns.scanner._markWrite(node, '#text', output);
    },
    restoreNode(node) {
      const rec = ns.scanner.originals.get(node);
      if (!rec) return;
      if (node.nodeValue === rec.out) {
        node.nodeValue = rec.src;
        ns.scanner._markWrite(node, '#text', rec.src);
      }
      ns.scanner.originals.delete(node);
    },
    translateSubtree(root) {
      if (!root || !ns.scanner.enabled) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) =>
          ns.scanner._isTranslatable(node)
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_REJECT,
      });
      const nodes = [];
      let node;
      while ((node = walker.nextNode())) nodes.push(node);
      for (const item of nodes) ns.scanner.translateNode(item);
    },
    restoreSubtree(root) {
      if (!root) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) ns.scanner.restoreNode(node);
    },
    translateAll() {
      if (!ns.scanner.enabled || !document.body) return;
      ns.scanner.translateSubtree(document.body);
      ns.scanner.translateAttrs(document.body);
    },
    restoreAll() {
      if (!document.body) return;
      ns.scannerInline.restore(); // 先还原被整块替换的行内拆分句子
      ns.scanner.restoreSubtree(document.body);
      ns.scanner.restoreAttrs(document.body);
    },
    applyState(state) {
      const enabled = !!state.enabled;
      const lang = state.lang || ns.config.DEFAULT_LANG;
      ns.scanner.restoreAll();
      if (ns.scanner._clearPending) ns.scanner._clearPending(); // 旧语言下的待处理节点已失效
      ns.scanner.enabled = enabled;
      ns.scanner.lang = lang;
      if (enabled) ns.scanner.translateAll();
    },
  };
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  const ATTRS = ns.config.ATTRS;
  const ATTR_SKIP = 'code,pre,script,style,svg,math,[contenteditable="true"],[data-fc-skip]';
  ns.scanner.attrOriginals = new WeakMap();
  function translateEl(el) {
    let store = ns.scanner.attrOriginals.get(el);
    for (const attr of ATTRS) {
      const value = el.getAttribute(attr);
      const rec = store && store[attr];
      if (rec && value === rec.out) continue; // 仍是本脚本写入的译文
      if (rec) {
        delete store[attr]; // 页面已改写，丢弃旧映射
        if (!Object.keys(store).length) store = null;
      }
      if (!value) continue;
      const trimmed = value.trim();
      if (!trimmed || trimmed.length > ns.config.MAX_TEXT_LENGTH) continue;
      const translated = ns.translator.translate(trimmed, ns.scanner.lang);
      if (translated === null || translated === trimmed) continue;
      const idx = value.indexOf(trimmed);
      const out = value.slice(0, idx) + translated + value.slice(idx + trimmed.length);
      if (!store) store = {};
      store[attr] = { src: value, out };
      el.setAttribute(attr, out);
      ns.scanner._markWrite(el, attr, out);
    }
    if (store) ns.scanner.attrOriginals.set(el, store);
    else ns.scanner.attrOriginals.delete(el);
  }
  ns.scanner.translateAttrs = function (root) {
    if (!root || !ns.scanner.enabled) return;
    const panelHost = ns.panel && ns.panel._host;
    const allowed = (el) => {
      if (panelHost && panelHost.contains(el)) return false;
      return !el.closest(ATTR_SKIP);
    };
    if (root.nodeType === 1 && allowed(root)) translateEl(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (el) => (allowed(el) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    });
    let el;
    while ((el = walker.nextNode())) translateEl(el);
  };
  ns.scanner.restoreAttrs = function (root) {
    if (!root) return;
    const restoreEl = (el) => {
      const store = ns.scanner.attrOriginals.get(el);
      if (!store) return;
      for (const attr of Object.keys(store)) {
        if (el.getAttribute(attr) === store[attr].out) {
          el.setAttribute(attr, store[attr].src);
          ns.scanner._markWrite(el, attr, store[attr].src);
        }
      }
      ns.scanner.attrOriginals.delete(el);
    };
    if (root.nodeType === 1) restoreEl(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
    let el;
    while ((el = walker.nextNode())) restoreEl(el);
  };
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  const s = ns.scanner;
  const ATTR_FILTER = ns.config.ATTRS;
  const DEBOUNCE = ns.config.OBSERVE_DEBOUNCE_MS;
  s._observer = null;
  s._timer = null;
  s._pending = new Set();
  s._body = null;
  function inBody(node) {
    const body = document.body;
    if (!body || !node) return false;
    return node === body || body.contains(node);
  }
  function clearPending() {
    s._pending.clear();
  }
  function consumeSelfWrite(target, type, attr) {
    const rec = s.selfWrites.get(target);
    if (!rec) return false;
    const key = type === 'characterData' ? '#text' : attr;
    if (!Object.prototype.hasOwnProperty.call(rec, key)) return false;
    const current = type === 'characterData' ? target.nodeValue : target.getAttribute(attr);
    if (current !== rec[key]) return false;
    delete rec[key];
    if (!Object.keys(rec).length) s.selfWrites.delete(target);
    return true;
  }
  function start() {
    if (s._observer || !document.body) return;
    s._body = document.body;
    s._observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'characterData') {
          if (consumeSelfWrite(r.target, 'characterData')) continue;
          if (inBody(r.target)) s._pending.add(r.target);
        } else if (r.type === 'attributes') {
          if (consumeSelfWrite(r.target, 'attributes', r.attributeName)) continue;
          if (inBody(r.target)) s._pending.add(r.target);
        } else if (r.type === 'childList') {
          for (const n of r.addedNodes) {
            if (inBody(n)) s._pending.add(n);
          }
        }
      }
      if (s._timer) clearTimeout(s._timer);
      s._timer = setTimeout(flush, DEBOUNCE);
    });
    s._observer.observe(document.documentElement || document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTR_FILTER,
    });
  }
  function flush() {
    s._timer = null;
    if (!s.enabled || !document.body) {
      clearPending();
      return;
    }
    if (s._body !== document.body) {
      stop();
      start();
      if (ns.panel && typeof ns.panel.ensureMounted === 'function') {
        ns.panel.ensureMounted();
      }
      s.translateAll();
      return;
    }
    const pending = s._pending;
    s._pending = new Set();
    for (const node of pending) {
      try {
        if (node.nodeType === Node.TEXT_NODE) s.translateNode(node);
        else {
          s.translateSubtree(node);
          s.translateAttrs(node);
        }
      } catch (e) {
      }
    }
  }
  function stop() {
    if (s._observer) {
      s._observer.disconnect();
      s._observer = null;
    }
    if (s._timer) {
      clearTimeout(s._timer);
      s._timer = null;
    }
    clearPending();
    s._body = null;
  }
  function rescan() {
    if (!document.body) return;
    if (s._body !== document.body) {
      stop();
      start();
      if (ns.panel && typeof ns.panel.ensureMounted === 'function') {
        ns.panel.ensureMounted();
      }
    }
    s.translateAll();
  }
  s.start = start;
  s.stop = stop;
  s.rescan = rescan;
  s._flush = flush;
  s._clearPending = clearPending;
})((window.FiverrCN = window.FiverrCN || {}));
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
      }
    },
  };
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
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
((ns) => {
  'use strict';
  const M = 8; // 距视口边缘的最小间距
  let cleanup = null; // 当前面板的事件清理函数；非空时 attach 幂等
  let resizeTimer = null;
  function clamp(host) {
    if (!host.style.left) return;
    const w = host.offsetWidth;
    const h = host.offsetHeight;
    const maxX = Math.max(M, window.innerWidth - w - M);
    const maxY = Math.max(M, window.innerHeight - h - M);
    const x = Math.min(Math.max(M, parseFloat(host.style.left) || M), maxX);
    const y = Math.min(Math.max(M, parseFloat(host.style.top) || M), maxY);
    host.style.left = x + 'px';
    host.style.top = y + 'px';
  }
  function savePos(host) {
    const s = ns.panel.getState();
    if (!s) return;
    const r = host.getBoundingClientRect();
    s.pos = { x: Math.round(r.left), y: Math.round(r.top) };
    ns.panelStore.save(s);
  }
  function detach() {
    if (!cleanup) return;
    const fn = cleanup;
    cleanup = null;
    fn();
  }
  ns.panelMove = {
    clamp,
    savePos,
    detach,
    applyPos(host, pos) {
      if (!pos) return;
      host.style.right = 'auto';
      host.style.bottom = 'auto';
      host.style.left = pos.x + 'px';
      host.style.top = pos.y + 'px';
      clamp(host);
    },
    attach(host, handle) {
      if (cleanup) return;
      let sx = 0;
      let sy = 0;
      let ox = 0;
      let oy = 0;
      let on = false;
      const down = (e) => {
        if (e.button !== 0 || !e.target || typeof e.target.closest !== 'function') return;
        if (e.target.closest('button,input,label')) return;
        const r = host.getBoundingClientRect();
        host.style.right = 'auto';
        host.style.bottom = 'auto';
        host.style.left = r.left + 'px';
        host.style.top = r.top + 'px';
        sx = e.clientX;
        sy = e.clientY;
        ox = r.left;
        oy = r.top;
        on = true;
        handle.style.cursor = 'grabbing';
        e.preventDefault();
      };
      const move = (e) => {
        if (!on) return;
        host.style.left = ox + e.clientX - sx + 'px';
        host.style.top = oy + e.clientY - sy + 'px';
        clamp(host);
      };
      const up = () => {
        if (!on) return;
        on = false;
        handle.style.cursor = 'grab';
        savePos(host);
      };
      const onResize = () => {
        clamp(host);
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => savePos(host), 200); // 连续改变窗口时只落盘一次
      };
      handle.addEventListener('pointerdown', down);
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
      window.addEventListener('resize', onResize);
      cleanup = () => {
        handle.removeEventListener('pointerdown', down);
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        window.removeEventListener('resize', onResize);
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = null;
      };
    },
  };
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  const ID = ns.panelIds;
  const CSS = ns.panelStyle;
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
    init() {
      if (!document.body) return;
      if (!ns.panel._state) ns.panel._state = ns.panelStore.load();
      ns.panel.ensureMounted();
      ns.panel.apply(ns.panel._state);
    },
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
    setState(s) {
      ns.panel._state = s;
      ns.panelStore.save(s);
      ns.panel.apply(s);
    },
    setPrefs(patch) {
      const s = ns.panel.getState();
      Object.assign(s, patch);
      ns.panelStore.save(s);
      ns.panel._applyUi(s);
    },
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
((ns) => {
  'use strict';
  const MAX_BOOT_RETRIES = 50; // body 最多等待 5 秒，避免异常页面无限定时器
  const CHALLENGE_RE = /ERRCODE PX|HUMAN CHALLENGE/i;
  function isChallengePage() {
    if (document.title === ns.config.CHALLENGE_TITLE) return true;
    if (CHALLENGE_RE.test(document.title)) return true;
    const body = document.body;
    if (!body) return false;
    const text = (body.innerText || body.textContent || '').slice(0, 4000);
    return CHALLENGE_RE.test(text);
  }
  function boot(attempt) {
    const tries = Number.isInteger(attempt) ? attempt : 0;
    if (!document.body) {
      if (tries >= MAX_BOOT_RETRIES) return;
      setTimeout(() => boot(tries + 1), 100);
      return;
    }
    if (isChallengePage()) return;
    ns.panel.init();
    ns.scanner.start();
    ns.scanner.translateAll();
  }
  ns.main = { boot: () => boot(0), isChallengePage };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => boot(0), { once: true });
  } else {
    boot(0);
  }
})((window.FiverrCN = window.FiverrCN || {}));
