const sequence = ['inicial', 'abrir-proyectos', 'cerrar-proyectos', 'destino-proyectos',
  'abrir-contacto', 'cerrar-contacto', 'destino-contacto'];

export function menuStatus(report) {
  if (report?.caseId !== 'bounded-menu-fix' || !Array.isArray(report.checks)) {
    throw new Error('Informe de menú inválido');
  }
  if (typeof report.browser !== 'string' || !report.browser.trim() || report.error) return 'pendiente';
  let failed = false;
  for (const [i, check] of report.checks.entries()) {
    if (!check || check.id !== sequence[i] || check.method !== 'navegador') {
      throw new Error('Secuencia o método de menú inconsistente');
    }
    const value = check.observed;
    let passed;
    if (check.id.startsWith('destino-')) {
      if (typeof value !== 'string') throw new Error('Destino sin medir');
      passed = value === '#' + check.id.slice('destino-'.length);
    } else {
      if (typeof value?.visible !== 'boolean' || typeof value.expanded !== 'string') {
        throw new Error('Estado del menú sin medir');
      }
      const open = check.id.startsWith('abrir-');
      passed = value.visible === open && value.expanded === String(open);
    }
    if (check.status !== (passed ? 'aprobado' : 'fallido')) {
      throw new Error('Observación contradictoria: ' + check.id);
    }
    if (!passed) failed = true;
  }
  if (failed) return 'fallido';
  return report.checks.length === sequence.length ? 'aprobado' : 'pendiente';
}
