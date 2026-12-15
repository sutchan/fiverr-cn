/**
 * 词典：管理订单与联系人
 * path: src/dict/seller-orders.js
 * version: 0.1.0
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // 管理订单页的状态标签
    'Manage Orders': { 'zh-CN': '管理订单', 'zh-TW': '管理訂單' },
    'Priority': { 'zh-CN': '优先', 'zh-TW': '優先' },
    'Incomplete': { 'zh-CN': '未完成', 'zh-TW': '未完成' },
    'Late': { 'zh-CN': '已逾期', 'zh-TW': '已逾期' },
    'Starred': { 'zh-CN': '已加星标', 'zh-TW': '已加星號' },
    "You don't have any orders in this status right now": {
      'zh-CN': '此状态下目前没有订单',
      'zh-TW': '此狀態下目前沒有訂單',
    },

    // 联系人页
    'My Contacts': { 'zh-CN': '我的联系人', 'zh-TW': '我的聯絡人' },
    'MY BUYERS': { 'zh-CN': '我的买家', 'zh-TW': '我的買家' },
    'MY SELLERS': { 'zh-CN': '我的卖家', 'zh-TW': '我的賣家' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
