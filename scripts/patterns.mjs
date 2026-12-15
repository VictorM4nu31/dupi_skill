// El navegador sólo devuelve propiedades estructurales, sin copiar textos ni URLs.
export function measurePatterns() {
  const visible = el => el.getClientRects().length &&
    el.checkVisibility({ visibilityProperty:true, opacityProperty:true });
  const root = document.querySelector('main') ?? document.body;
  const children = el => [...el.children].filter(visible);
  let blocks = children(root);
  while (blocks.length === 1 && blocks[0].matches('div,article,section')) {
    blocks = children(blocks[0]);
  }
  const features = [
    ['title', 'h1'], ['heading', 'h2,h3,h4'], ['text', 'p,blockquote'],
    ['media', 'img,picture,video,canvas,figure,svg'], ['list', 'ul,ol,dl'],
    ['form', 'form,input,textarea'], ['action', 'a[href],button'], ['table', 'table']
  ];
  function describe(block) {
    const roles = features.filter(([, selector]) =>
      block.matches(selector) || [...block.querySelectorAll(selector)].some(visible)
    ).map(([role]) => role);
    const counts = new Map();
    for (const item of block.querySelectorAll('article,li')) {
      if (visible(item)) counts.set(item.parentElement, (counts.get(item.parentElement) ?? 0) + 1);
    }
    const repeated = Math.max(0, ...counts.values());
    if (repeated >= 3) roles.push('group-' + repeated);
    return roles.join('+');
  }
  const sequence = [], layout = [];
  let previous;
  for (const block of blocks) {
    const roles = describe(block);
    if (!roles) continue;
    sequence.push(roles);
    if (sequence.length > 64) break;
    const rect = block.getBoundingClientRect();
    if (previous) {
      const separateX = rect.left >= previous.right || previous.left >= rect.right;
      const separateY = rect.top >= previous.bottom || previous.top >= rect.bottom;
      layout.push(!previous.width || !previous.height || !rect.width || !rect.height ? null :
        separateY ? 'stack' : separateX ? 'row' : 'overlap');
    }
    previous = rect;
  }
  const heading = [...root.querySelectorAll('h1')].find(visible);
  let opening = null;
  if (heading) {
    const box = heading.getBoundingClientRect();
    const style = getComputedStyle(heading);
    opening = {
      alignment:style.textAlign, left:Math.round(box.left / innerWidth * 10),
      width:Math.round(box.width / innerWidth * 10), weight:style.fontWeight
    };
  }
  return { sequence:sequence.slice(0,64), truncated:sequence.length > 64, opening, layout };
}

// Longitud de la subsecuencia común más larga. Una sección extra conserva las demás coincidencias.
function commonLength(left, right) {
  const row = Array(right.length + 1).fill(0);
  for (const item of left) {
    let diagonal = 0;
    for (let j = 1; j <= right.length; j++) {
      const previous = row[j];
      row[j] = item === right[j-1] ? diagonal + 1 : Math.max(row[j-1], row[j]);
      diagonal = previous;
    }
  }
  return row[right.length];
}

export function comparePatterns(a,b) {
  const common = commonLength(a.sequence,b.sequence);
  const longest = Math.max(a.sequence.length,b.sequence.length);
  const enough = !a.truncated && !b.truncated && Math.min(a.sequence.length,b.sequence.length) >= 3 &&
    new Set(a.sequence).size >= 2 && new Set(b.sequence).size >= 2;
  const similarOpening = a.opening && b.opening ? a.opening.alignment === b.opening.alignment &&
    Math.abs(a.opening.left - b.opening.left) <= 1 && Math.abs(a.opening.width - b.opening.width) <= 1 : null;
  const sharedColors = a.colors.filter(color => b.colors.includes(color));
  const union = new Set([...a.colors, ...b.colors]);
  const ratio = a.scale && b.scale ? Math.abs(a.scale - b.scale) / Math.max(a.scale,b.scale) : null;
  // Sólo alinear pares contiguos si coinciden todas las funciones en orden.
  const comparable = enough && common === longest && [a,b].every(item =>
    item.layout?.length === longest - 1 && item.layout.every(value=>value==='row'||value==='stack'));
  const sameLayout = comparable ? a.layout.every((value,i)=>value===b.layout[i]) : null;
  return {
    common, longest, enough, similarOpening, sharedColors, sameLayout,
    paletteOverlap:union.size ? sharedColors.length / union.size : null,
    similarScale:ratio === null ? null : ratio <= 0.1,
    repeated:enough && common / longest >= 0.8 && similarOpening === true
  };
}

export function compareReports(reports, scope) {
  const pairs = [];
  for (let i = 0; i < reports.length; i++) {
    for (let j = i + 1; j < reports.length; j++) {
      const left = reports[i];
      const right = reports[j];
      const widths = left.widths.map((width,k) => {
        const a = left.checks[k];
        const b = right.checks[k];
        if (a?.id !== 'patrones' || b?.id !== 'patrones' || a.width !== width || b.width !== width) {
          return {width, enough:false, error:true};
        }
        return {width, ...comparePatterns(a.observed,b.observed)};
      });
      let finding = 'sin-coincidencia-sostenida';
      if (widths.some(w => !w.enough || w.similarOpening === null)) finding = 'insuficiente';
      else if (widths.every(w => w.repeated)) {
        finding = scope === 'same-site' ? 'continuidad-estructural' : 'revisar-repetición';
      }
      pairs.push({left:i, right:j, finding, widths});
    }
  }
  const pending = pairs.some(pair => pair.finding === 'insuficiente');
  return {schemaVersion:1,mode:'compare',scope,status:pending ? 'pendiente' : 'informativo',reports,pairs};
}
