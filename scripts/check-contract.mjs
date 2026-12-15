/**
 * 运行时契约检查：面板语义化 ID 与扫描器公开方法
 * path: scripts/check-contract.mjs
 * version: 0.1.1
 */
export function checkContract(ns) {
  const errors = [];
  if (!String(ns.config?.PANEL_ID || '').startsWith('fiverr-cn-')) {
    errors.push('config.PANEL_ID 未使用 fiverr-cn- 前缀');
  }

  const panelIds = ns.panelIds || {};
  const seen = new Set();
  for (const [name, id] of Object.entries(panelIds)) {
    if (typeof id !== 'string' || !id.startsWith('fiverr-cn-panel-')) {
      errors.push(`panelIds.${name} 未使用 fiverr-cn-panel- 前缀`);
    }
    if (seen.has(id)) errors.push(`panelIds 重复 ID: ${id}`);
    seen.add(id);
  }

  for (const method of ['translateAll', 'restoreAll', 'start', 'stop', 'rescan']) {
    if (typeof ns.scanner?.[method] !== 'function') {
      errors.push(`scanner 缺少公开方法 ${method}()`);
    }
  }
  return errors;
}
