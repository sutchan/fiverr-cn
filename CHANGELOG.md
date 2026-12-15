# 变更日志

本项目遵循 [SemVer](https://semver.org/lang/zh-CN/)，格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)。版本号唯一来源为根目录 `VERSION`。

## [Unreleased]

### 变更

- 仓库同步完整源码、构建产物、依赖锁文件与 GitHub Actions 检查工作流。
- README 增加项目横幅、实测截图、状态徽章、一键安装按钮、安装指引与静态架构图。
- 贡献指南迁入 `.github/CONTRIBUTING.md`，新增 `.github/SUPPORT.md` 与 Dependabot 配置，并同步更新全仓链接。
- 补充 `.gitattributes` 与 Issue 模板导航配置，统一换行与反馈入口。

### 计划

- 完成分类、搜索、Gig、卖家、登录页的最终版本实页回归。
- 补充买家工作台与卖家后台词条（需登录态与授权）。
- 评估 `pro.fiverr.com` 子域术语差异。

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
