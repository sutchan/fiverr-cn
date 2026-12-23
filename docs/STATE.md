# 接力状态（STATE）

> 本文件只记录「上轮停靠点 / 下一步 / 已知坑」，不维护任务项。
> 任务唯一来源：[tasks.md](tasks.md)；已完成任务归档：[tasks-done.md](tasks-done.md)。
> 初始版本：0.2.14（创建 `PROMPT.md` 时建立）。

## 当前快照

| 项 | 值 |
|----|----|
| 版本 | 0.2.15 |
| 当前进行中 | T-05 浏览器实页回归 |
| 待办 | T-07 买家工作台、T-08 卖家后台、T-55 卖家主页实页校验 |
| 下一轮第一件事 | 推送后盯 CI 自动发版 v0.2.15，核对 Release 资产 `fiverr-cn.user.js` |

## 已知坑

- 搜索页匿名 `/search?query=` 返回 404，结果页样本未取得（B-05）。
- 2026-12-18 实测：匿名访问首页与搜索页均返回 HTTP 403（PerimeterX 拦截），无法取得有效结果页样本。
- T-55 卖家公开主页匿名抓取被 PerimeterX 拦截，需登录态或页面快照；词条与规则为静态比对补入，待实页校正。
- T-07 / T-08 词条已内置，但缺登录态实页回归。
- PerimeterX 挑战页 `It needs a human touch`：脚本按设计退出，不自动化绕过。
- `dist/` 由 `npm run build` 生成；改版本或源码后需重建，否则 `git diff --exit-code` 失败。
- GitHub Actions 可能因账号计费 / 配额未启动，发布前以本地等价门禁为准并注明原因。
- 移动端浏览器 + 油猴组合未做完整验证（`测试与质量门禁.md` §8）。

## 交接记录

（每轮结束追加：本轮做了什么 / 下一步 / 新增坑；勿在此写任务项。）

### 2026-12-18 · 第 1 轮

- 读取 `tasks.md` / `STATE.md`；实查版本 0.2.14、工作区干净；本地门禁全绿（build / check / version:check / test:dom / test:bundle）。
- 实测匿名访问 `https://www.fiverr.com/` 与 `/search?query=logo%20design` 均 HTTP 403，确认 T-05 剩余搜索页补测被 PerimeterX 拦截，无法推进。
- 全部待办（T-07 / T-08 / T-53）同样依赖登录态或页面快照，当前无「未完成且未被阻塞」的任务；按停止条件停下，等待用户决策。

### 2026-12-23 · 第 2 轮

- 卖家主页两批词典改动合并为 0.2.15：10 条主页标签 + 8 条响应时间规则（第一批），`Based on N reviews`、`Highly rated for X` 规则与 `Reviews as Buyer`（第二批）；抽样补 9 条，本地 `check / test:dom / test:bundle / version:check` 全绿。
- 对齐远端 main（`a9557071`）：补回 `PROMPT.md`、`docs/STATE.md`、`fiverr-cn.code-workspace` 与文档索引；T-53 归档为 T-53/T-56，实页校验转 T-55。
- 推送路径：T5820 收 bundle 后推送；阻塞项仍为登录态 / 页面快照，PerimeterX 不绕过。
