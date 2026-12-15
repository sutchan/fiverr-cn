/**
 * 打包脚本：按依赖顺序合并 src/ 模块，生成单文件油猴脚本 dist/fiverr-cn.user.js
 * path: scripts/build.mjs
 * version: 0.1.1
 *
 * 版本号从根目录 VERSION 读取（唯一权威来源），注入脚本头 @version。
 * 体积优化：按行剥离源码注释与空行（保留用户脚本头），不改变任何运行时代码。
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { MODULES } from './modules.mjs';
import { readVersionFile } from './version.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// 源码里的版本占位符：构建时替换成根目录 VERSION，供面板角标展示
const VERSION_PLACEHOLDER = '__FC_VERSION__';

// 生成脚本头（@version 来自根目录 VERSION）
function header(version) {
  return `// ==UserScript==
// @name         Fiverr 汉化脚本（离线词典·简繁英切换）
// @name:en      Fiverr Chinese Translator
// @namespace    https://github.com/sutchan/fiverr-cn
// @homepageURL  https://github.com/sutchan/fiverr-cn
// @supportURL   https://github.com/sutchan/fiverr-cn/issues
// @downloadURL  https://raw.githubusercontent.com/sutchan/fiverr-cn/main/dist/fiverr-cn.user.js
// @updateURL    https://raw.githubusercontent.com/sutchan/fiverr-cn/main/dist/fiverr-cn.user.js
// @version      ${version}
// @description  Fiverr 界面汉化油猴脚本：内置离线本地词典，零网络请求，只翻界面、不动机翻 Gig 标题、评价与聊天内容；支持简体/繁体/English 一键切换与还原，SPA 动态页面自动跟随。
// @description:en  Localizes the Fiverr.com and mira.fiverr.com UI into Simplified/Traditional Chinese with a built-in offline dictionary; zero network requests, fully reversible, SPA-friendly. Gig titles, reviews and chat messages stay in English.
// @author       sutchan
// @license      MIT
// @compatible   chrome
// @compatible   edge
// @compatible   firefox
// @compatible   safari
// @match        https://www.fiverr.com/*
// @match        https://fiverr.com/*
// @match        https://mira.fiverr.com/*
// @match        https://pro.fiverr.com/*
// @match        https://community.fiverr.com/*
// @match        https://help.fiverr.com/*
// @match        https://auth.fiverr.com/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==

/* ============================================================
 * 本文件由 scripts/build.mjs 自动生成，请勿直接编辑。
 * 源码位于 src/ 目录，修改后运行 npm run build 重新生成。
 * ============================================================ */

`;
}

// 按行剥离整行注释与空行，行内内容（含行尾注释）一律保留。
// 模板字符串可跨行，行首位于模板内部时即使以 // 或 * 开头也是运行时代码。
// 同时把 CRLF / CR 归一为 LF，避免 Windows 与 CI(Linux) 之间产生整文件 diff 漂移。
function compact(source) {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let inBlock = false;
  let inTemplate = false;
  for (const line of lines) {
    if (inBlock) {
      if (line.includes('*/')) inBlock = false;
      continue;
    }
    if (inTemplate) {
      out.push(line);
      inTemplate = toggleTemplate(line, true);
      continue;
    }
    const s = line.trim();
    if (!s) continue;
    if (s.startsWith('//')) continue;
    if (s.startsWith('/*')) {
      if (!s.includes('*/')) inBlock = true;
      continue;
    }
    out.push(line);
    inTemplate = toggleTemplate(line, false);
  }
  return out.join('\n');
}

// 统计未转义反引号，返回本行结束后是否仍位于模板字符串内
function toggleTemplate(line, inside) {
  let escaped = false;
  for (const ch of line) {
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === '\\') {
      escaped = true;
      continue;
    }
    if (ch === '`') inside = !inside;
  }
  return inside;
}

async function main() {
  const version = await readVersionFile();

  let bundle = header(version);
  for (const mod of MODULES) {
    bundle += compact(await readFile(join(root, 'src', mod + '.js'), 'utf8'));
    bundle += '\n';
  }

  // 把源码里的版本占位符替换成真实版本，供面板角标等运行时展示使用
  bundle = bundle.replaceAll(VERSION_PLACEHOLDER, version);

  const outDir = join(root, 'dist');
  await mkdir(outDir, { recursive: true });
  const outFile = join(outDir, 'fiverr-cn.user.js');
  await writeFile(outFile, bundle, 'utf8');
  console.log(`[build] 已生成 dist/fiverr-cn.user.js (v${version})`);
}

main().catch((e) => {
  console.error('[build] 失败:', e.message);
  process.exit(1);
});
