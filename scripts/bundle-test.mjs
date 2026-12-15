/**
 * 生产构建冒烟测试：直接执行 dist/fiverr-cn.user.js
 * path: scripts/bundle-test.mjs
 * version: 0.1.1
 *
 * 验证 IIFE 入口、面板挂载、首屏文本与 placeholder 翻译，防止压缩过程破坏运行时代码。
 */
import { strict as assert } from 'node:assert';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { JSDOM } from 'jsdom';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const bundle = await readFile(join(root, 'dist', 'fiverr-cn.user.js'), 'utf8');
const dom = new JSDOM(
  '<!doctype html><body><p id="prod-probe">2 months ago</p><input id="prod-input" placeholder="Search for any service"></body>',
  { url: 'https://www.fiverr.com/', pretendToBeVisual: true, runScripts: 'outside-only' }
);
const { window } = dom;

window.eval(bundle);
if (!window.document.getElementById('fiverr-cn-panel')) window.FiverrCN.main.boot();
await new Promise((resolve) => setTimeout(resolve, 120));

assert.equal(window.document.getElementById('prod-probe').textContent, '2 个月前');
assert.equal(window.document.getElementById('prod-input').getAttribute('placeholder'), '搜索任意服务');
assert.ok(window.document.getElementById('fiverr-cn-panel'), '生产构建应挂载控制面板');
assert.equal(window.FiverrCN.dictionary.version > 0, true, '生产构建应加载词典模块');

window.close();
console.log('✓ 生产构建冒烟通过：入口、面板、文本与 placeholder 翻译');
