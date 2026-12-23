# Fiverr 中文翻译 — 已完成任务

> 按完成版本归档。任务编号与 [tasks.md](tasks.md) 连续；已归档任务不再回到待办清单。

## v0.2.15

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-53 | 卖家公开主页（个人资料页）词条补充 | 匿名抓取被 PerimeterX 拦截（`ERRCODE PXCR10002539`），改为对 `profile.js` 做静态比对，补 10 条常见主页文案：`Seller details`、`Top Rated Seller`、`Highly rated`、`Repeat clients`、`High response rate`、`Offers consultations`、`Reviews as Seller`、`Work samples`、`Languages spoken`、`Location`；`patterns.js` 补 8 条带数值的响应时间规则（`Response time:` / `Avg. response time:` × 时/分/天 + `within an hour` / `within a few hours`），避免逐个卖家写死数值 | 与 T-56 合并随 0.2.15 提交；`npm run check`（1907 词条 / 112 规则 / 59 模块）、`test:dom`、`test:bundle`、`version:check` 通过；抽样含 `Response time: 1 hour`、`Avg. response time: 2 hours`。真实页面逐条核对仍挂在 T-55 |
| T-56 | 卖家主页第二批规则补词 | `patterns.js` 补 2 条规则：`Based on (approx.) N reviews` 评价统计句、`Highly rated for X` 好评标签（保留后缀 X 原文）；`profile.js` 补 `Reviews as Buyer`（与 `Reviews as Seller` 对称）；`New Seller` 已在 `listing.js` 复用，未重复收录 | `npm run check`（1907 词条 / 112 规则 / 59 模块）、`test:dom`、`test:bundle`、`version:check` 通过；抽样新增 9 条。无实页截图，措辞校正随 T-55 完成 |

## v0.2.13

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-54 | 文档体系同步到 0.2.x（0.2.13） | 项目规范、架构设计、开发指南、测试与质量门禁、发布流程、分析报告、术语表、SECURITY.md 的适用版本、模块数（59 = 46 词典 + 4 扫描 + 5 面板 + 3 核心 + 入口）、`@match` 口径（7 域）、版本槽位（8 个 + 占位符守卫）统一；架构与开发指南补 `scanner-inline` 与链接占位符写法；术语表补 `Apply` / `apply` 两条 | `npm run check`、`version:check`、`test:dom`、`test:bundle` 通过；文档内无残留 0.1.x 版本口径 |

## v0.2.12

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-51 | 内联链接段落整块翻译（0.2.12） | `scanner-inline.js` 支持 `<a>` 占位符：`{0}` 定位链接、`{0:文案}` 覆盖链接文案，复用原节点不破坏点击；未收录的含链接长句整块跳过。补 Mira 三段 FAQ 与 `seller-levels-faq` 的 apply 整句 | DOM 回归：链接句译为「可以申请成为…」且 `<a href="#apply">` 与文案保留；未收录链接长句保持原文；还原后链接文案回到 `apply`；`npm run check`（1896 条 / 59 模块）、`npm test` 通过 |
| T-52 | `pro.fiverr.com` 纳入匹配域（0.2.12） | 脚本头新增第 7 条 `@match`；同步项目规范、README、FAQ、测试与质量门禁、路线图口径 | 产物头 7 条 `@match` 生效；`npm run check`、`test:bundle` 通过 |
| T-09 | 子域评估（归档） | `pro` 子域术语与主站一致（Pro / 卖家 / 交付），无冲突，直接扩域 | 见 T-52 |

## v0.2.11

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-50 | 行内拆分句子的整块翻译（0.2.11） | 新增 `src/scan/scanner-inline.js`：最近的非行内祖先块拼接文案整体查表，命中则整块替换；排除含链接/按钮的块，≤300 字符；原文以克隆子节点保存、`replaceChildren` 还原。`/about-us` 底部两块招募横幅 + `Sign up today` + `Community` + 目录说明共 5 条入库 | DOM 回归新增断言：`Are you a <span>freelancer</span> looking for work?` 整句译为中文、还原后行内标签仍在、切繁中后为繁体；`npm run check`（1894 词条 / 59 模块）、`npm test` 通过 |
| — | 修复 `translateSubtree` 遍历中断 | 改为先收集全部候选文本节点再逐个翻译，避免整块替换摘除节点后 `TreeWalker` 停摆导致整页漏译 | 复现脚本中 `probe` 段落（位于被替换块之后）由漏译恢复为「英语」 |

