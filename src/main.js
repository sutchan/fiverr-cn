/**
 * Fiverr 中文翻译油猴脚本 — 主入口编排模块
 * path: src/main.js
 * version: 0.1.1
 *
 * 职责：识别人机验证页 + 初始化控制面板 + 启动动态监听。
 * PerimeterX 挑战页不注入面板、不翻译，避免干扰验证流程。
 */
((ns) => {
  'use strict';

  const MAX_BOOT_RETRIES = 50; // body 最多等待 5 秒，避免异常页面无限定时器
  const CHALLENGE_RE = /ERRCODE PX|HUMAN CHALLENGE/i;

  function isChallengePage() {
    if (document.title === ns.config.CHALLENGE_TITLE) return true;
    if (CHALLENGE_RE.test(document.title)) return true;
    const body = document.body;
    if (!body) return false;
    // 只看可见正文前 4000 字符，避免把脚本/JSON 中的字样误判为挑战页
    const text = (body.innerText || body.textContent || '').slice(0, 4000);
    return CHALLENGE_RE.test(text);
  }

  function boot(attempt) {
    const tries = Number.isInteger(attempt) ? attempt : 0;
    if (!document.body) {
      if (tries >= MAX_BOOT_RETRIES) return;
      setTimeout(() => boot(tries + 1), 100);
      return;
    }
    if (isChallengePage()) return;
    ns.panel.init();
    ns.scanner.start();
    // 初始翻译与监听启动之间可能有异步节点插入（推荐位、懒加载卡片），补扫一次消除竞态
    ns.scanner.translateAll();
  }

  ns.main = { boot: () => boot(0), isChallengePage };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => boot(0), { once: true });
  } else {
    boot(0);
  }
})((window.FiverrCN = window.FiverrCN || {}));
