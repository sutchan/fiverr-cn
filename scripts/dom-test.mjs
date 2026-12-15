/**
 * DOM 回归测试：文本 / 属性翻译、动态重译、还原、语言切换、跳过区域与面板隔离
 * path: scripts/dom-test.mjs
 * version: 0.1.1
 *
 * 用 jsdom 加载最小模块集，验证 scanner 对同一节点被页面改写后仍能重译，
 * 以及属性变更监听、关闭开关后的原文还原；并覆盖面板语义化 ID、面板自身不被翻译。
 */
import { strict as assert } from 'node:assert';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { JSDOM } from 'jsdom';
import { MODULES } from './modules.mjs';
import { runLifecycleTests } from './dom-lifecycle-test.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const dom = new JSDOM(
  `<!doctype html><body>
    <p id="t">2 months ago</p>
    <p id="date">Member since Aug 2018</p>
    <p id="review">12,804 reviews for this Gig 4.9</p>
    <select id="s"><option>English</option></select>
    <input id="i" placeholder="Search for any service" title="Search reviews" aria-label="Sidebar menu">
    <img id="img" alt="Vetted Pro">
    <input id="pad" placeholder="  Search for any service  ">
    <p id="cta">Are you a <span style="font-style: italic">freelancer</span> looking for work?</p>
    <p id="linked">Eligible freelancers can <a href="#apply">apply</a> to be Pro freelancers.</p>
    <p id="linked-raw">This sentence mentions a <a href="#raw">special</a> term but has no dictionary entry, so the whole block must stay untouched.</p>
    <div data-fc-skip><p id="skip">2 months ago</p></div>
  </body>`,
  { url: 'https://www.fiverr.com/', pretendToBeVisual: true, runScripts: 'outside-only' }
);
const { window } = dom;
for (const name of MODULES) {
  if (name === 'main') continue;
  window.eval(await readFile(join(root, 'src', name + '.js'), 'utf8'));
}
const ns = window.FiverrCN;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

ns.scanner.enabled = true;
ns.scanner.lang = 'zh-CN';
ns.scanner.translateAll();
ns.scanner.start();

const text = window.document.querySelector('#t');
const date = window.document.querySelector('#date');
const review = window.document.querySelector('#review');
const input = window.document.querySelector('#i');
const img = window.document.querySelector('#img');
const pad = window.document.querySelector('#pad');
const skip = window.document.querySelector('#skip');
const cta = window.document.querySelector('#cta');
const linked = window.document.querySelector('#linked');
const linkedRaw = window.document.querySelector('#linked-raw');
const linkedRawText = linkedRaw.textContent.replace(/\s+/g, ' ').trim();

assert.equal(text.textContent, '2 个月前');
assert.equal(date.textContent, '2018年8月加入');
assert.equal(review.textContent, '本服务共 12,804 条评价 4.9');
assert.equal(skip.textContent, '2 months ago');

// 四类展示属性通道：placeholder / title / aria-label / alt 均参与翻译
assert.equal(input.getAttribute('placeholder'), '搜索任意服务');
assert.equal(input.getAttribute('title'), '搜索评价');
assert.equal(input.getAttribute('aria-label'), '侧边菜单');
assert.equal(img.getAttribute('alt'), '认证 Pro');
// 属性首尾空白保真（scanner-attrs 只替换正文，前后空格必须原样保留）
assert.equal(pad.getAttribute('placeholder'), '  搜索任意服务  ');

// 行内标签拆开的句子：整块匹配后不得残留半句中文
assert.equal(cta.textContent, '你是自由职业者，正在寻找工作机会吗？');

// 含链接的整句：链接节点保留、文案由占位符指定
assert.equal(linked.textContent, '符合条件的自由职业者可以申请成为 Pro 自由职业者。');
assert.equal(linked.querySelector('a').textContent, '申请');
assert.equal(linked.querySelector('a').getAttribute('href'), '#apply');
// 含链接但未收录的长句：整块保持原文，绝不逐词译出半句
assert.equal(linkedRaw.textContent.replace(/\s+/g, ' ').trim(), linkedRawText);

// 原生 select：select 本体跳过，option 文案参与翻译
const opt = window.document.querySelector('#s').options[0];
assert.equal(opt.textContent, '英语');

// 同一文本节点被页面改写：应重新翻译
text.firstChild.nodeValue = '3 months ago';
await wait(320);
assert.equal(text.textContent, '3 个月前');

// 同一元素的属性被页面改写：应重新翻译
input.setAttribute('placeholder', 'Search reviews');
await wait(320);
assert.equal(input.getAttribute('placeholder'), '搜索评价');