## v0.2.10

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-49 | 面板底部版本角标（0.2.10） | 底部说明行改为 `footer` 双栏：左侧隐私说明、右侧 `v0.2.10` 角标；新增配置常量 `VERSION`（构建时替换占位符 `__FC_VERSION__`）；`scripts/version.mjs` 增加运行时 VERSION 槽位与占位符残留校验 | `npm run check` 通过（27 项门禁）；`npm run version:check` 7 槽位一致；`npm test` 通过；收起态隐藏 footer |

## v0.2.9

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-48 | 编程与技术分类页补译（0.2.9） | 新增 `categories-tech.js`（74 条：页头、热门服务九卡、项目经理横幅标题、十张分类卡与 44 个二级入口、20 个相关服务标签）与 `categories-tech-faq.js`（6 问答全文）；横幅中 8 条与既有模块重复的句子撤除复用 | 页面 107 条文案抽样仅剩 6 个平台品牌名未命中（按规则不译）；`npm run check` 通过（1889 词条 / 102 规则 / 58 模块）；`npm test`、`version:check` 通过 |

## v0.2.8

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-47 | 首页搜索建议词补译（0.2.8） | 新增 `home-search.js`（9 条）：快速搜索三句整句建议、热门搜索六个标签；确认 `Quick search` / `Trending searches` 标签已在 `nav.js`；动画示例占位文案按规则不翻 | `npm run check` 通过（1806 词条 / 102 规则 / 56 模块）；新增 2 条抽样通过；`npm test`、`version:check` 通过 |

## v0.2.7

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-46 | 关于我们页全量核对（0.2.7） | 逐条核对 `/about-us` 48 条页面文案，补页头 `ABOUT US` 眉标；确认解决方案、价值观五条、社会影响三块与案例描述此前已覆盖；`How Fiverr works` 由 `nav.js` 大小写不敏感命中，未重复收录 | 临时覆盖脚本 48 条中仅 3 条品牌名未命中（按规则不译）；`npm run check` 通过（1797 词条 / 102 规则 / 55 模块）；`npm test`、`version:check` 通过 |

## v0.2.6

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-45 | GitHub Actions 发布链路改造 | `check.yml` 新增 `release` job（`needs: check`、仅 `push main`、`contents: write`），全绿后调用可复用 `release.yml`；`release.yml` 增加 `workflow_call` 入口，自动按 `VERSION` 补建 `vX.Y.Z` 附注标签并发布 Release，已有标签且已有 Release 时跳过；保留 `push tags` 手动入口并校验标签与 `VERSION` 一致 | YAML 结构校验通过；本地 `npm run check` / `version:check` / `test:bundle` 全绿；推送后 `check` 与 `release` job 需在 Actions 页确认 |
| T-44 | 搜索页、成功案例站与 Mira 首页补译（0.2.6） | 新增 `search-results.js`（2 规则）、`success-spotlights.js`（15 条）；`mira.js` 补 7 段 FAQ 正文；确认搜索页筛选标签与 Mira 提问标题此前已覆盖 | `npm run check` 通过（1796 词条 / 102 规则 / 55 模块）；`npm test`、`version:check` 通过；产物 282,894 字节 |

## v0.2.5

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-43 | 关于我们页正文补全（0.2.5） | 补长段正文与三条客户案例描述共 4 条，`/about-us` 正文无遗漏；指南卡片标题维持不入库 | `npm run check` 通过（1772 词条 / 100 规则 / 53 模块）；`npm test`、`version:check` 通过；产物 272,872 字节 |

