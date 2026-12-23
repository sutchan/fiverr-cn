/**
 * 词典：动态规则（时间、数量、价格标签、评价与页面标题）
 * path: src/dict/patterns.js
 * version: 0.1.5
 *
 * 规则约束：禁止 g / y 标记；模板使用 $1..$n 捕获；顺序即优先级。
 */
((ns) => {
  'use strict';

  const patterns = [
    // 相对时间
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

    // 交付、修改与套餐
    { test: /^(\d+)-day delivery$/, 'zh-CN': '$1 天交付', 'zh-TW': '$1 天交付' },
    { test: /^(\d+)\s+days?\s+delivery$/, 'zh-CN': '$1 天交付', 'zh-TW': '$1 天交付' },
    { test: /^(\d+) Revisions?$/, 'zh-CN': '$1 次修改', 'zh-TW': '$1 次修改' },
    { test: /^(\d+) concepts? included$/, 'zh-CN': '包含 $1 个方案', 'zh-TW': '包含 $1 個方案' },
    { test: /^(\d+)\s+days?$/, 'zh-CN': '$1 天', 'zh-TW': '$1 天' },
    { test: /^(\d+)\s+weeks?$/, 'zh-CN': '$1 周', 'zh-TW': '$1 週' },
    { test: /^(\d+)\s+months?$/, 'zh-CN': '$1 个月', 'zh-TW': '$1 個月' },
    { test: /^(\d+)\s+hours?$/, 'zh-CN': '$1 小时', 'zh-TW': '$1 小時' },

    // 列表与队列
    { test: /^(\d+) orders? in queue$/, 'zh-CN': '$1 个订单排队中', 'zh-TW': '$1 個訂單排隊中' },
    { test: /^([\d,]+)\+ results$/, 'zh-CN': '$1+ 个结果', 'zh-TW': '$1+ 個結果' },
    { test: /^([\d,]+) results$/, 'zh-CN': '$1 个结果', 'zh-TW': '$1 個結果' },
    { test: /^Showing ([\d,]+) results?\.$/, 'zh-CN': '显示 $1 条结果。', 'zh-TW': '顯示 $1 筆結果。' },

    // 评价与评分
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

    // 卖家响应与最近交付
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

    // 列表与个人资料
    { test: /^Show all \((\d+)\)$/, 'zh-CN': '显示全部（$1）', 'zh-TW': '顯示全部（$1）' },

    // 卖家后台状态标签与计数
    { test: /^Priority \((\d+)\)$/, 'zh-CN': '优先（$1）', 'zh-TW': '優先（$1）' },
    { test: /^(\d+) Active Gigs$/, 'zh-CN': '$1 个上架服务', 'zh-TW': '$1 個上架服務' },
    { test: /^Showing (\d+) projects?$/, 'zh-CN': '显示 $1 个项目', 'zh-TW': '顯示 $1 個專案' },
    { test: /^(\d+) \/ (\d+) max$/, 'zh-CN': '$1 / $2 上限', 'zh-TW': '$1 / $2 上限' },
    { test: /^Offer (\d+) Gigs on the Fiverr marketplace\.$/, 'zh-CN': '在 Fiverr 平台上提供 $1 个服务。', 'zh-TW': '在 Fiverr 平台上提供 $1 個服務。' },

    // 数据分析：按月统计（整串精确匹配，避免误伤正文）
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

    // 分类页动态标题
    { test: /^(.+) tips from top-tier talent$/, 'zh-CN': '$1 资深人才建议', 'zh-TW': '$1 資深人才建議' },
    { test: /^Explore More (.+) Services$/, 'zh-CN': '探索更多 $1 服务', 'zh-TW': '探索更多 $1 服務' },
    { test: /^Hire freelancers related to (.+)$/, 'zh-CN': '雇佣与 $1 相关的自由职业者', 'zh-TW': '雇用與 $1 相關的自由工作者' },
    { test: /^(.+) FAQs$/, 'zh-CN': '$1 常见问题', 'zh-TW': '$1 常見問題' },
    { test: /^Guides related to (.+)$/, 'zh-CN': '与 $1 相关的指南', 'zh-TW': '與 $1 相關的指南' },
    { test: /^Average rating based on approx\. (.+) reviews in this category$/, 'zh-CN': '本分类平均评分，基于约 $1 条评价', 'zh-TW': '本分類平均評分，基於約 $1 則評價' },

    // 登录后首页与账户弹层
    { test: /^Welcome back,\s*(.+?)[.!]?$/, 'zh-CN': '欢迎回来，$1。', 'zh-TW': '歡迎回來，$1。' },
    { test: /^Hi (.+?), what are you hiring for\?$/, 'zh-CN': '你好 $1，你今天想招聘什么？', 'zh-TW': '你好 $1，你今天想招聘什麼？' },
    { test: /^You['’]ve added ([\d.]+)% of your profile$/, 'zh-CN': '你的资料已完善 $1%', 'zh-TW': '你的資料已完善 $1%' },
    { test: /^([\d.]+)% of your profile$/, 'zh-CN': '$1% 的资料', 'zh-TW': '$1% 的資料' },
    { test: /^([\d,]+) freelancers?$/, 'zh-CN': '$1 位自由职业者', 'zh-TW': '$1 位自由工作者' },
    { test: /^(\d+)-person account$/, 'zh-CN': '$1 人账户', 'zh-TW': '$1 人帳戶' },
    { test: /^The account information linked to ([^\s,]+@[^\s,]+), including your order history and lists, will be part of a new team account\.$/, 'zh-CN': '关联到 $1 的账户信息（包括订单历史和列表）将成为新团队账户的一部分。', 'zh-TW': '關聯到 $1 的帳戶資訊（包括訂單歷史和清單）將成為新團隊帳戶的一部分。' },

    // 资料表单与技术筛选
    { test: /^(\d+)\/(\d+) characters$/, 'zh-CN': '$1/$2 个字符', 'zh-TW': '$1/$2 個字元' },
    { test: /^Experience: (\d+) Years?$/, 'zh-CN': '经验：$1 年', 'zh-TW': '經驗：$1 年' },

    // Fiverr Pro 寻源报价按钮：Continue (CN¥1,398 CN¥696)
    { test: /^Continue \((.+)\)$/, 'zh-CN': '继续（$1）', 'zh-TW': '繼續（$1）' },

    // 卖家主页响应时间（带数值，卖家各不相同）
    { test: /^Response time:\s*(\d+)\s+hours?$/, 'zh-CN': '响应时间：$1 小时', 'zh-TW': '回應時間：$1 小時' },
    { test: /^Response time:\s*(\d+)\s+minutes?$/, 'zh-CN': '响应时间：$1 分钟', 'zh-TW': '回應時間：$1 分鐘' },
    { test: /^Response time:\s*(\d+)\s+days?$/, 'zh-CN': '响应时间：$1 天', 'zh-TW': '回應時間：$1 天' },
    { test: /^Response time:\s*within an hour$/i, 'zh-CN': '响应时间：1 小时内', 'zh-TW': '回應時間：1 小時內' },
    { test: /^Response time:\s*within a few hours$/i, 'zh-CN': '响应时间：几小时内', 'zh-TW': '回應時間：幾小時內' },
    { test: /^Avg\. response time:\s*(\d+)\s+hours?$/, 'zh-CN': '平均响应时间：$1 小时', 'zh-TW': '平均回應時間：$1 小時' },
    { test: /^Avg\. response time:\s*(\d+)\s+minutes?$/, 'zh-CN': '平均响应时间：$1 分钟', 'zh-TW': '平均回應時間：$1 分鐘' },
    { test: /^Avg\. response time:\s*(\d+)\s+days?$/, 'zh-CN': '平均响应时间：$1 天', 'zh-TW': '平均回應時間：$1 天' },

    // 卖家主页评价区块统计与好评标签（第二批，措辞待 T-55 实页校正）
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
