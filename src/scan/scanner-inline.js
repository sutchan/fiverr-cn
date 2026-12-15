/**
 * Fiverr 中文翻译油猴脚本 — 行内拆分句子的整块匹配
 * path: src/scan/scanner-inline.js
 * version: 0.2.12
 *
 * 背景：站点常把一句话拆成 文本 + <span/strong/em> + 文本，逐节点查表只会命中中间那个词，
 * 结果变成「Are you a 自由职业者 looking for work?」。这里把整块（最近的非行内祖先）的
 * 拼接文案交给词典整体查表，命中后整块替换。
 *
 * 链接处理：块内的 <a> 以 {0} / {1} 占位符参与拼接，词典译文用同一占位符决定链接位置，
 * 并可写成 {0:申请} 覆盖链接文案；替换时复用原 <a> 节点，链接与点击区域保持不变。
 * 未命中的含链接长句一律不逐节点翻译，避免再出现半句中文。
 */
((ns) => {
  'use strict';

  const FORMAT_TAGS = new Set([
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
  ]);
  const MARK_RE = /\{(\d+)(?::([^{}]*))?\}/g;
  const MAX_BLOCK_TEXT = 800; // 整块文案上限（Mira 长段落约 460 字符）
  const LINK_BLOCK_MIN_TEXT = 60; // 含链接长句的下限：未命中时整块跳过，不做逐节点翻译
  const records = new Map(); // block -> { nodes, out }，用于关闭开关时还原原始结构
  const written = new WeakSet(); // 由本模块写入的文本节点，不再参与逐节点翻译

  // 拼接文案：折叠换行与连续空白，与词典键的规整化口径一致
  function textOf(block) {
    return (block.textContent || '').replace(/\s+/g, ' ').trim();
  }

  // 把块的子节点拼成带 {n} 占位符的键；遇到非行内结构返回 null
  function compose(block) {
    const slots = [];
    let key = '';
    let ok = true;

    const walk = (parent) => {
      for (const child of parent.childNodes) {
        if (child.nodeType === Node.TEXT_NODE) {
          key += child.nodeValue;
          continue;
        }
        if (child.nodeType !== Node.ELEMENT_NODE) continue;
        const tag = child.tagName;
        if (tag === 'A') {
          key += `{${slots.length}}`;
          slots.push(child);
        } else if (tag === 'BR') {
          key += ' ';
        } else if (FORMAT_TAGS.has(tag)) {
          walk(child);
        } else {
          ok = false;
          return;
        }
        if (!ok) return;
      }
    };
    walk(block);
    if (!ok) return null;
    return { key: key.replace(/\s+/g, ' ').trim(), slots };
  }

  // 找到文本节点所在的可整体替换块；不满足条件返回 null
  function hostOf(node) {
    let block = node.parentElement;
    if (!block) return null;
    // 文本节点本身在 <a> 内时，从 <a> 的父节点起算，链接交给占位符处理
    while (block && (FORMAT_TAGS.has(block.tagName) || block.tagName === 'A')) {
      block = block.parentElement;
    }
    if (!block || block === document.body || block === document.documentElement) return null;
    if (block.childNodes.length < 2) return null; // 单节点块由常规逐节点通道处理
    if (block.querySelector('button,input,select,textarea,label,[role="button"]')) return null;
    return block;
  }

  // 记录块内文本节点，避免随后的逐节点通道二次改写
  function markWritten(block) {
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) written.add(node);
  }

  // 整块写入译文；原结构以克隆子节点保存（不使用 innerHTML），供还原时原样插回
  function apply(block, template, slots) {
    const names = Array.from(block.childNodes, (child) => child.cloneNode(true));
    const parts = [];
    let last = 0;
    let m;
    MARK_RE.lastIndex = 0;
    while ((m = MARK_RE.exec(template))) {
      if (m.index > last) parts.push(document.createTextNode(template.slice(last, m.index)));
      const slot = slots[Number(m[1])];
      if (slot) {
        if (m[2] != null) slot.textContent = m[2]; // 模板可覆盖链接文案
        parts.push(slot);
      }
      last = m.index + m[0].length;
    }
    if (last < template.length) parts.push(document.createTextNode(template.slice(last)));
    block.replaceChildren(...parts);
    records.set(block, { nodes: names, out: textOf(block) });
    markWritten(block);
  }

  // 还原所有被整块替换的块：页面已自行改写过的块保持现状
  function restore() {
    for (const [block, rec] of records) {
      if (block.isConnected && textOf(block) === rec.out) block.replaceChildren(...rec.nodes);
    }
    records.clear();
  }

  ns.scannerInline = {
    textOf,
    compose,
    hostOf,
    apply,
    restore,
    isWritten: (node) => written.has(node),
    LINK_BLOCK_MIN_TEXT,
    MAX_BLOCK_TEXT,
  };
})((window.FiverrCN = window.FiverrCN || {}));
