/**
 * 候选字符串提取：只处理人工保存到 snapshots/ 的本地 HTML 快照
 * path: scripts/collect.mjs
 * version: 0.1.1
 *
 * 不联网、不绕过访问控制；提取文本与四类展示属性，输出候选 JSON 供人工筛选。
 * 用法：npm run collect
 */
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { JSDOM } from 'jsdom';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const snapshotDir = join(root, 'snapshots');
const outFile = join(root, '.tmp', 'candidates.json');
const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

function isCandidate(text) {
  const s = text.trim().replace(/\s+/g, ' ');
  if (s.length < 2 || s.length > 120) return false;
  if (/^[\d\s.,%$+\-–—/()]+$/.test(s)) return false;
  if (!/[A-Za-z]/.test(s)) return false;
  return true;
}

async function main() {
  let files = [];
  try {
    files = (await readdir(snapshotDir)).filter((f) => f.endsWith('.html'));
  } catch (e) {
    console.log('[collect] 未找到 snapshots/，请先用浏览器保存页面 HTML 到该目录');
    return;
  }

  const counter = new Map();
  for (const file of files) {
    const html = await readFile(join(snapshotDir, file), 'utf8');
    const dom = new JSDOM(html);
    const doc = dom.window.document;
    const walker = doc.createTreeWalker(doc.body, 4); // NodeFilter.SHOW_TEXT
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|CODE|PRE)$/.test(parent.tagName)) continue;
      const text = (node.nodeValue || '').trim().replace(/\s+/g, ' ');
      if (!isCandidate(text)) continue;
      counter.set(text, (counter.get(text) || 0) + 1);
    }
    for (const el of doc.querySelectorAll('*')) {
      for (const attr of ATTRS) {
        const value = el.getAttribute(attr);
        if (!value) continue;
        const text = value.trim().replace(/\s+/g, ' ');
        if (!isCandidate(text)) continue;
        const key = `[${attr}] ${text}`;
        counter.set(key, (counter.get(key) || 0) + 1);
      }
    }
    dom.window.close();
  }

  const rows = Array.from(counter.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([text, count]) => ({ text, count }));

  await mkdir(join(root, '.tmp'), { recursive: true });
  await writeFile(outFile, `${JSON.stringify(rows, null, 2)}\n`, 'utf8');
  console.log(`[collect] 已从 ${files.length} 个快照提取 ${rows.length} 条候选 → .tmp/candidates.json`);
}

main().catch((e) => {
  console.error('[collect] 失败:', e.message);
  process.exit(1);
});
