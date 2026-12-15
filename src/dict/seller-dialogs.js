/**
 * 词典：卖家弹窗与账户菜单开关注释
 * path: src/dict/seller-dialogs.js
 * version: 0.1.0
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // 服务创建政策弹窗
    'Gig creation policies': { 'zh-CN': '服务创建政策', 'zh-TW': '服務建立政策' },
    'Things you need to know': {
      'zh-CN': '你需要了解的事项',
      'zh-TW': '你需要瞭解的事項',
    },
    'Got It': { 'zh-CN': '知道了', 'zh-TW': '知道了' },

    // 信任与安全培训：整句会被 (Optional) 拆成两个节点，需单独命中片段
    'Complete the Trust & Safety training': {
      'zh-CN': '完成信任与安全培训',
      'zh-TW': '完成信任與安全培訓',
    },
    '(Optional)': { 'zh-CN': '（可选）', 'zh-TW': '（選填）' },

    // 可接单时间弹窗
    'Edit your availability': {
      'zh-CN': '编辑可接单时间',
      'zh-TW': '編輯可接單時間',
    },
    'Choose dates': { 'zh-CN': '选择日期', 'zh-TW': '選擇日期' },
    'First day': { 'zh-CN': '起始日', 'zh-TW': '起始日' },
    'Last day': { 'zh-CN': '结束日', 'zh-TW': '結束日' },
    'All buyers can contact me': {
      'zh-CN': '所有买家都可以联系我',
      'zh-TW': '所有買家都可以聯絡我',
    },
    'Add a message': { 'zh-CN': '添加留言', 'zh-TW': '新增留言' },
    'Delete scheduled dates': {
      'zh-CN': '删除已安排的日期',
      'zh-TW': '刪除已安排的日期',
    },

    // 账户下拉菜单
    'Switch to Buying': { 'zh-CN': '切换到买家模式', 'zh-TW': '切換到買家模式' },
    'Refer a friend': { 'zh-CN': '推荐好友', 'zh-TW': '推薦好友' },
  });
})((window.FiverrCN = window.FiverrCN || {}));
