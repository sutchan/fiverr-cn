/**
 * 版本号统一来源工具：根目录 VERSION 为唯一 SemVer 来源
 * path: scripts/version.mjs
 * version: 0.1.1
 *
 * 下游槽位由 VERSION 派生：package.json、package-lock.json、构建产物 @version、
 * README 当前版本行、docs/tasks.md 当前版本行。check 校验全部受管槽位一致；
 * sync 只自动改写 package.json 与锁文件，README / tasks 属人工维护槽位。
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const VERSION_FILE = join(root, 'VERSION');
const PKG_FILE = join(root, 'package.json');
const LOCK_FILE = join(root, 'package-lock.json');
const BUNDLE_FILE = join(root, 'dist', 'fiverr-cn.user.js');

const SEMVER_RE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

// 槽位取值统一片段：三段数字 + 可选预发布 / 构建元数据。
// 尾部 (?![\d.]) 是边界断言：避免 0.1.10、0.1.1.2 之类串被截断成合法 SemVer。
const SEMVER_PART = String.raw`\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?`;
const SEMVER_CAPTURE = String.raw`(${SEMVER_PART})(?![\d.])`;

const README_CURRENT_RE = new RegExp(String.raw`当前版本 \*\*${SEMVER_CAPTURE}\*\*`);
const TASKS_CURRENT_RE = new RegExp(String.raw`当前版本：${SEMVER_CAPTURE}`);

async function readVersionFile() {
  const raw = await readFile(VERSION_FILE, 'utf8');
  const version = raw.trim();
  if (!SEMVER_RE.test(version)) {
    throw new Error(`VERSION 不是合法 SemVer：${version || '(空)'}`);
  }
  return version;
}

async function readJson(file) {
  return JSON.parse(await readFile(file, 'utf8'));
}

async function writeJson(file, data) {
  await writeFile(file, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

async function syncVersion() {
  const version = await readVersionFile();

  const pkg = await readJson(PKG_FILE);
  pkg.version = version;
  await writeJson(PKG_FILE, pkg);

  const lock = await readJson(LOCK_FILE);
  lock.version = version;
  lock.packages = lock.packages || {};
  lock.packages[''] = lock.packages[''] || {};
  lock.packages[''].version = version;
  await writeJson(LOCK_FILE, lock);

  return version;
}

async function collectVersionSlots() {
  const version = await readVersionFile();
  const pkg = await readJson(PKG_FILE);
  const lock = await readJson(LOCK_FILE);
  const bundle = await readFile(BUNDLE_FILE, 'utf8').catch(() => '');
  const bundleMatch = bundle.match(/^\/\/ @version\s+(\S+)/m);
  // 构建产物里的运行时版本常量（面板角标），由 build 从 VERSION 注入
  const bundleRuntimeMatch = bundle.match(/VERSION:\s*'([^']+)'/);
  const readme = await readFile(join(root, 'README.md'), 'utf8').catch(() => '');
  const tasks = await readFile(join(root, 'docs', 'tasks.md'), 'utf8').catch(() => '');

  return {
    version,
    // 构建占位符未替换说明 dist 未重新构建，属硬错误
    placeholderLeft: bundle.includes('__FC_VERSION__'),
    slots: [
      ['package.json#version', pkg.version],
      ['package-lock.json#version', lock.version],
      ['package-lock.json#packages[""]', lock.packages?.['']?.version],
      ['dist/fiverr-cn.user.js#@version', bundleMatch?.[1]],
      ['dist/fiverr-cn.user.js#runtime VERSION', bundleRuntimeMatch?.[1]],
      ['README.md#当前版本', readme.match(README_CURRENT_RE)?.[1]],
      ['docs/tasks.md#当前版本', tasks.match(TASKS_CURRENT_RE)?.[1]],
    ],
  };
}

async function checkVersionConsistency() {
  const { version, slots, placeholderLeft } = await collectVersionSlots();
  const errors = [];
  if (placeholderLeft) {
    errors.push('dist/fiverr-cn.user.js 仍含版本占位符 __FC_VERSION__，请重新执行 npm run build');
  }
  for (const [name, actual] of slots) {
    if (actual !== version) {
      errors.push(`${name} = ${actual || '(缺失)'} 与 VERSION ${version} 不一致`);
    }
  }
  return errors;
}

const command = process.argv[2];
if (command === 'sync') {
  syncVersion()
    .then((version) => console.log(`[version] 已同步下游版本槽位：v${version}`))
    .catch((e) => {
      console.error('[version] 失败:', e.message);
      process.exit(1);
    });
} else if (command === 'check') {
  checkVersionConsistency()
    .then((errors) => {
      if (errors.length > 0) {
        errors.forEach((e) => console.error(`✗ ${e}`));
        process.exit(1);
      }
      console.log('✓ 版本槽位一致');
    })
    .catch((e) => {
      console.error('[version] 失败:', e.message);
      process.exit(1);
    });
}

export { readVersionFile, syncVersion, checkVersionConsistency, collectVersionSlots };
