/**
 * Fiverr 中文翻译油猴脚本 — 行内拆分句子的整块匹配
 * path: src/scan/scanner-inline.js
 * version: 0.2.11
 *
 * 背景：站点常把一句话拆成 文本 + <span/strong/em style="italic"> + 文本 三块，
 * 逐节点查表只能命中中间那个单词，结果变成「Are you a 自由职业者 looking for work?」。
 * 这里把整块（最近的非行内祖先）的拼接文案交给词典整体查表，命中后整块替换。
 * 仅处理不含链接 / 按钮等交互子节点的短块（≤300 字符），避免误伤结构与可点击区域。
 */
((ns) => {
  'use strict';

  const INLINE_TAGS = new Set([
    'SPAN',
    'STRONG',
    'B',
    'EM',
    'I',
    'U',
    'SMALL',
    'MARK',
    'SUP',
    'SUB',
    'FONT',
    'BR',
  ]);
  const MAX_BLOCK_TEXT = 300;
  const records = new Map(); // block -> { html, out }，用于关闭开关时还原原始结构

  // 拼接文案：折叠换行与连续空白，与词典键的规整化口径一致
  function textOf(block) {
    return (block.textContent || '').replace(/\s+/g, ' ').trim();
  }

  // 找到文本节点所在的可整体替换块；不满足条件返回 null
  function hostOf(node) {
    let block = node.parentElement;
    if (!block) return null;
    while (block && INLINE_TAGS.has(block.tagName)) block = block.parentElement;
    if (!block || block === document.body || block === document.documentElement) return null;
    if (block.childNodes.length < 2) return null; // 单节点块由常规逐节点通道处理
    if (block.querySelector('a,button,input,select,textarea,label,[role="button"]')) return null;
    const text = textOf(block);
    if (!text || text.length > MAX_BLOCK_TEXT) return null;
    return block;
  }

  // 整块写入译文；原结构以克隆子节点保存（不使用 innerHTML），供还原时原样插回
  function apply(block, translated) {
    const nodes = Array.from(block.childNodes, (child) => child.cloneNode(true));
    records.set(block, { nodes, out: translated });
    block.textContent = translated;
  }

  // 还原所有被整块替换的块：页面已自行改写过的块保持现状
  function restore() {
    for (const [block, rec] of records) {
      if (block.isConnected && textOf(block) === rec.out) block.replaceChildren(...rec.nodes);
    }
    records.clear();
  }

  ns.scannerInline = { textOf, hostOf, apply, restore, MAX_BLOCK_TEXT };
})((window.FiverrCN = window.FiverrCN || {}));