## v0.2.4

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-42 | 关于我们、如何运作、指南三页补译（0.2.4） | 新增 `about-us.js`（26 条）、`how-it-works.js`（40 条）、`guides.js`（9 条）；`/start_selling` 经比对确认由 `pages-plus.js` 全覆盖，撤除重复模块 | `npm run check` 通过（1768 词条 / 100 规则 / 53 模块）；`npm test`、`version:check` 通过；产物 269,954 字节 |

## v0.2.3

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-41 | 项目管理套餐与联系卖家弹窗补译（0.2.3） | 新增 `contact-seller.js`（4 条 + 4 规则）与 `pro-packages.js`（19 条）；`Message {name}` 规则限定「名 姓 / 名 首字母」，规避 `Message Center` 误伤 | `npm run check` 通过（1676 词条 / 100 规则 / 50 模块）；`npm test`、`version:check` 通过；产物 251,576 字节 |

## v0.2.2

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-40 | 登录域 SSO 补译（0.2.2） | 从 `auth.fiverr.com/login` 页面内嵌文案表取全登录流程原文，新增 `auth-flow.js`（31 条 + 1 规则）；`@match` 增加 `auth.fiverr.com`；`translator` 规则匹配增加去弯引号回退（`dequote`），修复弯引号规则静默失效 | `npm run check` 通过（1653 词条 / 96 规则 / 48 模块）；`npm test`、`version:check` 通过；产物 246,996 字节，脚本头 `@version 0.2.2` |

## v0.2.1

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-39 | 页脚链接落地页补译（0.2.1） | 新增 `trust-safety.js`（20 条）、`social-impact.js`（23 条）、`help-center.js`（11 条）三个子模块；`@match` 增加 `help.fiverr.com`；法务页（服务条款、隐私政策、Do Not Sell）明确只翻标题与按钮，正文不进词典 | `npm run check` 通过（1622 词条 / 95 规则 / 47 模块）；`npm test`、`version:check` 通过；产物 240,776 字节，脚本头 `@version 0.2.1` |

## v0.2.0

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-37 | 全量词典审查与错译修复（0.2.0） | 自查 1461 条词条：术语禁则、半角句号、NBSP/零宽、跨模块重复、简繁混排全部清零；修正 `Approved`→已批准、`Referrals`→推荐奖励、`tab.` 片段叠句；`core/translator.js` 增加句末句号回退（覆盖 169 条仅带句号版本词条），并补 `Selling on Fiverr is super easy` 抽样用例 | `npm run check` 通过；`test:dom`、`test:bundle` 通过；抽样用例由 `scripts/samples.mjs` 固化 |
| T-38 | 社区站扩展与 Pro / 客服词条入库（0.2.0） | 新增 `community.fiverr.com` 的 `@match`（实体站点首次扩站）；新增 `community.js`、`pages-pro.js`、`pro-essential.js`、`support-chat.js` 四个子模块；补 `Create a Gig`、`Create an Intro video`；新增 `characters`、`Experience: N Years`、`Continue (…)` 三条规则 | `npm run check` 通过（1562 词条 / 95 规则 / 44 模块）；`npm test`、`version:check` 通过；产物 229,452 字节，脚本头 `@version 0.2.0` |

## 不升版（治理，2026-12-15）

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-35 | GreasyFork Listing 元信息优化（不升版） | `scripts/build.mjs` 脚本头：基础 `@name` / `@description` 使用中文（承载「汉化 / 离线词典 / 简繁英切换 / 油猴」检索词），新增 `@name:en` / `@description:en` 英文兜底；补 `@compatible chrome/edge/firefox/safari`；`@match` 三站点与 `@grant none` 等既有契约不变 | `npm run check` 通过（1461 词条 / 92 规则）；`test:dom`、`test:bundle`、`version:check` 通过；产物随 0.1.18 重建 |
| T-36 | 仓库 README / About 关键词对齐（不升版） | README 首屏标语与 banner alt、`package.json` 描述、关键词尾注对齐 GF 新中文名「Fiverr 汉化脚本（离线词典·简繁英切换）」与英文 Fiverr Chinese Translator；补「离线词典 / 简繁英切换 / 油猴」检索词 | build / check / version:check / test:dom / test:bundle 通过；词典 1461 / 92，版本 0.1.18 |

