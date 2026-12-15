/**
 * Fiverr 中文翻译油猴脚本 — 主入口编排模块
 * path: src/main.js
 * version: 0.1.0
 *
 * 职责：识别人机验证页 + 初始化控制面板 + 启动动态监听。
 * PerimeterX 挑战页不注入面板、不翻译，避免干扰验证流程。
 */
((ns) => {
  'use strict';

  function isChallengePage() {
    if (document.title === ns.config.CHALLENGE_TITLE) return true;
    const body = document.body;
    if (!body) return false;
    const text = body.textContent || '';
    return /ERRCODE PX|HUMAN CHALLENGE/.test(text);
  }

  function boot() {
    if (!document.body) {
      // 极端情况下 body 尚未生成：等一拍再初始化
      setTimeout(boot, 100);
      return;
    }
    if (isChallengePage()) return;
    ns.panel.init();
    ns.scanner.start();
    // 初始翻译与监听启动之间可能有异步节点插入（推荐位、懒加载卡片），补扫一次消除竞态
    ns.scanner.translateAll();
  }

  ns.main = { boot, isChallengePage };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})((window.FiverrCN = window.FiverrCN || {}));