// 关闭开关：还原为页面当前原文，而不是首次翻译时的旧值
ns.scanner.applyState({ enabled: false, lang: 'zh-CN' });
assert.equal(text.textContent, '3 months ago');
ns.scanner.translateAll();
assert.equal(text.textContent, '3 months ago', '关闭状态下全量扫描不得重新翻译');
assert.equal(opt.textContent, 'English');
assert.equal(input.getAttribute('placeholder'), 'Search reviews');
assert.equal(input.getAttribute('title'), 'Search reviews');
assert.equal(input.getAttribute('aria-label'), 'Sidebar menu');
assert.equal(img.getAttribute('alt'), 'Vetted Pro');
// 还原必须拿回带首尾空格的原始串，而不是 trim 后的值
assert.equal(pad.getAttribute('placeholder'), '  Search for any service  ');
assert.equal(skip.textContent, '2 months ago');
// 整块替换过的句子要还原原始结构（行内标签仍在）
assert.equal(cta.textContent.replace(/\s+/g, ' ').trim(), 'Are you a freelancer looking for work?');
assert.ok(cta.querySelector('span'), '还原后行内标签应保留');
assert.equal(linked.textContent.replace(/\s+/g, ' ').trim(), 'Eligible freelancers can apply to be Pro freelancers.');
assert.equal(linked.querySelector('a').textContent, 'apply');

// 切换繁体：重新翻译为繁体用词
ns.scanner.applyState({ enabled: true, lang: 'zh-TW' });
assert.equal(text.textContent, '3 個月前');
assert.equal(opt.textContent, '英語');
assert.equal(input.getAttribute('placeholder'), '搜尋評價');
assert.equal(input.getAttribute('title'), '搜尋評價');
assert.equal(input.getAttribute('aria-label'), '側邊選單');
assert.equal(img.getAttribute('alt'), '認證 Pro');
assert.equal(pad.getAttribute('placeholder'), '  搜尋任意服務  ');
assert.equal(skip.textContent, '2 months ago');
assert.equal(cta.textContent, '你是自由工作者，正在尋找工作機會嗎？');
assert.equal(linked.textContent, '符合條件的自由工作者可以申請成為 Pro 自由工作者。');

ns.scanner.stop();

// 面板：语义化 ID、面板自身不参与翻译、收起与开关状态
ns.panel.init();
const host = window.document.getElementById('fiverr-cn-panel');
assert.ok(host, '面板宿主应存在');
for (const id of [
  'fiverr-cn-panel-head',
  'fiverr-cn-panel-title',
  'fiverr-cn-panel-collapse',
  'fiverr-cn-panel-toggle',
  'fiverr-cn-panel-track',
  'fiverr-cn-panel-lang-group',
  'fiverr-cn-panel-lang-zh-cn',
  'fiverr-cn-panel-lang-en',
  'fiverr-cn-panel-note',
  'fiverr-cn-panel-footer',
  'fiverr-cn-panel-version',
]) {
  assert.ok(window.document.getElementById(id), '缺少语义化 ID: ' + id);
}

// 页面文本「English」应被翻译，面板语言按钮文字必须保持原文
const probe = window.document.createElement('p');
probe.id = 'probe-english';
probe.textContent = 'English';
window.document.body.appendChild(probe);
ns.scanner.start();
ns.scanner.applyState({ enabled: true, lang: 'zh-CN' });
assert.equal(probe.textContent, '英语');
assert.equal(window.document.getElementById('fiverr-cn-panel-title').textContent, 'Fiverr 中文翻译');
assert.equal(window.document.getElementById('fiverr-cn-panel-lang-en').textContent, 'EN');

// 收起面板：标题缩写、语言组隐藏
window.document.getElementById('fiverr-cn-panel-collapse').click();
assert.equal(window.document.getElementById('fiverr-cn-panel-title').textContent, 'Fiverr 中译');
assert.equal(window.document.getElementById('fiverr-cn-panel-lang-group').style.display, 'none');

// 关闭开关：页面文本还原为英文，面板文案不受影响
const toggle = window.document.getElementById('fiverr-cn-panel-toggle');
toggle.checked = false;
toggle.dispatchEvent(new window.Event('change'));
assert.equal(probe.textContent, 'English');
assert.equal(window.document.getElementById('fiverr-cn-panel-title').textContent, 'Fiverr 中译');

// 面板拖动把手：松手后恢复 grab，并验证 attach 幂等（一次 pointerup 只落盘一次）
const handle = window.document.getElementById('fiverr-cn-panel-head');
let saveCount = 0;
const originalSave = ns.panelStore.save;
try {
  ns.panelStore.save = (s) => {
    saveCount += 1;
    return originalSave(s);
  };
  ns.panelMove.attach(host, handle); // 重复 attach，应被幂等 guard 拦截
  handle.dispatchEvent(new window.MouseEvent('pointerdown', {
    button: 0, clientX: 100, clientY: 100, bubbles: true, cancelable: true,
  }));
  assert.equal(handle.style.cursor, 'grabbing', '按下时把手应为 grabbing');
  window.dispatchEvent(new window.Event('pointerup'));
  assert.equal(handle.style.cursor, 'grab', '松手后必须恢复 grab');
  assert.equal(saveCount, 1, '重复 attach 不应叠加 pointerup 监听');
} finally {
  ns.panelStore.save = originalSave;
}

// 动态重扫与 body 整体替换：面板应重建，新节点与属性应继续翻译
await runLifecycleTests(ns, window, wait);

ns.scanner.stop();
window.close();
console.log('✓ DOM 回归通过：文本 / 属性重译、还原、简繁切换、跳过区域、面板语义化 ID、翻译隔离、拖动幂等、body 重建与词典热更新');