## v0.1.18

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-34 | 数据分析/关键词研究、Kickstart、等级 FAQ、Gig 创建页与卖家 CTA 补译（0.1.18） | 新增 4 个子模块：`seller-analytics-plus.js`（复购业务与关键词研究 20 条）、`kickstart.js`（Kickstart 落地页 35 条）、`seller-levels-faq.js`（等级说明弹窗、权益对比、FAQ 答案 25 条）、`gig-create.js`（Gig 创建页 20 条）；`nav.js` 补买家侧卖家招募 CTA 3 条；对全量词典做译文审查（残留英文、未翻译、简繁混用、半角标点） | `npm run check` 通过（1461 词条 / 92 规则）；`npm test`、`version:check` 通过；产物 211,836 字节，脚本头 `@version 0.1.18` |

## v0.1.17

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-33 | 补齐资料完整度描述、可接单弹窗正文与等级页权益卡片（0.1.17） | 新增 `src/dict/seller-benefits.js`（左侧 `Growth & Marketing` 分组、`Contacts`、`Program Benefits` 与 14 条权益卡片描述）；`seller-profile.js` 补资料完整度四项描述与 `Create Intro video`、`Add experience` 真实按钮文案；`seller-dialogs.js` 补可接单弹窗三段说明；`patterns.js` 新增 `Offer N Gigs on the Fiverr marketplace.` 规则；修正 `Create an Intro video` 死键 | `npm run check` 通过（1356 词条 / 92 规则）；`npm test`、`version:check` 通过；产物 182,836 字节，脚本头 `@version 0.1.17` |

## v0.1.16

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-32 | 卖家后台运营页词条扩容（0.1.16） | 新增 7 个词典子模块：管理订单与联系人、资料编辑与资料完整度、收益页、卖家等级、推荐计划、数据分析、弹窗与账户菜单，共 137 条；`patterns.js` 补 `Priority (N)`、`N Active Gigs`、`Showing N projects`、`N / M max` 与按月的 `Earned in <Month>` 规则共 16 条；版本升至 `0.1.16`，CHANGELOG/README/任务清单同步 | `npm run check` 通过（1331 词条 / 91 规则）；`npm test`、`version:check` 通过；产物 177,160 字节，脚本头 `@version 0.1.16` |

## v0.1.15

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-31 | 卖家后台新手引导补译与 0.1.15 发布 | `src/dict/seller.js` 新增 `/seller_dashboard` 可见性提示、资料完整度、作品集入口与五步新手任务共 21 条；版本升至 `0.1.15`，CHANGELOG/README/任务清单同步；tag 触发 Release 并同步 GreasyFork | `npm test`、`version:check` 通过（1194 词条 / 75 规则）；`check` 与 `release` workflow 均成功；GitHub Release `v0.1.15` 资产 159,358 字节；GreasyFork 脚本 `610967` 已同步 `0.1.15`（155.6 KB） |

## v0.1.14

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-29 | 修复自动更新地址 | `@downloadURL` / `@updateURL` 从不存在 Release 改为 raw `main`；仓库转为公开；补 `@supportURL`；README 说明首次手动升级 | `npm test`、`version:check` 通过；raw 地址匿名访问返回 200；脚本头 `@version 0.1.14` |
| T-30 | 发布工作流与 GreasyFork 分发文档 | 新增 `.github/workflows/release.yml`：tag 触发、构建门禁、tag/`VERSION` 校验、CHANGELOG 说明抽取、Release 资产上传；`docs/发布流程.md` 补发布检查清单与 GreasyFork 首次发布/自动同步/排障；README 增加 GreasyFork 入口与安装量口径 | YAML 解析通过；`check` / `version:check` / `test:dom` / `test:bundle` 通过；`git diff --exit-code` 无产物漂移 |

## v0.1.13

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-28 | 客服聊天悬浮窗补译 | 补齐 `Fiverr Customer Support`、第三方共享提示、思考中、提问输入框与 Forethought 署名 5 条 | `npm run check`：1173 词条 / 75 规则通过；`npm test` 与 `version:check` 通过；聊天窗抽样通过 |

