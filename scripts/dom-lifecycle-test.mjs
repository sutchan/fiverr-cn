/**
 * DOM 生命周期回归：手动 rescan、body 整体替换、面板重建与词典热更新
 * path: scripts/dom-lifecycle-test.mjs
 * version: 0.1.1
 */
import { strict as assert } from 'node:assert';

export async function runLifecycleTests(ns, window, wait) {
  ns.scanner.start();
  const state = ns.panel.getState();
  state.enabled = true;
  state.lang = 'zh-CN';
  state.collapsed = false;
  ns.panel.setState(state);

  const dynamic = window.document.createElement('p');
  dynamic.id = 'dynamic-rescan';
  dynamic.textContent = '2 months ago';
  window.document.body.appendChild(dynamic);
  ns.scanner.rescan();
  assert.equal(dynamic.textContent, '2 个月前', 'rescan() 应手动触发全量翻译');

  const newBody = window.document.createElement('body');
  const afterBody = window.document.createElement('p');
  afterBody.id = 'after-body';
  afterBody.textContent = '2 months ago';
  const afterInput = window.document.createElement('input');
  afterInput.id = 'after-input';
  afterInput.setAttribute('placeholder', 'Search for any service');
  newBody.append(afterBody, afterInput);
  window.document.documentElement.replaceChild(newBody, window.document.body);
  await wait(360);

  assert.equal(afterBody.textContent, '2 个月前', 'body 替换后新文本应自动翻译');
  assert.equal(afterInput.getAttribute('placeholder'), '搜索任意服务', 'body 替换后新属性应自动翻译');
  assert.ok(window.document.getElementById('fiverr-cn-panel'), 'body 替换后面板应重建');
  assert.equal(
    window.document.getElementById('fiverr-cn-panel-title').textContent,
    'Fiverr 中文翻译',
    '重建面板应恢复展开标题'
  );
  const ids = Array.from(window.document.querySelectorAll('[id]')).map((el) => el.id);
  assert.equal(new Set(ids).size, ids.length, '重建后面板与页面不应出现重复 ID');

  // 词典热更新：版本号变化应失效旧索引/缓存，新词条立即可查
  assert.equal(ns.translator.translate('Hot reload probe', 'zh-CN'), null);
  const versionBefore = ns.dictionary.version;
  ns.dictionary.add({
    'Hot reload probe': { 'zh-CN': '热更新探针', 'zh-TW': '熱更新探針' },
  });
  assert.equal(ns.dictionary.version, versionBefore + 1, '词典 add 必须递增版本');
  assert.equal(ns.translator.translate('Hot reload probe', 'zh-CN'), '热更新探针');
  // 已缓存词条被新词典覆盖时也必须失效缓存，而不是继续返回旧译文
  const versionCached = ns.dictionary.version;
  ns.dictionary.add({
    'Hot reload probe': { 'zh-CN': '热更新探针二', 'zh-TW': '熱更新探針二' },
  });
  assert.equal(ns.dictionary.version, versionCached + 1, '覆盖词条也必须递增版本');
  assert.equal(ns.translator.translate('Hot reload probe', 'zh-CN'), '热更新探针二');
  assert.equal(ns.translator.translate('https://www.fiverr.com/', 'zh-CN'), null);
  assert.equal(ns.translator.translate('1,234.50', 'zh-CN'), null);
  assert.equal(ns.translator.translate('x'.repeat(1501), 'zh-CN'), null);
}
