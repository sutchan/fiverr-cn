/**
 * 词典：联系卖家弹窗（发消息、响应时间、快捷提问、相关推荐标题）
 * path: src/dict/contact-seller.js
 * version: 0.1.0
 */
((ns) => {
  'use strict';

  ns.dictionary.add(
    {
      Away: { 'zh-CN': '暂时离开', 'zh-TW': '暫時離開' },
      'People Who Viewed This Service Also Viewed': {
        'zh-CN': '看过此服务的人也看过',
        'zh-TW': '看過此服務的人也看過',
      },
      'Would it be possible to get a custom offer for…': {
        'zh-CN': '能否按以下需求定制报价…',
        'zh-TW': '能否依以下需求客製報價…',
      },
      'Do you think you can deliver an order by…': {
        'zh-CN': '你看能否在以下时间前交付…',
        'zh-TW': '你看能否在以下時間前交付…',
      },
    },
    [
      // 仅匹配「名 姓」或「名 首字母.」，避免把 Message Center 之类的功能名当成收件人
      {
        test: /^Message ([A-Z][a-z]+ [A-Z]\.?[a-z]*)$/,
        'zh-CN': '给 $1 发消息',
        'zh-TW': '傳訊息給 $1',
      },
      {
        test: /^Ask (.+) a question or share your project details \(requirements, timeline, budget, etc\.\)$/,
        'zh-CN': '向 $1 提问，或分享你的项目详情（需求、时间线、预算等）',
        'zh-TW': '向 $1 提問，或分享你的專案詳情（需求、時間軸、預算等）',
      },
      {
        test: /^(?:👋\s*)?Hey (.+), can you help me with…$/,
        'zh-CN': '嗨 $1，能帮我处理…',
        'zh-TW': '嗨 $1，能幫我處理…',
      },
      {
        test: /^Avg\. response time: (\d+) Hours?$/,
        'zh-CN': '平均响应时间：$1 小时',
        'zh-TW': '平均回應時間：$1 小時',
      },
    ],
  );
})((window.FiverrCN = window.FiverrCN || {}));
