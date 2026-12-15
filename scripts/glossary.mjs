/**
 * 术语一致性规则（与 docs/术语表.md 同源）
 * path: scripts/glossary.mjs
 *
 * 每条规则只检查指定语言字段；命中即视为术语不一致。
 */
export const BANNED_TERMS = [
  { field: 'zh-CN', re: /吉格/, fix: '服务' },
  { field: 'zh-CN', re: /卖方|买方/, fix: '卖家 / 买家' },
  { field: 'zh-CN', re: /交货/, fix: '交付' },
  { field: 'zh-CN', re: /修订/, fix: '修改' },
  { field: 'zh-CN', re: /登陆/, fix: '登录' },
  { field: 'zh-TW', re: /賣方|買方/, fix: '賣家 / 買家' },
];
