# Fiverr 中文翻译（fiverr-cn）

把 fiverr.com 的英文界面实时翻译为中文的 Tampermonkey 用户脚本。采用**本地词典 + 精确词条 + 正则规则**，不联网、不上传页面内容；支持简体中文、繁体中文与英文原文三态切换。

当前版本：**0.1.0**（词典 436 条 / 动态规则 49 条）

> **仓库状态**：本次提交为项目文档体系。脚本源码、`dist/` 构建产物与 CI 工作流位于项目代码目录，待同步后补入；安装与命令说明以完整项目为准。

## 功能特性

- **界面中文化**：页头、页脚、导航、分类、筛选器、排序、Gig 卡片、Gig 详情、卖家主页、登录页等稳定 UI。
- **三态切换**：简体中文 / 繁體中文 / English，偏好保存在本地 `localStorage`。
- **动态重译**：MutationObserver 监听 React 局部重渲染与异步加载，新出现的文案自动翻译。
- **属性翻译**：`placeholder`、`title`、`aria-label`、`alt` 四类展示属性同步处理。
- **可还原**：关闭翻译即恢复英文原文，不破坏页面结构与表单值。
- **挑战页保护**：识别 PerimeterX 人机验证页后直接退出，不注入面板、不干扰验证。
- **隐私优先**：`@grant none`，无网络请求、无遥测、无远程词典。

## 安装

1. 安装 [Tampermonkey](https://www.tampermonkey.net/)（Chrome / Edge / Firefox）。
2. 打开 Tampermonkey 管理面板 →「添加新脚本」。
3. 粘贴 `dist/fiverr-cn.user.js` 的全部内容并保存；或直接把该文件拖入浏览器。
4. 打开 <https://www.fiverr.com/>，右下角出现「Fiverr 中文翻译」面板即生效。

> 从源码构建：`npm install && npm run build`，产物在 `dist/fiverr-cn.user.js`。

## 使用

- 面板开关：开启 / 关闭翻译。
- 语言按钮：`简中` / `繁中` / `EN`。
- 拖动面板标题可移动位置；「−」收起面板。
- 设置保存在 `fiverr-cn:settings`，清除站点数据会恢复默认。

## 覆盖范围

| 页面 | 状态 | 说明 |
|------|------|------|
| 首页 | ✅ 已覆盖 | 页头、主视觉、分类卡、推荐、FAQ、页脚 |
| 分类 / 搜索列表 | ✅ 已覆盖 | 筛选、排序、Gig 卡片、结果数、分页 |
| Gig 详情 | ✅ 已覆盖 | 套餐、交付、评价区、卖家卡片、推荐位 |
| 卖家主页 | ✅ 已覆盖 | 资料、技能、作品集、评价、联系方式 |
| 登录页 | ✅ 已覆盖 | 登录 / 注册入口、第三方登录、条款提示 |
| 人机验证页 | ⏸ 主动跳过 | 不翻译、不注入，避免干扰验证 |
| 登录后工作台 | ⏳ 待覆盖 | 订单、收件箱、设置 |
| 卖家后台 | ⏳ 待覆盖 | 经营分析、Gig 管理 |

**不翻译**：Gig 标题与描述、评价正文、卖家简介等用户生成内容；金额、评分、评价数、结果数保持原样。

## 翻译策略

1. **精确词条**：稳定 UI 文案按页面域拆分到 `src/dict/*.js`，大小写不敏感，查询前统一弯引号、不换行空格与零宽字符。
2. **正则规则**：带数字、日期、复数、动态计数的文案走 `src/dict/patterns.js`，规则不使用 `g` / `y`，避免 `lastIndex` 状态污染。
3. **长文本保护**：超过 1500 字符的节点跳过，避免把整段营销文案误当 UI。
4. **动态监听**：160ms 防抖，body 被替换时自动重新挂载。
5. **安全写入**：只改 `textContent` / 展示属性，不使用 `innerHTML`、`eval`、`new Function`。

## 隐私与权限

- `@grant none`：不申请任何油猴特权 API。
- 无 `fetch` / `XMLHttpRequest` / WebSocket：页面内容不出浏览器。
- 仅使用 `localStorage` 保存语言与开关偏好。
- 不读取、不提交登录凭据、订单与支付信息。

详见 [SECURITY.md](SECURITY.md)。

## 开发

环境要求：Node.js 22+、npm 10+。

```bash
npm install
npm run build       # 合并 src/ 生成 dist/fiverr-cn.user.js
npm run check       # 语法 / 规范 / 词典 / 版本门禁
npm run test:dom    # jsdom 回归
npm run version:sync
npm run version:check
```

目录结构：

```text
src/
  core/       配置、词典容器、翻译引擎
  dict/       按页面域拆分的词条与规则
  scan/       文本节点与属性扫描、MutationObserver
  panel/      控制面板、样式、拖动、偏好存储
  main.js     启动编排与挑战页识别
scripts/      构建、校验、版本、抽样、DOM 回归、采集
docs/         分析、规范、架构、术语、开发、测试、发布等文档
dist/         构建产物（入库）
```

## 文档

完整文档索引见 [docs/README.md](docs/README.md)。建议阅读顺序：

1. [docs/分析报告.md](docs/分析报告.md) — 目标站点与翻译边界
2. [docs/项目规范.md](docs/项目规范.md) — 约束性纲领
3. [docs/架构设计.md](docs/架构设计.md) — 模块与数据流
4. [docs/术语表.md](docs/术语表.md) — 译名权威
5. [docs/开发指南.md](docs/开发指南.md) — 本地开发与调试
6. [docs/测试与质量门禁.md](docs/测试与质量门禁.md) — 验收标准

## 版本与发布

版本号唯一来源为根目录 `VERSION`。发布流程见 [docs/发布流程.md](docs/发布流程.md)；变更记录见 [CHANGELOG.md](CHANGELOG.md)。

## 已知限制

- Fiverr 使用 PerimeterX，部分网络环境会触发「按住」式人机验证；脚本会主动跳过挑战页。
- Fiverr 存在 A/B 实验与文案改版，个别文案可能短期未覆盖。
- 登录后工作台、卖家后台与 `pro.fiverr.com` 暂未纳入 `@match`。
- 主要面向桌面浏览器；移动端浏览器 + 油猴组合未做完整验证。

## 贡献

欢迎补充词条、规则与文档。开始前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 与 [docs/项目规范.md](docs/项目规范.md)。

## 许可证

[MIT](LICENSE) © 2026 sutchan

## 致谢

架构参考 [Vercel-cn](https://github.com/sutchan/vercel-cn) 的模块拆分、构建与质量门禁实践。
