/**
 * 词典：等级说明弹窗、权益对比与等级常见问题答案
 * path: src/dict/seller-levels-faq.js
 * version: 0.1.0
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // 等级系统说明弹窗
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

    // 权益对比弹窗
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

    // 等级常见问题答案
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

    // apply 在句中是独立链接节点，先兜住两侧片段；动词替换待上下文改造
    'Eligible freelancers can': {
      'zh-CN': '符合条件的自由职业者可以',
      'zh-TW': '符合條件的自由工作者可以',
    },
    'to be Pro freelancers.': {
      'zh-CN': '成为 Pro 自由职业者。',
      'zh-TW': '成為 Pro 自由工作者。',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