## v0.1.12

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-27 | `/start_selling` 卖家落地页补译 | 补齐社区卡片与品牌 logo 区共 10 条：本地社群、百万里程碑俱乐部、网络研讨会、同行支持等；新增 `Become a Fiverr freelancer` 小写变体规则 | `npm run check`：1168 词条 / 75 规则通过；`npm test` 与 `version:check` 通过；卖家页抽样通过 |

## v0.1.11

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-26 | 付款方式页补译 | 补齐定期扣款说明、可用余额、Fiverr 余额、取消订单资金说明与添加付款方式共 5 条文案 | `npm run check`：1158 词条 / 74 规则通过；`npm test` 与 `version:check` 通过；付款方式抽样通过 |

## v0.1.10

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-25 | Billing Info 表单补译 | 补齐姓名、公司名称、州/省/地区、街道/邮政信箱、税务识别号、发票说明与邮件接收选项共 10 条文案；兼容发票说明被链接拆分的文本节点 | `npm run check`：1153 词条 / 74 规则通过；`npm test` 与 `version:check` 通过；表单与发票说明抽样通过 |

## v0.1.9

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-21 | Billing 账单页补译 | 补齐 Billing Info 标签、日期/单据筛选、发票搜索、表头、发票空态与提示共 10 条文案；新增 `Showing N results.` 数量规则 | `npm run check`：1143 词条 / 74 规则通过；`npm test` 与 `version:check` 通过；账单页抽样通过 |

## v0.1.8

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-23 | 收件箱空态、通知设置与项目价格补译 | 补齐收件箱空态、通知偏好设置、实时通知与音效共 16 条文案；新增拆分文本下的 `CN¥…/project` 价格规则；`Create your client profile on Fiverr.` 与 `Other` 复用已有词条 | `npm run check`：1133 词条 / 73 规则通过；`npm test` 与 `version:check` 通过；价格拆分与通知抽样通过 |

## v0.1.7

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-22 | 项目工作台与 Projects 引导补译 | 补齐 Projects 引导弹层、全部项目、项目详情页、订单总数、交付标签与 Mira 推荐区共 15 条文案 | `npm run check`：1117 词条 / 72 规则通过；`npm test` 与 `version:check` 通过；项目页抽样通过 |

## v0.1.6

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-20 | 通知、支持、资料概览、沟通偏好补译与 Mira 子域接入 | 补齐通知空态、支持中心、资料概览与沟通偏好共 49 条文案；新增 8 条技能标签；新建 `settings`、`mira` 词典模块，并把 `mira.fiverr.com` 纳入 `@match` | `npm run check`：1102 词条 / 72 规则通过；`npm test` 与 `version:check` 通过；新增词条抽样通过 |

## v0.1.5

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-19 | 买家首页、Gigs 推荐、全部雇佣与 Pro 升级弹层补译 | 补齐欢迎语、Mira 招聘入口、资料完善度、推荐区、`Gigs you may like`、All hires 空态与 Fiverr Pro 升级弹层共 36 条文案；新增欢迎语、资料完善度、自由职业者数量、单人账户与账户迁移说明 7 条动态规则 | `npm run check`：1053 词条 / 72 规则通过；`npm test` 与 `version:check` 通过；新增动态规则抽样通过 |

## v0.1.4

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-18 | Account settings 页面补译 | 补齐「Go to profile」、个人信息、账户安全、通知偏好、关联应用及卡片说明共 8 条文案；新增 `NEW` 徽标复用通用词条 | `npm run check`：1017 词条 / 65 规则通过；`npm test` 与 `version:check` 通过；新增词条抽样通过 |

## v0.1.3

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-17 | 登录后侧边栏、客户资料与 Freelance network 补译 | 补齐 46 条界面文案：侧边栏职位/账单/卖家入口，订单空态，客户资料页（公开视图、资料完善、沟通偏好、评价区），Freelance network（最近浏览、全部雇佣、收藏说明），以及 Mira / AI 猎头 / 团队组建推广区；新增 `Joined in March 2020` 日期与 `From CN¥…/project` 价格规则 | `npm run check`：1009 词条 / 65 规则通过；`npm test` 与 `version:check` 通过；`Joined in` 与价格标签抽样通过 |

