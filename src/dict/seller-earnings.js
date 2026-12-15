/**
 * 词典：收益页（余额、清算与收支明细）
 * path: src/dict/seller-earnings.js
 * version: 0.1.0
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // 页面头部
    'Learn more about this page': { 'zh-CN': '了解此页面', 'zh-TW': '瞭解此頁面' },
    'Financial documents': { 'zh-CN': '财务文件', 'zh-TW': '財務文件' },

    // 余额与收款
    'Balance available for use': {
      'zh-CN': '可用于支付的余额',
      'zh-TW': '可用於付款的餘額',
    },
    'Add payout method': { 'zh-CN': '添加收款方式', 'zh-TW': '新增收款方式' },

    // 待处理款项
    'Future payments': { 'zh-CN': '未来付款', 'zh-TW': '未來付款' },
    'Payments being cleared': { 'zh-CN': '清算中的付款', 'zh-TW': '清算中的付款' },
    'Payments for active orders': {
      'zh-CN': '进行中订单的付款',
      'zh-TW': '進行中訂單的付款',
    },

    // 累计收支
    'Earnings & expenses': { 'zh-CN': '收益与支出', 'zh-TW': '收益與支出' },
    'Since joining': { 'zh-CN': '加入以来', 'zh-TW': '加入以來' },
    'Earnings to date': { 'zh-CN': '累计收益', 'zh-TW': '累計收益' },
    'Your earnings since joining.': {
      'zh-CN': '你加入以来的收益。',
      'zh-TW': '你加入以來的收益。',
    },
    'Expenses to date': { 'zh-CN': '累计支出', 'zh-TW': '累計支出' },
    'Earnings spent on purchases since joining.': {
      'zh-CN': '加入以来用于购物的收益。',
      'zh-TW': '加入以來用於購物的收益。',
    },

    // 明细表
    'Activity': { 'zh-CN': '动态', 'zh-TW': '動態' },
    'Email activity report': {
      'zh-CN': '通过邮件发送动态报告',
      'zh-TW': '透過電子郵件寄送動態報告',
    },

    // 空状态
    'Beginnings are so exciting!': {
      'zh-CN': '起步总是令人兴奋！',
      'zh-TW': '起步總是令人興奮！',
    },
    'You’ll find all your earnings info here once you complete your first order.': {
      'zh-CN': '完成第一笔订单后，你就能在这里看到所有收益信息。',
      'zh-TW': '完成第一筆訂單後，你就能在這裡看到所有收益資訊。',
    },
  });
})((window.FiverrCN = window.FiverrCN || {}));
