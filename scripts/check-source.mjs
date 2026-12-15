/**
 * 静态源码检查：语法、行数、危险 API、元素 ID 前缀与重复 ID
 * path: scripts/check-source.mjs
 * version: 0.1.1
 *
 * 从 check.mjs 拆出，保证单个脚本不超过 200 行；check.mjs 负责词典与版本门禁。
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const MAX_LINES = 200;

const FORBIDDEN = [
  { re: /\.(?:inner|outer)HTML\s*(?:[+\-*/]?=)/, hint: 'innerHTML / outerHTML 赋值（改用 createElement / textContent）' },
  { re: /insertAdjacentHTML\s*\(/, hint: 'insertAdjacentHTML' },
  { re: /document\.write(?:ln)?\s*\(/, hint: 'document.write' },
  { re: /\beval\s*\(/, hint: 'eval' },
  { re: /new\s+Function\s*\(/, hint: 'new Function' },
];

const ID_PATTERNS = [
  /id:\s*['"]([^'"]+)['"]/g,
  /\.id\s*=\s*['"]([^'"]+)['"]/g,
  /setAttribute\(\s*['"]id['"]\s*,\s*['"]([^'"]+)['"]/g,
];

// 仅做语法解析（不执行），new Function 构造失败即存在语法错误
function syntaxCheck(code, name) {
  try {
    // eslint-disable-next-line no-new-func
    new Function(code);
  } catch (e) {
    throw new Error(`${name}: ${e.message}`);
  }
}

export async function checkSource(root, modules) {
  const errors = [];
  const ids = new Map();

  for (const name of modules) {
    try {
      const code = await readFile(join(root, 'src', name + '.js'), 'utf8');
      syntaxCheck(code, 'src/' + name + '.js');
      const lines = code.replace(/\r/g, '').replace(/\n$/, '').split('\n').length;
      if (lines > MAX_LINES) {
        errors.push(`src/${name}.js 共 ${lines} 行，超过 ${MAX_LINES} 行上限`);
      }
      for (const rule of FORBIDDEN) {
        if (rule.re.test(code)) errors.push(`src/${name}.js 命中禁用写法：${rule.hint}`);
      }
      for (const pattern of ID_PATTERNS) {
        for (const m of code.matchAll(pattern)) {
          const id = m[1];
          if (!id.startsWith('fiverr-cn-')) {
            errors.push(`src/${name}.js 元素 id "${id}" 未使用 fiverr-cn- 前缀`);
          }
          const owner = ids.get(id);
          if (owner) errors.push(`重复元素 id "${id}"（${owner} 与 ${name}）`);
          else ids.set(id, name);
        }
      }
    } catch (e) {
      errors.push(e.message);
    }
  }

  try {
    const bundle = await readFile(join(root, 'dist', 'fiverr-cn.user.js'), 'utf8');
    syntaxCheck(bundle, 'dist/fiverr-cn.user.js');
  } catch (e) {
    // 仅当产物尚未生成时跳过；已存在产物若语法错误必须计入失败
    if (e.code !== 'ENOENT') errors.push(e.message);
  }

  return { errors, ids };
}