## v0.1.2

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-16 | AI 工具菜单补译 | 补齐页头「Connect to your AI」入口、AI 工具下拉说明与「Learn more about Fiverr MCP」链接文案；ChatGPT / Claude 作为品牌名保留，不翻译 | `npm run check`：963 词条 / 64 规则通过；`npm test` 与 `version:check` 通过；实页检查入口、说明与链接均为中文 |

## v0.1.1

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-15 | 代码审查、规范对齐与模块拆分 | 修复关闭开关后启动补扫仍翻译、body 整体替换后面板丢失/监听失效、词典热更新索引与缓存不失效、拖动监听无法清理等缺陷；扫描器拆为 `scanner` / `scanner-attrs` / `scanner-observer`，面板拆为 `panel-dom` / `panel`；补充 `aria-checked` / `aria-expanded` / 装饰元素 `aria-hidden`；检查器新增重复 ID、`panelIds`、扫描器契约、生产构建冒烟与 body 重建回归；同步架构、规范、开发、测试、CHANGELOG 与版本槽位。仓库未包含 `/prototype` 目录或原型文件，按现有面板实现与项目规范对齐 | `npm test` 全绿（960 词条 / 64 规则）；26 个源码模块均 ≤200 行；`npm run version:check` 通过；生产构建冒烟与 body 重建回归通过；真实首页注入 v0.1.1 后简中/繁中/关闭还原均正常，FAQ 长文全部中文 |

## v0.1.0

| 编号 | 任务 | 完成内容 | 验收证据 |
|------|------|----------|----------|
| T-01 | 目标站点分析 | 覆盖首页、Logo Design 分类、`wordpress` 搜索、Gig 详情、卖家主页、登录页；记录 DOM 规模、文案特征、PerimeterX 403/挑战页与翻译策略 | [分析报告](分析报告.md) |
| T-02 | 项目规范与文档体系 | 规范 V1.0、术语表、分析报告、README、任务清单、变更日志、CI 工作流；版本槽位与任务流转规则落地 | [项目规范](项目规范.md)、[术语表](术语表.md)、[README](../README.md) |
| T-03 | 脚本骨架与工具链 | 19 个源码模块经 `scripts/modules.mjs` 合并为单文件 userscript；构建、校验、DOM 回归、版本同步脚本可用 | `npm run build` / `check` / `test:dom` 全绿；`dist/fiverr-cn.user.js` 入库 |
| T-04 | 词典与质量门禁 | 436 条词条 + 49 条动态规则，覆盖页头页脚、分类、首页、列表、Gig、卖家、登录与通用文案；简繁双语、术语禁用词、抽样、规模基线全部纳入门禁 | `npm run check`：436 词条 / 49 规则通过；`npm run test:dom` 通过 |
| T-10 | 文档体系补齐 | 增加架构设计、开发指南、测试与质量门禁、发布流程、故障排查、FAQ、路线图、文档索引与 GitHub Issue / PR 模板；统一交叉链接与版本口径 | [文档索引](README.md)、README / `.github/CONTRIBUTING.md` / SECURITY / CHANGELOG |
| T-11 | 仓库源码同步与页面优化 | 同步 19 个源码模块、构建脚本、`dist/` 产物、`package.json` / 锁文件与 CI 工作流；README 增加项目横幅、实测截图、徽章、安装与架构说明；补充 `.gitattributes` 与 Issue 导航配置；仓库 Description / Topics 更新 | 本地 `npm run check` / `npm run test:dom` 通过；GitHub Actions 首次运行受账号计费限制未启动，工作流文件已入库待配额恢复 |
| T-12 | 社区健康文件整理 | `CONTRIBUTING.md` 迁入 `.github/` 并更新全仓链接；新增 `SUPPORT.md` 与 `dependabot.yml`；README 导航增加支持入口，文档索引同步 | Markdown 链接检查通过；Dependabot YAML 解析通过 |
| T-06 | 注册与卖家入驻页 | `/join`、`/start_selling` 实页注入验证；注册/登录分段标题按中文语序重排；入驻主标题两段文本分别翻译；补充第三方登录、条款提示、入驻页 CTA 与客户证言区标签 | 两页各剩 3 / 11 条可见未命中，均为品牌名、人名与客户证言；面板正常注入 |
| T-13 | 全站页面词条扩展 | 新增 `categories-plus`、`pages-plus`、`account`、`seller`、`checkout` 五个词典模块，补充分类/搜索/Gig/卖家/登录注册/入驻/买家工作台/卖家后台/结算词条；新增时长、评分、订单量、国家数、经验年限、团队规模、小时费率、项目数等动态规则；修复初始扫描与监听启动之间的竞态 | `npm run check`：946 词条 / 64 规则通过；`npm run test:dom` 通过；7 个公开页面采集 4,971 行，可见未命中降至 54 条且均为品牌/人名/价格/UGC |
| T-14 | 首页 FAQ 长文补译 | 补齐「Fiverr 如何运作」10 段 FAQ 长文与 4 个内联链接片段，按文本节点拆分词条，保留链接中文译文与语序；同步 README、CHANGELOG、分析报告、发布流程与术语表 | `npm run check`：960 词条 / 64 规则通过；`npm run test:dom` 通过；实页复验 10 段全部中文、无中英混排，可见未命中 19 条均为品牌/人名/价格/UGC |

