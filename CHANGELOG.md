# 变更日志

本项目遵循 [SemVer](https://semver.org/lang/zh-CN/)，格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)。版本号唯一来源为根目录 `VERSION`。

## [0.2.15] - 2026-12-23

### 新增

- 卖家公开主页（个人资料页）补 10 条词条：`Seller details`、`Top Rated Seller`、`Highly rated`、`Repeat clients`、`High response rate`、`Offers consultations`、`Reviews as Seller`、`Work samples`、`Languages spoken`、`Location`。
- `patterns.js` 新增 8 条带数值的响应时间规则：`Response time: <n> hour(s)/minute(s)/day(s)`、`Response time: within an hour` / `within a few hours`，以及 `Avg. response time: <n> hour(s)/minute(s)/day(s)`，覆盖任意卖家的响应时间而不写死数值。
- 第二批规则：`Based on (approx.) N reviews` 评价统计句、`Highly rated for X` 好评标签（保留能力项原文）；`profile.js` 补 `Reviews as Buyer`。

### 说明

- 匿名访问 `/xepin` 返回 404，分类页与主页在浏览器内被 PerimeterX 人机验证拦截（`ERRCODE PXCR10002539`），`curl` 带 Chrome UA 亦为 403，故两批均按静态比对补入，未做实页核对；个别措辞与真实页面不符的部分随 T-55 校正。
- 词典 **1907 条 / 112 规则 / 59 模块**，产物字节数以构建后 README 为准。

## [0.2.14] - 2026-12-18

### 新增

- 根目录新增 `PROMPT.md`：项目接力执行指令专用版，明确唯一任务源、接力状态、写操作确认、隐私红线、PerimeterX 实页回归边界与本地验收门禁。
- 新增 `docs/STATE.md`：记录每轮交接状态（上轮停靠点 / 下一步 / 已知坑），与 `docs/tasks.md`（任务唯一源）、`docs/tasks-done.md`（归档）分工；已在 `docs/README.md` 索引登记。

### 变更

- 版本号按文档变更 bump 至 0.2.14，同步 `VERSION` / `package.json` / `package-lock.json` / `README` / `docs/tasks.md` / `docs/发布流程.md` 槽位，重建 `dist/fiverr-cn.user.js`。

## [0.2.13] - 2026-12-16

### 变更

- 文档体系全量同步到 0.2.x：`项目规范`、`架构设计`、`开发指南`、`测试与质量门禁`、`发布流程`、`分析报告`、`术语表`、`SECURITY.md` 的适用版本、模块数、`@match` 口径、版本槽位全部对齐现状。
- 模块数口径统一为 **59**（46 词典 + 4 扫描 + 5 面板 + 3 核心 + 入口），并在架构与规范中补上 `scan/scanner-inline.js`。
- 版本槽位由 6 个扩充为 **8 个**（新增 `package-lock.json` 的 `packages[""].version` 与产物运行时 `VERSION`），并记录 `__FC_VERSION__` 占位符残留硬校验。
- `@match` 覆盖范围在规范中改为按域列表：`www.fiverr.com`、`fiverr.com`、`mira`、`pro`、`community`、`help`、`auth`。
- 新增《开发指南》§5.4「含链接的整句」写法：占位符编号、`{n:文案}` 覆盖链接文案、占位符数量校验与 DOM 回归要求。
- `术语表` 补 `Apply`（筛选器 / 表单按钮 → 应用 / 套用）与 `apply`（等级、资格、入驻语境 → 申请 / 申請）两条。
- `docs/tasks.md` 修正「待办」计数（3 → 实际 3 行），新增 T-53「卖家公开主页补充回归」；T-54 文档同步归档到 `tasks-done.md`。
- `README` 数据快照更新至 2026-12-16，发行版下载口径改为 `v0.2.12`。

### 说明

- 本次为文档与版本口径变更，未改动词典与扫描逻辑；产物仅版本号变化，仍为 306,122 字节。

## [0.2.12] - 2026-12-16

### 新增

- `@match` 增加 `https://pro.fiverr.com/*`：页脚 `Project Management Service`、`Expert Sourcing Service` 指向该域，已内置的 `pages-pro.js` / `pro-packages.js` 词条从此真正生效。
- 整块匹配支持内联链接：块内 `<a>` 以 `{0}` / `{1}` 占位符参与拼接，译文用 `{0:文案}` 指定链接位置与文案，替换时复用原链接节点，**链接与点击区域保持可用**。
  - 新增 `src/dict/mira.js` 三段含链接的 FAQ 答案（`Learn more in {0}`、`You can {0} anytime`、`Start with the {0}… {1}`）。
  - `seller-levels-faq.js` 把「Eligible freelancers can **apply** to be Pro freelancers.」改为整句收录，链接文案由译文指定为**申请**；原先把句子拆成两段的兜底词条已撤除，`Apply` 在筛选器等按钮场景仍译「应用」。
- 含链接的长句（≥60 字符）若未收录，整块保持原文，不再逐词译出半句中文。

### 变更

- 词典 1896 条 / 102 规则 / 59 模块；产物 306,122 字节（299.0 KB）。
- 补齐 `v0.2.0`~`v0.2.5` 六个历史 Release：这六个标签指向的提交早于工作流改造，推标签不会触发 `release.yml`，改用 Releases API 补建并上传各提交内的 `dist/fiverr-cn.user.js`。

## [0.2.11] - 2026-12-15

### 新增

- 新增 `src/scan/scanner-inline.js`：句子被行内标签（`span/strong/em` 等）拆成多段时，按「最近的非行内祖先」整块拼接文案查表，命中后整块替换。此前 `/about-us` 底部的 `Are you a freelancer looking for work?` 只会翻出中间那个单词，显示成「Are you a 自由职业者 looking for work?」。
  - 只处理不含 `a/button/input/select/textarea/label/[role=button]` 的短块（≤300 字符），避免拆掉可点击区域；
  - 原文结构以克隆子节点保存，关闭开关或切语言时用 `replaceChildren` 原样插回（不使用 innerHTML）。
- `src/dict/about-us.js` 补 5 条：两块底部招募横幅整句、`Sign up today`、页脚快速链接 `Community`、`Our catalog is suitable for any project budget…`。

### 修复

- `translateSubtree` 改为「先收集、后翻译」：整块替换会在遍历途中摘除节点，原来的边走边改会让 `TreeWalker` 停在已脱离的子树上，导致该块之后的整页文本漏译。

### 变更

- 词典 1894 条 / 102 规则 / 59 模块；产物 301,453 字节（294.4 KB）。

## [0.2.10] - 2026-12-15

### 新增

- 面板底部右下角新增版本角标（`v0.2.10`），鼠标悬停显示「当前版本 0.2.10」，收起面板时随之隐藏。
- 版本号注入通道：`src/core/config.js` 新增占位常量 `VERSION: '__FC_VERSION__'`，`npm run build` 时由 `scripts/build.mjs` 替换为根目录 `VERSION`，运行时可读、零网络请求。
- `scripts/version.mjs` 新增第 7 个受管槽位「构建产物运行时 VERSION」，并新增占位符残留硬校验（dist 未重建时直接报错）。

### 变更

- `src/panel/panel-dom.js` 把说明文字与版本角标包进底部 `footer` 行（`fiverr-cn-panel-footer` / `fiverr-cn-panel-version`），`src/panel/panel.js` 的收起逻辑同步隐藏该行。
- 词典 1889 条 / 102 规则 / 58 模块；产物 298,426 字节（291.4 KB）。

### 修复

- 面板展开态宽度此前被 `_applyUi` 写成空字符串而丢失，固定宽度 236px 实际从未生效（面板靠内容自适应，底部说明行一旦变长就会被挤压）；改为写回 `CSS.hostWidth`。

## [0.2.9] - 2026-12-15

### 新增

- 新增 `src/dict/categories-tech.js`（74 条）：`/categories/programming-tech` 页面主体。
  - 页头 `You think it. A programmer develops it.`、`Most Popular in Programming & Tech` 与九张热门服务卡
  - 项目经理横幅标题 `Big development project? We’ll handle it`
  - `Explore Programming & Tech` 十张分类卡标题与其 44 个二级入口（含 Vibe Coding、Support & Cybersecurity、Blockchain & Cryptocurrency）
  - 相关服务 20 个标签（Fivem Script、Discord Server、Roblox Scripter 等）
- 新增 `src/dict/categories-tech-faq.js`（9 条）：`Programming & Tech FAQs` 六个问答全文。

### 说明

- 平台品牌名 Wix、Webflow、GoDaddy、Squarespace、WooCommerce 保留原文，不收录。
- 横幅里的 `Money-back guarantee`、`Book a free consultation`、`Our project managers, certified by Fiverr` 等 8 条已在 `categories-plus.js` / `pages-pro.js` 覆盖，本批未重复。
- 指南卡片标题（如 `9 Best Website Builders for 2025`）属编辑内容，按既定边界不译。

### 变更

- 词典 1889 条 / 102 规则 / 58 模块；产物 297,560 字节（290.6 KB）。

## [0.2.8] - 2026-12-15

### 新增

- 新增 `src/dict/home-search.js`（9 条）：首页搜索框的快速搜索三句建议与热门搜索六个标签。
  - 快速搜索：`Develop WordPress website for a real estate agency`、`WhatsApp AI chatbot for E-commerce`、`Minimal feel logo and brand kit for a new fitness studio`
  - 热门搜索：`Wix website redesign`、`Build Squarespace website`、`AI movie trailer`、`QuickBooks clean up`、`Female voiceover`、`YouTube channel monetization`

### 说明

- 搜索建议是 Fiverr 编辑维护的种子词，会随时间轮换；词典只覆盖当前在线条目，出现新建议时需要再加。
- 输入框里逐字动画的示例占位文案（如 `UGC videos for my skincare brand`）不翻：由页面 JS 持续重写 `placeholder`，静态替换会被立刻覆盖。
- `Quick search` / `Trending searches` 两个标签此前已在 `nav.js` 覆盖，无需重复。

### 变更

- 词典 1806 条 / 102 规则 / 56 模块；产物 284,218 字节（277.6 KB）。

## [0.2.7] - 2026-12-15

### 新增

- `about-us.js` 补页头 `ABOUT US` 眉标（关于我们 / 關於我們）。

### 说明

- `/about-us` 全页 48 条可见文案已逐条核对：除品牌名（Senia Jewelry / PolyAI / Vontelle Eyewear）与三篇指南文章的标题外，其余均在词典命中；`How Fiverr works` 由 `nav.js` 的 `How Fiverr Works` 经大小写不敏感查表覆盖，未重复收录。

### 变更

- 词典 1797 条 / 102 规则 / 55 模块；产物 282,964 字节（276.3 KB）。

## [0.2.6] - 2026-12-15

### 新增

- 新增 `src/dict/search-results.js`（2 条规则）：`Results for {关键词}` 结果标题、`Under $30 / Under CN¥200` 价格区间筛选。
- 新增 `src/dict/success-spotlights.js`（15 条）：`/cp/success-spotlights` 页头、行业入口、四个案例卡标题与描述。
- `mira.js` 补 7 条 FAQ 正文段落（AI 猎头介绍、时长与名单机制、细节偏好、记忆档案、名单后续流程、Search Fiverr instead 引导、无额外费用）。

### 说明

- Mira 页有 4 段答案内嵌 `<link>`（Learn more in / review and edit your profile / Help Center / Submit a request），运行时被拆成多个文本节点，整段词条无法命中，本版未强行收编；如需覆盖，要在扫描层做「内联链接段落按块匹配」。

### 变更

- 词典 1796 条 / 102 规则 / 55 模块；产物 282,894 字节（276.3 KB）。

## [0.2.5] - 2026-12-15

### 新增

- `about-us.js` 补 4 条：正文长段「Today, Fiverr is a leading digital freelance solution…」与三个客户案例描述（Senia Jewelry、PolyAI、Vontelle Eyewear），`/about-us` 页正文至此全覆盖。

### 说明

- 页内三张指南卡片的文章标题（AI 解决现实问题、数字化转型、技能变现）仍按编辑内容处理，不入词典。

### 变更

- 词典 1772 条 / 100 规则 / 53 模块；产物 272,872 字节（266.5 KB）。

## [0.2.4] - 2026-12-15

### 新增

- 新增 `src/dict/about-us.js`（26 条）：`/about-us` 主视觉、Fiverr Marketplace 与 Business Solutions 两段产品介绍、使命与五条价值观、职位入口、社会影响三块（复用 `social-impact.js` 已有的标题与段落）。
- 新增 `src/dict/how-it-works.js`（40 条）：`/cp/how-fiverr-works` 四步下单流程、八条搜索窍门、三条支付与客服保障、三种起步方式卡片、FAQ 三个提问。
- 新增 `src/dict/guides.js`（9 条）：`/resources/guides` 页头与栏目名（商业、写作与文案、费用等）。

### 说明

- `/start_selling` 无需新增词条：`pages-plus.js` 早已完整覆盖该页（含六张任务卡与社区四宫格），本次做完比对后撤掉了重复模块。
- `/about-us` 的「Today, Fiverr is a leading…」长段与三个客户案例（Senia Jewelry、PolyAI、Vontelle Eyewear）、`/resources/guides` 的文章标题与副标题均按编辑内容处理，不入词典。

### 变更

- 词典 1768 条 / 100 规则 / 53 模块；产物 269,954 字节（263.6 KB）。

## [0.2.3] - 2026-12-15

### 新增

- 新增 `src/dict/contact-seller.js`（4 条 + 4 规则）：`Away`、相关服务标题 `People Who Viewed This Service Also Viewed`、两条快捷提问，以及 `Message {名 姓}`、`Ask {name} a question or…`、`👋 Hey {name}, can you help me with…`、`Avg. response time: N Hour`（大写 H 与冒号写法）四条动态规则。
- 新增 `src/dict/pro-packages.js`（19 条）：项目管理服务的套餐卡片标题与说明句、`Package`、`Unlimited`、九个能力行（含 `Define deliveries & KPIs`、`Generate project diagrams`），以及三类按月留任套餐名与描述。

### 说明

- `Message {name}` 规则限定为「名 + 姓」或「名 + 首字母」，避免把 `Message Center` 一类功能名误当成收件人；仅单个名字时不翻译，保留原文更安全。

### 变更

- 词典 1676 条 / 100 规则 / 50 模块；产物 251,576 字节（245.7 KB）。

## [0.2.2] - 2026-12-15

### 新增

- 新增 `src/dict/auth-flow.js`（31 条 + 1 条规则），覆盖 `auth.fiverr.com/login` 登录域：`Email or username`、密码显隐、`Continue another way`、社交账号无邮箱提示、找回密码三步（`Check your inbox`、发送说明、未收到重发链接）、过期与密码复用提示、11 条输入校验文案，以及 `Looks like there's a problem to connect via your … account` 动态规则。
- `@match` 增加 `https://auth.fiverr.com/*`，登录域此前完全无法注入。

### 修复

- 动态规则改为「原文命中失败时用去弯引号的等值串再试一次」：Fiverr 文案里 `Don’t`/`didn’t`/`we’ll` 用弯引号，而规则正则写的是直引号，此前这类规则会静默失效。

### 变更

- 词典 1653 条 / 96 规则 / 48 模块；产物 246,996 字节（241.2 KB）。
- 抽样新增弯引号原文、`${provider}` 规则与繁体三例，锁定上述两处行为。

## [0.2.1] - 2026-12-15

### 新增

- 页脚链接落地页补译三批：新增 `src/dict/trust-safety.js`（信任与安全页 20 条：评价与口碑说明、卖家评分、买家反馈、卖家等级、支付与沟通安全）、`src/dict/social-impact.js`（社会影响页 23 条：三大关注领域、公益数据一览、重点项目与信息性标题）、`src/dict/help-center.js`（帮助中心首页 11 条：搜索、七个分类入口与通用按钮）。
- `@match` 增加 `https://help.fiverr.com/*`，帮助中心站点可注入。

### 变更

- 词典增至 1622 条、动态规则 95 条、源码模块 47 个；产物 240,776 字节（235.1 KB）。
- README 覆盖范围补信任与安全、社会影响、帮助中心三行状态；安装说明列出四个可注入域名。

### 说明

- 帮助中心仅覆盖首页导航与分类，知识库文章标题数量庞大且逐条编号，按需分批补，避免一次性塞入上百条低复用词条。
- 服务条款、隐私政策、`Do Not Sell` 属整篇法律文本，保持只翻标题与按钮，正文不纳入词典，避免改坏条款语义。

## [0.2.0] - 2026-12-15

### 新增

- 新增站点 `community.fiverr.com` 的 `@match`；新增 `src/dict/community.js`：社区首页 5 条标语、论坛排序标签（`Pinned` / `Hot` / `Question`）、`Community Member @ Fiverr`、5 个版块名与 6 个话题标签，以及资料页分享弹窗（`Share the expertise`、`Let people know about this freelancer.`、`Copy Link`）。帖子标题、正文、回复、用户名与职衔不入库。
- 新增 `src/dict/pages-pro.js`：Fiverr Pro 寻源横幅与三步流程、`/cp/project-management` 落地页正文、9 条 FAQ 问题与 2 条报价/价格相关文案；客户证言与署名按 UGC 跳过。
- 新增 `src/dict/pro-essential.js`：升级 Fiverr Pro Essential 弹窗标题、`Stay on Fiverr`、方案对比表（`Plan`、资格说明、`Skilled freelance talent`、退款说明、团队协作说明、付款方式与 `(Additional fees apply)`）。
- 新增 `src/dict/support-chat.js`：客服聊天窗的登录验证提示、`Verify access`，以及 `Refresh`、`Minimize` 无障碍名。
- 补 `Create a Gig` 与 `Create an Intro video`：站上两种写法并存，此前只收了 `Create a new Gig` / `Create Intro video`。
- 新增 3 条动态规则：`^(\d+)\/(\d+) characters$`、`^Experience: (\d+) Years?$`、`^Continue \((.*)\)$`。

### 变更

- 修正错译：`Approved` 由「已认证」改为「已批准」，与 `Verified` / `certified` 区分；`Referrals` 由「推荐」改为「推荐奖励」，避免与 `Recommendations` 撞词；`tab.` 片段改为「标签页。」，避免与前文拼出重复动词。
- 翻译引擎新增句末句号回退：词条按带句号收录、页面在标题与列表项省略标点时仍可命中，一次覆盖审查中发现的 169 条「只有带句号版本」词条；仍在命中失败时只回退一次，不连锁匹配。
- 词典增至 1562 条、动态规则 95 条、源码模块 44 个；产物 229,452 字节（224.1 KB）。

### 已知限制

- 客服聊天窗由 Forethought 以跨源 iframe 提供，脚本头带 `@noframes`，词条已备但暂不生效；需脱离 `@noframes` 的独立注入方案。

## [0.1.18] - 2026-12-15

### 新增

- 数据分析页补全：`Repeat business`、`Keyword research` 二级导航，Plus 卡片、`Discover new keywords` 提示条、`Fiverr's Tips` 四个折叠面板（指标、标题与描述、热门关键词、关键词表现）与 `View Top Keywords` 按钮。
- 新增 `src/dict/kickstart.js`：Kickstart 计划落地页整页文案，含 Hero、三项权益、Onboard / AI 建议、收尾 CTA 与 5 条 FAQ。
- 等级体系补全：等级说明弹窗（持续评估、升级条件、降级宽限期）、权益对比弹窗说明，以及等级 FAQ 的 12 段答案与新问题 `How is my success score calculated and how can I Improve?`。
- Gig 创建页补全：Kickstart 横幅、分类与子分类占位、标签说明、`Positive keywords`、标题说明（含加粗拆分的三段）与右侧引导面板。
- 买家侧卖家招募 CTA：`Selling on Fiverr is super easy.`、`Start selling now…`、`Start Selling`。
- 词典增至 1461 条，动态规则保持 92 条。

### 变更

- 全量译文审查：19 条“未翻译”均为品牌名与文件格式（Fiverr、Logo、PDF、PSD 等），65 条残留拉丁字母均为品牌/技术词，未发现繁体字段混入简体字；12 处 `...` 省略号按 UI 惯例保留半角形态。

## [0.1.17] - 2026-12-15

### 新增

- 新增 `src/dict/seller-benefits.js`：左侧导航 `Growth & Marketing`、`Contacts`、`Program Benefits`，以及等级页 14 条权益卡片描述（介绍视频、作品集、认证 Pro、里程碑、Seller Plus 标准版/高级版、订阅、Fiverr 广告、咨询、重要客户、提前放款、更快收款、优先支持）。
- 补齐资料完整度四项的描述句与真实按钮文案 `Create Intro video`、`Add experience`。
- 补齐可接单时间弹窗三段正文：不可接单期间的服务可见性与订单说明、响应率提示、买家可见性说明。
- 新增规则 `Offer N Gigs on the Fiverr marketplace.`，避免硬编码数量。
- 词典增至 1356 条，动态规则增至 92 条。

### 修复

- 删除 0.1.16 中按截图推测的 `Create an Intro video` 死词条，实际 DOM 使用 `Create Intro video`。
- `Optimize your performance with this paid program` 同时收录带句号与不带句号两种形态，规避站点标点不一致导致的漏译。

## [0.1.16] - 2026-12-15

### 新增

- 补齐卖家运营页词条：管理订单状态（Priority / Incomplete / Late / Starred）、联系人页、资料编辑页（介绍视频、工作经历、技能与专长、教育背景、认证）、收益页（余额、清算中付款、累计收支、明细与空状态）、卖家等级页与常见问题、推荐计划、数据分析页（概览指标、复购评分与关键词研究）。
- 补齐弹窗与账户菜单：`Gig creation policies`、`Things you need to know`、`Got It`、可接单时间弹窗、`Switch to Buying`、`Refer a friend`。
- 单独收录 `(Optional)` 与 `Complete the Trust & Safety training` 片段，修复整句被 DOM 拆成两个节点后不命中的混排问题。
- 新增动态规则：`Priority (N)`、`N Active Gigs`、`Showing N projects`、`N / M max`、`Earned in <Month>` 共 16 条。
- 词典增至 1331 条，动态规则增至 91 条。

## [0.1.15] - 2026-12-15

### 新增

- 补齐卖家后台 `/seller_dashboard` 新手引导：可见性提示、资料完整度、作品集入口与五步任务（信任与安全培训、创建首个服务、身份验证、W-9 表格、发布服务）。
- 补齐 `Upgrade to Seller Plus`、`Available`、`Add portfolio`、`Complete training` 等按钮与状态文案。
- 词典增至 1194 条，动态规则保持 75 条。

### 变更

- 本次发布起由 tag 触发的 `release` workflow 自动创建 GitHub Release，GreasyFork 从 raw `main` 同步新版本。

## [0.1.14] - 2026-12-15

### 修复

- 自动更新地址由不存在的 `releases/latest/download` 改为 raw `main` 构建产物，解决 Tampermonkey 检查更新始终 404。
- 仓库转为公开，raw 地址可匿名访问；补充 `@supportURL`。
- README 增加自动更新说明：`0.1.13` 及更早版本需手动覆盖一次。

## [0.1.13] - 2026-12-15

### 新增

- 补齐客服聊天悬浮窗：`Fiverr Customer Support`、第三方共享提示、`Thinking...`、`Ask a question...` 与 `Powered by Forethought`。
- 词典增至 1173 条，动态规则保持 75 条。

## [0.1.12] - 2026-12-15

### 新增

- 补齐 `/start_selling` 卖家落地页剩余文案：品牌合作区标题、社区卡片（本地社群、百万里程碑俱乐部、网络研讨会、同行支持）及入口按钮。
- 新增 `Become a Fiverr freelancer` 小写标题动态规则。
- 词典增至 1168 条，动态规则 75 条。

## [0.1.11] - 2026-12-15

### 新增

- 补齐付款方式页：定期扣款说明、可用余额、Fiverr 余额与取消订单资金说明。
- 补齐 `Add a payment method` 按钮变体。
- 词典增至 1158 条，动态规则保持 74 条。

## [0.1.10] - 2026-12-15

### 新增

- 补齐 Billing Info 表单：姓名、公司名称、州/省/地区、街道或邮政信箱、税务识别号。
- 补齐发票区：发票标题、账单历史跳转说明与「通过电子邮件接收发票」选项。
- 兼容发票说明中「Billing history」链接被拆分为独立文本节点的情况。
- 词典增至 1153 条，动态规则保持 74 条。

## [0.1.9] - 2026-12-15

### 新增

- 补齐 Billing 账单页：Billing Info 标签、日期范围、单据筛选、发票/订单号搜索、日期/单据/服务/订单表头。
- 补齐发票空态：`No invoices yet...`、下单提示与账单信息更新提示。
- 新增 `Showing 0 results.` 数量规则。
- 词典增至 1143 条，动态规则增至 74 条。

## [0.1.8] - 2026-12-15

### 新增

- 补齐收件箱空态：`No messages...yet`、`It all starts with hello.` 与 `See All Inbox`。
- 补齐通知设置页：收件箱消息、订单消息、订单更新、评分提醒、买家需求简报、实时通知、试用提示与音效。
- 新增拆分文本下的 `CN¥35/project` 价格规则，兼容 `From` 与金额被拆到不同文本节点的情况。
- 词典增至 1133 条，动态规则增至 73 条。

## [0.1.7] - 2026-12-15

### 新增

- 补齐 Projects 引导弹层：按项目整理订单、一键下载交付、项目支出、私密/团队共享、了解运作方式。
- 补齐项目工作台：全部项目、我的项目、订单总数、交付标签，以及「与 Mira 对话」推荐区。
- 词典增至 1117 条，动态规则保持 72 条。

## [0.1.6] - 2026-12-15

### 新增

- 补齐通知空态：`No Notifications...yet` 与说明文案。
- 补齐支持页：客户支持、文章指南、政策与社区准则、支持工单及请求跟踪说明。
- 补齐资料概览与沟通偏好弹层：客户/自由职业者身份选择、工作日、工作时间、语言熟练度与添加语言。
- 补齐 Freelance network 技能标签：按小时计费、项目管理、业务拓展、市场调研、音频录制、校对等 8 条。
- 新建 `settings`、`mira` 词典模块，接入 `mira.fiverr.com` 公共落地页 15 条文案。
- 词典增至 1102 条，动态规则保持 72 条；模块总数增至 28。

## [0.1.5] - 2026-12-15

### 新增

- 补齐登录后买家首页：欢迎语、Mira 招聘入口、资料完善度、继续探索与推荐区标题。
- 补齐服务推荐列表：`Gigs you may like`、认证 Pro 服务区、查看全部与收藏说明变体。
- 补齐 All hires 空态：雇佣记录集中说明与自由职业者数量。
- 补齐 Fiverr Pro Essential 升级弹层：方案对比、权益列表、账户迁移说明与升级按钮。
- 新增 7 条动态规则：欢迎语、Mira 问候、资料完善度、自由职业者数量、单人账户与账户迁移说明；词典增至 1053 条，规则增至 72 条。

## [0.1.4] - 2026-12-15

### 新增

- 补齐 Account settings 页面：前往个人资料、个人信息、账户安全、通知偏好、关联应用及三张卡片说明，共 8 条文案。
- `NEW` 徽标复用通用词条，显示为「新」。
- 词典规模增至 1017 条，动态规则保持 65 条。

## [0.1.3] - 2026-12-15

### 新增

- 补齐登录后侧边栏：职位描述、账单与付款、成为卖家、专属功能、邀请团队成员与自由职业者寻找入口。
- 补齐订单空态、客户资料页与 Freelance network：公开视图、资料完善提示、快速链接、沟通偏好、评价区、最近浏览与收藏说明。
- 补齐客户资料页底部 Mira / AI 猎头 / 团队组建推广区文案。
- 新增 `Joined in March 2020` 日期本地化与 `From CN¥2,806/project` 价格标签规则。
- 词典规模增至 1009 条，动态规则增至 65 条。

## [0.1.2] - 2026-12-15

### 新增

- 补齐页头「Connect to your AI」入口及 AI 工具下拉菜单：连接提示、搜索说明与「了解 Fiverr MCP」链接，共 3 条词条；ChatGPT / Claude 品牌名保留原文。
- 词典规模增至 963 条，动态规则保持 64 条。

## [0.1.1] - 2026-12-15

### 新增

- 新增 `categories-plus`、`pages-plus`、`account`、`seller`、`checkout` 五个词典模块，词条从 436 条扩展到 946 条，动态规则从 49 条扩展到 64 条。
- 补齐首页「Fiverr 如何运作」10 段 FAQ 长文与 4 个内联链接片段，词条增至 960 条，消除长段落中英混排。
- 补充分类与全站服务菜单、Gig 详情、卖家主页、登录/注册、卖家入驻、买家工作台、卖家后台与结算付款文案。
- 新增时长、每周工时、小时费率、评分客户数、订单量、国家数、经验年限、团队规模与项目数动态规则。

### 变更

- 仓库同步完整源码、构建产物、依赖锁文件与 GitHub Actions 检查工作流。
- README 增加项目横幅、实测截图、状态徽章、一键安装按钮、安装指引与静态架构图。
- README 覆盖范围表按 7 个公开页面的实页校对结果重写，并记录可见未命中口径。
- 贡献指南迁入 `.github/CONTRIBUTING.md`，新增 `.github/SUPPORT.md` 与 Dependabot 配置，并同步更新全仓链接。
- 补充 `.gitattributes` 与 Issue 模板导航配置，统一换行与反馈入口。

### 修复

- 修复初始扫描与监听启动之间的竞态：启动监听后补扫一次，避免推荐位/懒加载卡片漏译。
- 修复关闭开关后启动补扫仍翻译页面：`translateAll()` 现在严格尊重 `enabled`。
- 修复 `body` 被 SPA 整体替换后面板消失、observer 失效：监听提升到 `documentElement`，自动重挂并调用 `panel.ensureMounted()`。
- 修复词典热更新后旧索引/缓存不失效：`dictionary.version` 变化时先重建索引并清空缓存，覆盖已有词条后也不会返回旧译文。
- 修复面板重建时旧 pointer/resize 监听残留：`panel-move` 保存并执行清理函数，`attach()` 保持幂等。
- 修复登录/注册页分段标题的译文顺序，按“成功，从这里 / 开始。”输出。
- 清理 `Order details`、`View profile`、`Seller level`、`Seller` 四个跨模块重复词条。

### 工程

- 拆分 `scanner-observer.js`、`panel-dom.js`、`check-source.mjs`、`check-contract.mjs` 与 DOM 生命周期/构建冒烟测试，26 个源码模块均不超过 200 行。
- 面板补充 `role="switch"`、`aria-checked`、`aria-expanded`、`aria-live` 与装饰元素 `aria-hidden`；所有控件保留 `fiverr-cn-panel-*` 语义化 ID。
- 静态门禁新增重复元素 ID、`panelIds` 前缀/唯一性、扫描器公开方法、生产构建语法检查。
- `npm test` 覆盖源码 DOM 回归、body 重建、词典热更新与 `dist/` 生产构建冒烟；CI 顺序调整为 build → check → version → test。

## [0.1.0] - 2026-12-14

### 新增

- 首个公开版本：Fiverr 公共市场页面实时中文翻译。
- 覆盖首页、分类页、搜索结果页、Gig 详情页、卖家主页、登录页，以及全局页头、侧边菜单、页脚。
- 简体中文 / 繁体中文 / 英文原文切换；浮动面板可开关、拖动、收起，偏好本地持久化。
- 文本节点与 `placeholder` / `title` / `aria-label` / `alt` 四类展示属性翻译。
- MutationObserver 动态重译，兼容 React 局部重渲染与异步加载。
- PerimeterX 人机验证页识别与退出保护。
- 构建、校验、版本同步、jsdom 回归工具链。
- 完整文档体系：分析报告、项目规范、架构设计、术语表、开发指南、测试与质量门禁、发布流程、故障排查、FAQ、路线图、任务清单与 GitHub 模板。

### 修复

- 补齐页头 `FAQs`、首页 `AI Development` / `Vibe Coding` / `UGC Creator` / `Digital Marketer`。
- 补齐分类卡片与数字营销二级分类词条。
- 修正 `1 person found this review helpful.` 规则中 `people?` 无法匹配 `person` 的问题。
- 删除 `Sort By` 与 `Sort by` 大小写归一后的重复词条。

### 说明

- 首版词典 436 条词条 + 49 条动态规则。
- 不翻译用户生成内容、跨节点长句、逐字动画文本。
- 金额、评分、评价数、结果数保持原样。
- 登录后工作台、卖家后台与子域暂不覆盖。
