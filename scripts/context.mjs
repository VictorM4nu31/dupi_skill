export function detail(value, ref) {
  if (!ref?.startsWith('/')) throw new Error('Falta la referencia del resumen');
  for (const key of ref.slice(1).split('/')) {
    if (!value || typeof value !== 'object' || !Object.hasOwn(value, key)) {
      throw new Error('Referencia inexistente');
    }
    value = value[key];
  }
  return value;
}

function signal(id, data) {
  switch (id) {
    case 'axe': return data.violations.map(rule => rule.id);
    case 'recursos': return {broken:data.broken.length, missingImages:data.missingImages.length};
    case 'reflow': return {content:data.content, viewport:data.viewport};
    case 'composición': return {
      blocks:data.composition.blocks, scale:data.typography.h1ToParagraph,
      clipped:data.typography.clippedCount, observations:data.observations
    };
    case 'contraste': return {failed:data.failed.nodes, incomplete:data.incomplete.nodes};
    case 'ejecución': return data.length > 200 ? data.slice(0,200) + '…' : data;
    default: return data;
  }
}

function auditSummary({file, widths, status, checks}, path) {
  const counts = {};
  const findings = [];
  checks.forEach(({id, width, method, status, observed}, i) => {
    counts[status] = (counts[status] ?? 0) + 1;
    if (status === 'aprobado' || (id === 'patrones' && status === 'informativo')) return;
    findings.push({id, width, method, status, signal:signal(id, observed), ref:path + '/checks/' + i});
  });
  return {file, widths, status, counts, findings};
}

export function compact(report, evidence) {
  const {mode, status} = report;
  const base = {compactVersion:1, evidence, mode:mode ?? 'report', status};
  if (mode === 'compare') return {
    ...base, scope:report.scope,
    reports:report.reports.map((r,i) => auditSummary(r, '/reports/' + i)),
    pairs:report.pairs.map(({left,right,finding},i) => ({left,right,finding,ref:'/pairs/' + i}))
  };
  if (mode === 'repair') return {
    ...base, output:report.output, reason:report.reason,
    initial:auditSummary(report.initial, '/initial'),
    attempts:report.attempts.map(({report,...attempt},i) => ({
      ...attempt, report:auditSummary(report, '/attempts/' + i + '/report')
    }))
  };
  if (report.rows) return {
    ...base, caseId:report.caseId, counts:report.counts,
    findings:report.rows.flatMap(({condition,id,status,method},i) =>
      ['fallido','pendiente'].includes(status) ? [{condition,id,status,method,ref:'/rows/' + i}] : [])
  };
  return {...base, browser:report.browser, ...auditSummary(report, '')};
}
