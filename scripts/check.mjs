/**
 * 校验脚本：语法检查 + 词典完整性 + 术语一致性 + 翻译引擎抽样 + 版本槽位
 * path: scripts/check.mjs
 * version: 0.1.1
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';
import { MODULES } from './modules.mjs';
import { checkSource } from './check-source.mjs';
import { checkContract } from './check-contract.mjs';
import { SAMPLES } from './samples.mjs';
import { BANNED_TERMS } from './glossary.mjs';
import { readVersionFile, checkVersionConsistency } from './version.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const MIN_ENTRIES = 300;

// 词典子模块清单（用于跨模块重复词条检测）
const DICT_MODULES = MODULES.filter((name) => name.startsWith('dict/'));

// 重复检测使用的规整键：大小写与弯引号、NBSP、零宽字符不敏感
function normalizeKey(text) {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u00a0\u2007\u202f]/g, ' ')
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

// 在隔离沙箱中加载模块（不触 DOM）
function loadNamespace() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  const load = async (name) => {
    const code = await readFile(join(root, 'src', name + '.js'), 'utf8');
    vm.runInContext(code, sandbox, { filename: name + '.js' });
  };
  return { load, sandbox };
}

async function main() {
  let errors = 0;

  // 1) 语法、单文件行数、危险 API、元素 ID 前缀与重复 ID
  const sourceCheck = await checkSource(root, MODULES);
  for (const message of sourceCheck.errors) {
    console.error('✗', message);
    errors++;
  }

  // 2) 加载 config + 词典子模块 + 运行时模块（main 会触 DOM，不执行）
  const { load, sandbox } = loadNamespace();
  for (const name of MODULES) {
    if (name === 'main') continue;
    await load(name);
  }
  const ns = sandbox.window.FiverrCN;

  // 2.0) 面板语义化 ID 与扫描器公开契约
  for (const message of checkContract(ns)) {
    console.error('✗', message);
    errors++;
  }

  // 2.1) 跨模块重复词条检测：逐模块独立加载，避免 Object.assign 静默覆盖
  const owners = new Map();
  for (const name of DICT_MODULES) {
    const box = { window: {} };
    vm.createContext(box);
    for (const f of ['core/dictionary', name]) {
      vm.runInContext(await readFile(join(root, 'src', f + '.js'), 'utf8'), box, {
        filename: f + '.js',
      });
    }
    for (const key of Object.keys(box.window.FiverrCN.dictionary.entries)) {
      const low = normalizeKey(key);
      const prev = owners.get(low);
      if (prev) {
        console.error(`✗ 跨模块重复词条: "${key}"（${prev} 与 ${name}）`);
        errors++;
      } else {
        owners.set(low, name);
      }
    }
  }

  const version = await readVersionFile();

  // 2.2) 所有受管版本槽位必须与根目录 VERSION 一致（dist 入库）
  const versionErrors = await checkVersionConsistency();
  for (const versionError of versionErrors) {
    console.error(`✗ ${versionError}`);
    errors++;
  }

  const entries = ns.dictionary.entries || {};
  const seen = new Set();
  let entriesCount = 0;
  for (const [src, t] of Object.entries(entries)) {
    entriesCount++;
    if (!src.trim() || src !== src.trim()) {
      console.error(`✗ 词条键含首尾空白或为空: "${src}"`);
      errors++;
    }
    const low = normalizeKey(src);
    if (seen.has(low)) {
      console.error(`✗ 词典键大小写/引号冲突: "${src}"`);
      errors++;
    }
    seen.add(low);
    for (const lang of ['zh-CN', 'zh-TW']) {
      if (!t || !t[lang] || !String(t[lang]).trim()) {
        console.error(`✗ 词条 "${src}" 缺少 ${lang} 译文`);
        errors++;
      }
    }
  }
  if (entriesCount < MIN_ENTRIES) {
    console.error(`✗ 词典词条仅 ${entriesCount} 条，低于基线 ${MIN_ENTRIES} 条`);
    errors++;
  }

  const patterns = ns.dictionary.patterns || [];

  // 2.5) 术语一致性（见 docs/术语表.md 与 scripts/glossary.mjs）
  const checkTerms = (label, record) => {
    for (const rule of BANNED_TERMS) {
      const value = record && record[rule.field];
      if (value && rule.re.test(value)) {
        console.error(`✗ 术语不一致: "${label}" → "${value}"，应改用「${rule.fix}」`);
        errors++;
      }
    }
  };
  for (const src of Object.keys(entries)) checkTerms(src, entries[src]);

  const patternSources = new Set();
  patterns.forEach((p, i) => {
    checkTerms(`规则 #${i}`, p);
    if (Object.prototype.toString.call(p.test) !== '[object RegExp]') {
      console.error(`✗ 规则 #${i} 缺少正则`);
      errors++;
    } else if (p.test.global || p.test.sticky) {
      console.error(`✗ 规则 #${i} 带 g / y 标记：test / replace 会保留 lastIndex`);
      errors++;
    } else if (patternSources.has(p.test.source)) {
      console.error(`✗ 规则 #${i} 与已有规则正则重复: ${p.test.source}`);
      errors++;
    } else {
      patternSources.add(p.test.source);
    }
    for (const lang of ['zh-CN', 'zh-TW']) {
      if (!p[lang]) {
        console.error(`✗ 规则 #${i} 缺少 ${lang} 模板`);
        errors++;
      }
    }
  });

  // 3) 翻译引擎抽样（用例见 scripts/samples.mjs）
  for (const [text, lang, want] of SAMPLES) {
    const got = ns.translator.translate(text, lang);
    if (got !== want) {
      console.error(`✗ 翻译抽样不符: "${text}" (${lang}) 期望 "${want}"，实际 "${got}"`);
      errors++;
    }
  }
  if (ns.translator.translate('ThisDoesNotExistXYZ', 'zh-CN') !== null) {
    console.error('✗ 未命中词条应返回 null');
    errors++;
  }

  console.log(
    `词典词条: ${entriesCount}, 规则: ${patterns.length}, 版本: ${version}`
  );
  if (errors === 0) {
    console.log('✓ 校验通过');
  } else {
    console.error(`✗ 发现 ${errors} 个问题`);
    process.exit(1);
  }
}

main().catch((e) => {
  console.error('[check] 失败:', e.message);
  process.exit(1);
});