### 实页验证记录

- 在真实 Fiverr 首页注入 `dist/fiverr-cn.user.js`：页头（在 Fiverr 接单 / 登录 / 注册 / 企业服务 / 全部分类 / 自由职业者故事 / AI 专家 / 常见问题）、主视觉、分类标签、分类卡片、页脚全部转为中文。
- 控制面板正常出现（`fiverr-cn-panel`），简中 / 繁中 / EN 切换与收起可用，品牌色 `#1dbf73`。
- 点击「数字营销」标签触发 React 重渲染，新出现的分类卡片由 MutationObserver 自动重译，无需刷新。
- 人机验证页 `It needs a human touch` 注入后不创建面板、不翻译，挑战页保护生效。
- 当轮刷新首页触发 PerimeterX 按住式验证，仅完成首页；分类 / 搜索 / Gig / 卖家 / 登录页随后在 T-05 补测。
- 本轮对首页、分类、Gig、卖家主页、登录、注册、卖家入驻 7 个公开页面重新注入 `dist/fiverr-cn.user.js`：面板均正常出现，页面主标题、按钮、筛选项与页脚转为中文。
- 采集 4,971 行文本做词典比对：剩余 599 条未命中，其中 54 条首屏可见；54 条均为品牌名、人名、价格、Gig 标题、评价正文、客户证言等 UGC，界面文案基本清零。
- 修复初始扫描竞态：`panel.init()` 与 `scanner.start()` 之间插入的推荐位/懒加载卡片此前会漏译；现在监听启动后补扫一次 `translateAll()`。
- 登录态页面（订单、收件箱、卖家后台、结算）仍无法在无登录会话的内置浏览器中实页验证，词条为代码级补充，保留在 T-07 / T-08。
- 首页「How Fiverr works」10 段 FAQ 与 4 个内联链接片段补译后，实页复验段落全部为中文，`Check out`、`for a quick walkthrough`、`shows how consistent`、`is there to help` 等片段不再残留；可见未命中 19 条均为品牌名、人名、价格、Gig 标题、客户证言与版权行。
- v0.1.1 最终实页冒烟：在内置浏览器注入最新构建，面板与语义化 ID 正常，简中 / 繁中切换生效，关闭后首页立即还原英文、再次开启恢复中文；FAQ 长文保持完整中文，控制台无脚本自身报错。
- v0.1.2 AI 菜单复验：页头「Connect to your AI」显示为「连接你的 AI」，下拉说明为「直接从你的 AI 工具中搜索 Fiverr 上的顶尖人才。」，链接为「了解 Fiverr MCP」；ChatGPT / Claude 保持原文。
