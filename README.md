<div align="center">
  <img src="docs/assets/banner.svg" alt="Fiverr 汉化脚本（离线词典·简繁英切换）· Tampermonkey 油猴脚本" width="100%">
</div>

<div align="center">

**Fiverr 汉化脚本（离线词典·简繁英切换）**  
本地词典 · 零网络请求 · 简 / 繁 / EN 三态 · 动态页面跟随

<p>
  <a href="https://github.com/sutchan/fiverr-cn/raw/main/dist/fiverr-cn.user.js">
    <img src="docs/assets/install-button.svg" alt="一键安装 fiverr-cn.user.js" width="340">
  </a>
</p>

<sub>仓库已公开：可直接一键安装，后续版本由 Tampermonkey 通过 raw 地址自动检查更新。</sub>

[![Version](https://img.shields.io/badge/version-0.2.13-1DBF73?style=flat-square)](VERSION)
[![License](https://img.shields.io/badge/license-MIT-2ea44f?style=flat-square)](LICENSE)
[![Tampermonkey](https://img.shields.io/badge/Tampermonkey-userscript-f27b0b?style=flat-square)](https://www.tampermonkey.net/)
[![Network](https://img.shields.io/badge/network-0%20requests-1DBF73?style=flat-square)](#隐私与安全)
[![Node](https://img.shields.io/badge/Node.js-22.x-339933?style=flat-square&logo=nodedotjs&logoColor=white)](#开发)

[安装](#安装) · [效果](#效果) · [覆盖范围](#覆盖范围) · [工作原理](#工作原理) · [文档](docs/README.md) · [FAQ](docs/FAQ.md) · [支持](.github/SUPPORT.md) · [反馈](https://github.com/sutchan/fiverr-cn/issues)

</div>

当前版本 **0.2.13**（词典 1896 条 / 动态规则 102 条）

Fiverr 的界面文案分散在 React 组件、筛选器、表单提示和异步加载的卡片里，浏览器自带的整页翻译经常把 Gig 标题、评价正文和金额一起翻掉。**fiverr-cn** 换一种做法：只维护一份人工校对过的界面词典，在 DOM 层精确替换稳定 UI 文案，用户生成内容保持原文。

## 项目数据

> 数据快照：2026-12-16。词典与构建数据来自仓库，Stars / Forks 来自 GitHub API。

| 指标 | 当前值 | 口径 |
|------|--------|------|
| 版本 | 0.2.13 | `VERSION` |
| 词典词条 | 1896 | `npm run check` |
| 动态规则 | 102 | `npm run check` |
| 源码模块 | 59 | `scripts/modules.mjs` |
| 公开页词典命中率 | 88.0% | 7 个公开页 4,971 行文本，599 条未命中 |
| 构建产物 | 299.0 KB | `dist/fiverr-cn.user.js` |
| Stars / Forks / Watchers | 0 / 0 / 0 | GitHub API |
| 发行版下载 | 0 | v0.2.12 Release |
| 安装量 | GreasyFork 实时显示（首发 0） | [GreasyFork 统计](https://greasyfork.org/zh-CN/scripts/610967) |
| 仓库访问 / 克隆 | 仅维护者可见 | [Insights → Traffic](https://github.com/sutchan/fiverr-cn/graphs/traffic) |

脚本没有埋点、没有联网上报。GreasyFork 会显示真实安装量；Tampermonkey 直接安装不上报，raw 文件也不计入 GitHub 下载统计，Release 资产下载量只反映手动从 Release 下载的次数。

## 效果

首页注入脚本后，页头、主视觉、分类卡、页脚与控制面板均显示为中文；Gig 标题、评价正文等用户内容不动。

![Fiverr 首页中文界面](docs/assets/homepage-zh.png)

<details>
<summary>面板细节</summary>

![控制面板](docs/assets/panel.png)

</details>

## 为什么用它

- **只翻界面，不翻内容**：Gig 标题、描述、评价、卖家简介保持英文，避免把商业信息翻错。
- **不联网**：`@grant none`，无 `fetch` / `XHR` / WebSocket，页面内容不出浏览器。
- **可还原**：关闭开关即恢复英文原文，不破坏 React 结构与表单值。
- **跟随动态页面**：MutationObserver 监听重渲染与异步加载，筛选、排序、切换分类后新增文案会自动重译。

## 功能

| 能力 | 说明 |
|------|------|
| 实时中文化 | 页头、导航、分类、筛选、排序、Gig 卡片、详情、卖家页、登录注册、卖家入驻、买家工作台、卖家后台与结算页等稳定 UI |
| 三态切换 | 简体中文 / 繁體中文 / English，偏好写入 `localStorage` |
| 动态跟随 | React 局部重渲染、异步加载、无限滚动新增节点自动翻译 |
| 属性翻译 | `placeholder`、`title`、`aria-label`、`alt` 四类展示属性 |
| 面板控制 | 开关、切换语言、收起为胶囊、拖动位置并记忆 |
| 安全边界 | 跳过输入框、下拉框、代码块、可编辑区域、脚本样式与面板自身 |
| 挑战页保护 | 识别 PerimeterX 人机验证页后退出，不注入面板、不干扰验证 |

## 安装

### 一键安装

先安装 [Tampermonkey](https://www.tampermonkey.net/)（Chrome / Edge / Firefox），然后点击：

**[⚡ 一键安装 fiverr-cn.user.js](https://github.com/sutchan/fiverr-cn/raw/main/dist/fiverr-cn.user.js)**

> 仓库已公开，可直接安装。Tampermonkey 支持通过脚本头的 `@updateURL` 自动检查更新；安装过 `0.1.13` 及更早版本的用户需要手动安装一次当前版本，旧版本的更新地址指向不存在的 Release。

### GreasyFork（可查看安装量）

不安装 Tampermonkey 也可以先浏览脚本页；需要统计安装量时，优先从这个入口分发：

- [GreasyFork 脚本页](https://greasyfork.org/zh-CN/scripts/610967-fiverr-%E4%B8%AD%E6%96%87%E7%BF%BB%E8%AF%91)
- [从 GreasyFork 直接安装](https://update.greasyfork.org/scripts/610967/Fiverr%20%E4%B8%AD%E6%96%87%E7%BF%BB%E8%AF%91.user.js)

GreasyFork 会定期从 raw `main` 同步新版本；脚本头的 `@updateURL` 仍指向 raw，两个入口最终更新同一个文件。

### 手动安装（备用）

1. 打开 [`dist/fiverr-cn.user.js`](dist/fiverr-cn.user.js)，点击右上角 **Download raw file**。
2. 打开 Tampermonkey 管理面板 →「添加新脚本」，粘贴文件全部内容并保存。
3. 访问 <https://www.fiverr.com/>、<https://mira.fiverr.com/>、<https://community.fiverr.com/> 或 <https://help.fiverr.com/>，右下角出现「Fiverr 中文翻译」面板即生效。

### 自动更新

脚本头的 `@updateURL` 指向 `raw.githubusercontent.com` 的 `main` 分支构建产物。安装 `0.1.15` 后，Tampermonkey 会按默认周期检查更新；本地词典与规则随新版本自动替换。`0.1.13` 及更早版本的更新地址指向不存在的 Release，必须手动覆盖安装一次。

### 从源码构建

```bash
git clone https://github.com/sutchan/fiverr-cn.git
cd fiverr-cn
npm ci
npm run build
```

产物在 `dist/fiverr-cn.user.js`，拖入浏览器或粘贴到 Tampermonkey 即可。

## 使用

| 操作 | 说明 |
|------|------|
| 开关 | 关闭后恢复当前英文原文；再次开启按当前语言重译 |
| 简中 / 繁中 / EN | 切换目标语言；`EN` 等同关闭翻译并还原原文 |
| 收起 / 展开 | 收起为「Fiverr 中译」小胶囊，不遮挡页面 |
| 拖动 | 按住面板标题栏拖动，位置自动记忆并限制在视口内 |

设置保存在 `fiverr-cn:settings`，清除站点数据会恢复默认。

## 覆盖范围

| 页面 | 状态 | 实页校对结果 |
|------|------|--------------|
| 首页 | ✅ 已实测 | 可见未命中 19 条（窄屏布局），均为品牌名、客户证言与版权行；FAQ 长文已全部中文化 |
| 分类页 | ✅ 已实测 | 可见未命中 4 条，均为品牌/版权/图片 alt；服务菜单、筛选项已中文化 |
| 搜索列表 | ⚠️ 待验证 | 匿名访问 `/search` 返回 404；词条与分类列表共用，待取得有效结果页 |
| Gig 详情 | ✅ 已实测 | 可见未命中 41 条，均为套餐名、Gig 标题、卖家名、价格、评价等 UGC |
| 卖家主页 | ✅ 已实测 | 可见未命中 36 条，均为简介、作品集、套餐名与评价等 UGC |
| 登录 / 注册 | ✅ 已实测 | 各剩 3 条品牌/版权；分段标题已按中文语序重排 |
| 卖家入驻 | ✅ 已实测 | 剩 11 条客户证言与人名；主标题按两段文本分别翻译 |
| 买家工作台 | 🟡 词条已内置 | 订单、收件箱、设置、评价与发票；缺登录态实页验证 |
| 卖家后台 | 🟡 词条已内置 | Dashboard、Gig 管理、Analytics、Earnings、提现；缺登录态实页验证 |
| 结算付款 | 🟡 词条已内置 | Checkout、卡信息、账单地址、优惠码、支付结果；缺登录态实页验证 |
| Fiverr Pro 方案 | 🟡 词条已内置 | Pro Essential 升级弹窗、方案对比表、寻源与项目管理落地页；缺登录态实页验证 |
| 社区问答站 | 🟡 词条已内置 | `community.fiverr.com` 首页标语、论坛排序标签、版块名与话题标签；帖子正文、回复与用户名保持原文 |
| 信任与安全 | 🟡 词条已内置 | `/trust_safety` 评价体系、卖家等级、支付与沟通安全三段全部中文化 |
| 社会影响 | 🟡 词条已内置 | `/social-impact` 三大关注领域、公益数据一览与重点项目标题；合作伙伴证言与署名保持原文 |
| 帮助中心 | 🟡 词条已内置 | `help.fiverr.com` 首页搜索、七个分类入口与通用按钮；知识库文章标题按需分批补 |
| 登录域 SSO | 🟡 词条已内置 | `auth.fiverr.com/login` 社交登录、密码显隐、找回密码三步与输入校验提示（含 `${provider}` 连接失败规则） |
| 客服聊天窗 | ⏸ 暂不生效 | Forethought 组件在跨源 iframe 内且脚本头带 `@noframes`，词条已备但需单独注入方案 |
| 人机验证页 | ⏸ 主动跳过 | 不翻译、不注入，避免干扰验证 |

> 统计口径：对 7 个公开页面采集 4,971 行文本，词典命中后剩余 599 条未命中，其中仅 54 条在首屏可见；54 条中绝大多数是品牌名、人名、价格与 UGC，界面文案已基本清零。

**不翻译**：Gig 标题与描述、评价正文、卖家简介等用户生成内容；金额、评分、评价数、结果数保持原样。

## 工作原理

![工作流程](docs/assets/architecture.svg)

1. **精确词条**：稳定 UI 文案按页面域拆分到 `src/dict/*.js`，大小写不敏感，查询前统一弯引号、不换行空格与零宽字符。
2. **正则规则**：带数字、日期、复数、动态计数的文案走 `src/dict/patterns.js`，规则不使用 `g` / `y`，避免 `lastIndex` 状态污染。
3. **长文本保护**：超过 1500 字符的节点跳过，避免把整段营销文案误当 UI。
4. **动态监听**：160ms 防抖，`body` 被替换时自动重新挂载。
5. **安全写入**：只改文本节点的 `nodeValue` / 展示属性，不使用 `innerHTML`、`eval`、`new Function`。

## 隐私与安全

- `@grant none`：不申请任何油猴特权 API。
- 无 `fetch` / `XMLHttpRequest` / WebSocket：页面内容不出浏览器。
- 仅使用 `localStorage` 保存语言与开关偏好。
- 不读取、不提交登录凭据、订单与支付信息。
- 不绕过登录、人机验证、付费墙或地区限制。

详见 [SECURITY.md](SECURITY.md)。

## 开发

环境要求：Node.js 22.x、npm ≥ 10。

```bash
npm ci
npm run build        # 合并 src/ 生成 dist/fiverr-cn.user.js
npm run check        # 语法 / 行数 / ID / 词典 / 术语 / 版本 / 抽样
npm run test:dom     # jsdom 回归：动态重译、还原、语言切换、面板隔离、body 重建
npm run test:bundle  # 直接执行生产构建，验证入口与首屏翻译
npm test             # check + dom-test + bundle-test
```

发布前同时运行 `npm run build`，确保 `dist/` 与源码一致。CI 见 [`check.yml`](.github/workflows/check.yml)：`check` job 全绿后，`release` job 仅在 `VERSION` 已 bump（高于最新 Release）时自动补建 `vX.Y.Z` 标签并发布 GitHub Release（附 `dist/fiverr-cn.user.js`），未 bump 或已发布则自动跳过。细节见[发布流程](docs/发布流程.md)。

## 目录

```text
VERSION                   版本号唯一来源
src/main.js               主入口：验证页识别 + 面板 + 扫描器
src/core/                 配置、词典容器、翻译引擎
src/dict/                 按页面域拆分的词条与动态规则
src/scan/                 文本、属性扫描，MutationObserver 与 body 重挂
src/panel/                控制面板、DOM 构建、样式、拖动、偏好存储
scripts/                  构建、源码/词典校验、版本、抽样、DOM/构建回归、采集
docs/                     分析、规范、架构、术语、开发、测试、发布等文档
dist/fiverr-cn.user.js    构建产物（入库）
```

## 文档

完整索引见 [docs/README.md](docs/README.md)。建议阅读顺序：

1. [docs/分析报告.md](docs/分析报告.md) — 目标站点与翻译边界
2. [docs/项目规范.md](docs/项目规范.md) — 约束性纲领
3. [docs/架构设计.md](docs/架构设计.md) — 模块与数据流
4. [docs/术语表.md](docs/术语表.md) — 译名权威与不译清单
5. [docs/开发指南.md](docs/开发指南.md) — 本地开发与调试
6. [docs/测试与质量门禁.md](docs/测试与质量门禁.md) — 验收标准

## 已知限制

- Fiverr 使用 PerimeterX，部分网络环境会触发「按住」式人机验证；脚本会主动跳过挑战页。
- Fiverr 存在 A/B 实验与文案改版，个别文案可能短期未覆盖。
- 登录后工作台、卖家后台与结算页已内置词条，但缺少登录态实页回归；Mira 公共落地页已接入，应用内深层页面待回归；`pro.fiverr.com` 自 0.2.12 起纳入 `@match`，尚未做实页注入回归。
- 主要面向桌面浏览器；移动端浏览器 + 油猴组合未做完整验证。

## 贡献

欢迎补充词条、规则与文档。开始前请阅读 [CONTRIBUTING.md](.github/CONTRIBUTING.md) 与 [docs/项目规范.md](docs/项目规范.md)。

## 许可证

[MIT](LICENSE) © 2026 sutchan

## 致谢

架构参考 [Vercel-cn](https://github.com/sutchan/vercel-cn) 的模块拆分、构建与质量门禁实践。

---

> 本项目为个人学习与使用的中文界面辅助工具，与 Fiverr International Ltd. 无隶属关系。Fiverr 名称与界面文案版权归其权利人所有。

<sub>关键词：Fiverr 汉化 · Fiverr 中文 · Fiverr 翻译 · Fiverr 中文插件 · Fiverr 中文化 · 离线词典 · 简繁英切换 · 油猴脚本 · Tampermonkey 用户脚本 · Fiverr Chinese Translator · userscript</sub>
