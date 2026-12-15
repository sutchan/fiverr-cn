// ==UserScript==
// @name         Fiverr 中文翻译
// @namespace    https://github.com/sutchan/fiverr-cn
// @homepageURL  https://github.com/sutchan/fiverr-cn
// @downloadURL  https://github.com/sutchan/fiverr-cn/releases/latest/download/fiverr-cn.user.js
// @updateURL    https://github.com/sutchan/fiverr-cn/releases/latest/download/fiverr-cn.user.js
// @version      0.1.0
// @description  将 fiverr.com 的英文界面实时翻译为中文（支持简体/繁体/英文切换，可开关）
// @author       sutchan
// @license      MIT
// @match        https://www.fiverr.com/*
// @match        https://fiverr.com/*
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
      for (const key of Object.keys(entries || {})) {
        if (BLOCKED_KEYS.has(key)) continue;
        Object.defineProperty(target, key, {
          value: entries[key],
          enumerable: true,
          configurable: true,
          writable: true,
        });
      }
      if (patterns && patterns.length) {
        ns.dictionary.patterns.push(...patterns);
      }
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
    'Approved': { 'zh-CN': '已认证', 'zh-TW': '已認證' },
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
    { test: /^(\d+) orders? in queue$/, 'zh-CN': '$1 个订单排队中', 'zh-TW': '$1 個訂單排隊中' },
    { test: /^([\d,]+)\+ results$/, 'zh-CN': '$1+ 个结果', 'zh-TW': '$1+ 個結果' },
    { test: /^([\d,]+) results$/, 'zh-CN': '$1 个结果', 'zh-TW': '$1 個結果' },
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
    { test: /^Show all \((\d+)\)$/, 'zh-CN': '显示全部（$1）', 'zh-TW': '顯示全部（$1）' },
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
  function normalizeLookup(text) {
    return text
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[\u00a0\u2007\u202f]/g, ' ')
      .replace(/[\u200b-\u200d\ufeff]/g, '')
      .toLowerCase();
  }
  function ensureEntriesIndex() {
    if (entriesIndex) return;
    entriesIndex = new Map();
    const entries = ns.dictionary.entries || {};
    for (const src of Object.keys(entries)) {
      entriesIndex.set(normalizeLookup(src), entries[src]);
    }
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
      if (!text || lang === 'en') return null;
      const src = text.trim().replace(/\s+/g, ' ');
      if (!src || src.length > ns.config.MAX_TEXT_LENGTH) return null;
      const cacheKey = src + '\u0000' + lang;
      if (cache.has(cacheKey)) return cache.get(cacheKey);
      let result = null;
      ensureEntriesIndex();
      const entry = entriesIndex.get(normalizeLookup(src));
      if (entry && entry[lang]) result = entry[lang];
      if (result === null) result = localizeDate(src);
      if (result === null) {
        const patterns = ns.dictionary.patterns || [];
        for (let i = 0; i < patterns.length; i++) {
          const p = patterns[i];
          if (!p.test.test(src)) continue;
          const tpl = p[lang];
          if (!tpl) continue;
          const out = src.replace(p.test, tpl);
          if (out !== src) {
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
    },
  };
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  const SKIP = ns.config.SKIP_SELECTORS;
  let skipSelector = ''; // 惰性拼接并缓存，避免每个文本节点重复 join
  let skipSelectorNoSelect = ''; // 同上，但排除 select（供 option 文案例外使用）
  const ATTR_FILTER = ns.config.ATTRS;
  ns.scanner = {
    enabled: false,
    lang: ns.config.DEFAULT_LANG,
    originals: new WeakMap(), // Text 节点 -> { src, out }（用于还原与识别外部更新）
    _observer: null,
    _timer: null,
    _pending: new Set(),
    _body: null,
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
      const original = node.nodeValue;
      const prev = ns.scanner.originals.get(node);
      if (prev && original === prev.out) return; // 仍是本脚本写入的译文，避免回环
      if (prev) ns.scanner.originals.delete(node); // 页面已改写，丢弃旧映射
      const trimmed = original.trim();
      const idx = original.indexOf(trimmed);
      const leading = original.slice(0, idx);
      const trailing = original.slice(idx + trimmed.length);
      const translated = ns.translator.translate(trimmed, ns.scanner.lang);
      if (translated === null || translated === trimmed) return;
      const output = leading + translated + trailing;
      ns.scanner.originals.set(node, { src: original, out: output });
      node.nodeValue = output;
    },
    restoreNode(node) {
      const rec = ns.scanner.originals.get(node);
      if (!rec) return;
      if (node.nodeValue === rec.out) node.nodeValue = rec.src;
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
      let node;
      while ((node = walker.nextNode())) ns.scanner.translateNode(node);
    },
    restoreSubtree(root) {
      if (!root) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) ns.scanner.restoreNode(node);
    },
    translateAll() {
      if (!document.body) return;
      ns.scanner.translateSubtree(document.body);
      ns.scanner.translateAttrs(document.body);
    },
    restoreAll() {
      if (!document.body) return;
      ns.scanner.restoreSubtree(document.body);
      ns.scanner.restoreAttrs(document.body);
    },
    applyState(state) {
      const enabled = !!state.enabled;
      const lang = state.lang || ns.config.DEFAULT_LANG;
      ns.scanner.restoreAll();
      ns.scanner._pending.clear(); // 旧语言下的待处理节点已失效
      ns.scanner.enabled = enabled;
      ns.scanner.lang = lang;
      if (enabled) ns.scanner.translateAll();
    },
    start() {
      if (ns.scanner._observer) return;
      ns.scanner._body = document.body;
      ns.scanner._observer = new MutationObserver((records) => {
        for (const r of records) {
          if (r.type === 'characterData') ns.scanner._pending.add(r.target);
          else if (r.type === 'attributes') ns.scanner._pending.add(r.target);
          else if (r.type === 'childList') {
            for (const n of r.addedNodes) ns.scanner._pending.add(n);
          }
        }
        if (ns.scanner._timer) clearTimeout(ns.scanner._timer);
        ns.scanner._timer = setTimeout(
          ns.scanner._flush,
          ns.config.OBSERVE_DEBOUNCE_MS
        );
      });
      ns.scanner._observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ATTR_FILTER,
      });
    },
    _flush() {
      ns.scanner._timer = null;
      if (!ns.scanner.enabled) {
        ns.scanner._pending.clear();
        return;
      }
      if (document.body && ns.scanner._body !== document.body) {
        ns.scanner.stop();
        ns.scanner.start();
        ns.scanner.translateAll();
        return;
      }
      for (const node of ns.scanner._pending) {
        if (node.nodeType === Node.TEXT_NODE) ns.scanner.translateNode(node);
        else {
          ns.scanner.translateSubtree(node);
          ns.scanner.translateAttrs(node);
        }
      }
      ns.scanner._pending.clear();
    },
    stop() {
      if (ns.scanner._observer) {
        ns.scanner._observer.disconnect();
        ns.scanner._observer = null;
      }
      if (ns.scanner._timer) {
        clearTimeout(ns.scanner._timer);
        ns.scanner._timer = null;
      }
      ns.scanner._pending.clear();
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
  ns.panelStyle = {
    host: 'position:fixed;right:16px;bottom:16px;box-sizing:border-box;width:236px;max-width:calc(100vw - 16px);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:12px;color:#e8e8e8;background:#111;border:1px solid #2c2c2c;border-radius:12px;box-shadow:0 10px 32px rgba(0,0,0,.42);padding:10px 10px 11px;display:flex;flex-direction:column;gap:9px',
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
    note: 'font-size:10px;line-height:1.4;color:#6f6f6f;text-align:center',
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
  };
})((window.FiverrCN = window.FiverrCN || {}));
((ns) => {
  'use strict';
  const M = 8; // 距视口边缘的最小间距
  let attached = false; // attach 幂等：避免重复 init 叠加多个 window 级监听
  function clamp(host) {
    if (!host.style.left) return;
    const w = host.offsetWidth;
    const h = host.offsetHeight;
    const x = Math.min(Math.max(M, parseFloat(host.style.left) || M), innerWidth - w - M);
    const y = Math.min(Math.max(M, parseFloat(host.style.top) || M), innerHeight - h - M);
    host.style.left = Math.max(M, x) + 'px';
    host.style.top = Math.max(M, y) + 'px';
  }
  function savePos(host) {
    const r = host.getBoundingClientRect();
    const s = ns.panel.getState();
    s.pos = { x: Math.round(r.left), y: Math.round(r.top) };
    ns.panelStore.save(s);
  }
  ns.panelMove = {
    clamp,
    savePos,
    applyPos(host, pos) {
      if (!pos) return;
      host.style.right = 'auto';
      host.style.bottom = 'auto';
      host.style.left = pos.x + 'px';
      host.style.top = pos.y + 'px';
      clamp(host);
    },
    attach(host, handle) {
      if (attached) return;
      attached = true;
      let sx = 0;
      let sy = 0;
      let ox = 0;
      let oy = 0;
      let on = false;
      const down = (e) => {
        if (e.button !== 0 || e.target.closest('button,input,label')) return;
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
      handle.addEventListener('pointerdown', down);
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
      let resizeTimer = null;
      window.addEventListener('resize', () => {
        clamp(host);
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => savePos(host), 200); // 连续改变窗口时只落盘一次
      });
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
    init() {
      if (ns.panel._host || !document.body) return;
      ns.panel._state = ns.panelStore.load();
      ns.panel._host = buildPanel(ns.panel._state);
      ns.panel.apply(ns.panel._state);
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
      ui.track.style.background = s.enabled ? '#1dbf73' : '#3f3f3f';
      ui.knob.style.transform = s.enabled ? 'translateX(14px)' : 'translateX(0)';
      ui.status.textContent = s.enabled ? '开启' : '关闭';
      ui.status.style.color = s.enabled ? '#ededed' : '#8f8f8f';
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
  function isChallengePage() {
    if (document.title === ns.config.CHALLENGE_TITLE) return true;
    const body = document.body;
    if (!body) return false;
    const text = body.textContent || '';
    return /ERRCODE PX|HUMAN CHALLENGE/.test(text);
  }
  function boot() {
    if (!document.body) {
      setTimeout(boot, 100);
      return;
    }
    if (isChallengePage()) return;
    ns.panel.init();
    ns.scanner.start();
  }
  ns.main = { boot, isChallengePage };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})((window.FiverrCN = window.FiverrCN || {}));
