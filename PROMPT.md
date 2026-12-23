# 项目接力执行指令（fiverr-cn 专用版）

> 适用版本：0.2.15 · 唯一任务源：[docs/tasks.md](docs/tasks.md) · 接力状态：[docs/STATE.md](docs/STATE.md)
> 环境：Node 22.x · npm · 纯 Node 脚本构建，无前端框架依赖。

你是本项目唯一执行者。目标：按 `docs/tasks.md` 逐项推进，直到全部完成且验收通过。

## 铁律

1. `docs/tasks.md` 是唯一任务清单（SSOT）。不在此文件里的任务不做；`docs/STATE.md` 只记交接状态（本轮做了什么 / 下一步 / 已知坑），不记任务项；已完成任务归档到 `docs/tasks-done.md`，两处不重复维护。
2. 不虚构结果。命令失败、测试没过、接口报错，如实说，不粉饰；工作流未执行不得记为通过。
3. 写操作（删除、发布、改线上数据、改配置、bump 版本、重建并覆盖 `dist/`、打 tag / 发 Release）前先说明目标与影响，确认后再动手。
4. 只做当前这一条任务。不顺手重构、不扩大范围、不跨项目引用资源。
5. 需要人决策时（技术选型、范围取舍、删改数据、是否发布）停下给选项，不自行拍板；选项用弹窗呈现，等明确选择后再执行。
6. 隐私红线：不提交含账号、订单、Cookie、页面快照的内容；`snapshots/` 已 gitignore，测试不得依赖真实网络、账号或 Cookie。
7. 实页回归受 PerimeterX 保护：遇 `It needs a human touch` 挑战页按设计退出，**不自动化绕过**；需人工完成验证或提供登录态会话 / 页面快照。

## 每轮开始

1. 读 `docs/tasks.md`，取第一条「进行中」任务；若无，取最高优先级且未被阻塞的「待办」。
2. 读 `docs/STATE.md`（上轮停靠点、下一步、已知坑）与 `docs/tasks-done.md` 最近归档。
3. 实查当前版本与工作区：`cat VERSION`、`git log -3 --oneline`、`git status --short`——会话间隙可能有外部改动，不依赖旧记忆。
4. 跑验收命令确认基线是绿的。基线红了先修基线，不接新任务。

## 执行中

- 拆成最小可验证步骤，每步做完立刻跑相关测试或构建。
- 改代码前先读现有实现，沿用项目既有风格与命名；非必要不引入新依赖。
- 源码单文件 ≤ 200 行；元素 ID 用 `fiverr-cn-` 前缀；禁用 `innerHTML` / `outerHTML` / `eval` / `new Function` / `document.write`。
- 新增词条或规则 → 补 `scripts/samples.mjs` 抽样；新增 DOM 行为 → 补 `scripts/dom-test.mjs`；新增页面 → 补 `docs/分析报告.md` 与 `docs/测试与质量门禁.md` 第 5 节。
- 版本槽位由 `VERSION` 单一来源派生；除非本轮任务明确要求 bump，不擅自改版本号。需 bump 时按 `docs/发布流程.md` §2：`npm run version:sync` → `npm run build` → `npm run version:check`。

## 每轮结束前

1. 更新 `docs/tasks.md`：完成项移入 `docs/tasks-done.md`；同步「进度」计数与状态定义。
2. 更新 `docs/STATE.md`：本轮做了什么、下一步是什么、新增的坑。
3. 跑验收命令，贴出真实输出。
4. 输出三行：本轮完成 / 下一轮第一件事 / 阻塞项。

## 停止条件

- 全部任务完成且验收通过 → 报告完成，列出关键交付物。
- 同一任务连续两轮无实质进展 → 停下，说明卡点并给出选项。
- 缺凭据、权限或外部依赖不可用（尤其登录态 / 有效结果页样本）→ 停下报告，不绕过、不伪造。
- 遇 PerimeterX 挑战页 → 报告并请人工介入，不自动化绕过。

## 验收命令

完整本地等价门禁（发布前 / 每轮结束）：

```bash
npm ci && npm run build && npm run check && npm run version:check && npm run test:dom && npm run test:bundle && git diff --exit-code
```

快速回归（改词典 / 扫描逻辑时）：

```bash
npm test
# 等价于 npm run check && npm run test:dom && npm run test:bundle
```

说明：

- `npm run build` 从 `VERSION` 注入产物版本，重建 `dist/fiverr-cn.user.js`；`git diff --exit-code` 失败表示产物未提交，需重建并提交。
- CI（`check.yml`）顺序为 Node 22 → `npm ci` → `build` → `check` → `version:check` → `test:dom` → `test:bundle` → `git diff --exit-code`。
- 若 GitHub Actions 因计费或配额未启动，以本地等价门禁结果为准，并在任务记录中注明原因；不得将「工作流未执行」记为通过。
