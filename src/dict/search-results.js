/**
 * 词典：搜索结果页（/search/gigs 结果标题与价格区间筛选）
 * path: src/dict/search-results.js
 * version: 0.1.0
 */
((ns) => {
  'use strict';

  ns.dictionary.add(
    {},
    [
      // 例：Results for logo
      {
        test: /^Results for (.+)$/,
        'zh-CN': '“$1”的搜索结果',
        'zh-TW': '「$1」的搜尋結果',
      },
      // 例：Under $30 / Under CN¥200
      {
        test: /^Under (US\$|CN¥|\$)(\d[\d,]*)$/,
        'zh-CN': '$1$2 以下',
        'zh-TW': '$1$2 以下',
      },
    ],
  );
})((window.FiverrCN = window.FiverrCN || {}));
