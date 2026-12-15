/**
 * 词典：Fiverr 社区站（community.fiverr.com）首页与论坛界面
 * path: src/dict/community.js
 * version: 0.1.0
 *
 * 只收社区站自身的界面文案：论坛排序标签、版块名、话题标签与首页标语。
 * 帖子标题、正文、回复、用户名、职衔一律不收，避免改写 UGC。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // 分享弹窗（自由职业者资料页右侧）
    'Share the expertise': { 'zh-CN': '分享专长', 'zh-TW': '分享專業' },
    'Let people know about this freelancer.': {
      'zh-CN': '让更多人了解这位自由职业者。',
      'zh-TW': '讓更多人認識這位自由工作者。',
    },
    'Copy Link': { 'zh-CN': '复制链接', 'zh-TW': '複製連結' },

    // 社区首页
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

    // 论坛列表排序与标识
    'Pinned': { 'zh-CN': '置顶', 'zh-TW': '置頂' },
    'Hot': { 'zh-CN': '热门', 'zh-TW': '熱門' },
    'Question': { 'zh-CN': '提问', 'zh-TW': '提問' },
    'Community Member @ Fiverr': { 'zh-CN': 'Fiverr 社区成员', 'zh-TW': 'Fiverr 社群成員' },

    // 版块名
    'From the Fiverr Team': { 'zh-CN': 'Fiverr 官方团队', 'zh-TW': 'Fiverr 官方團隊' },
    'Your Fiverr Journey': { 'zh-CN': '你的 Fiverr 之旅', 'zh-TW': '你的 Fiverr 之旅' },
    'Feedback & Suggestions': { 'zh-CN': '反馈与建议', 'zh-TW': '意見回饋與建議' },
    'Your Business & Growth': { 'zh-CN': '你的业务与成长', 'zh-TW': '你的業務與成長' },
    'All things AI': { 'zh-CN': 'AI 相关话题', 'zh-TW': 'AI 相關話題' },

    // 话题标签（渲染文本带 "# " 前缀，须连前缀一起收录）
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
