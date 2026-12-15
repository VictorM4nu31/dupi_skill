function luminance(channels) {
  const [r, g, b] = channels.map(channel => {
    const v = channel / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Busca el primer paso de 1 % hacia negro o blanco que supera el umbral sin redondear.
function findColor(original, constraints) {
  if (!/^#[0-9a-f]{6}$/i.test(original) || constraints.some(c =>
    !/^#[0-9a-f]{6}$/i.test(c.other) || !['3:1','4.5:1'].includes(c.expected))) return null;
  const channels = hex => hex.slice(1).match(/../g).map(part => parseInt(part,16));
  const source = channels(original);
  const limits = constraints.map(c => ({bg:luminance(channels(c.other)), min:parseFloat(c.expected)}));
  for (let percent = 1; percent <= 100; percent++) {
    for (const end of [0,255]) {
      const rgb = source.map(c => Math.round(c + (end - c) * percent / 100));
      const fg = luminance(rgb);
      const ratios = limits.map(({bg}) => (Math.max(fg,bg) + 0.05) / (Math.min(fg,bg) + 0.05));
      if (ratios.every((value,i) => value >= limits[i].min)) {
        const color = '#' + rgb.map(c => c.toString(16).padStart(2,'0')).join('');
        return { color, minimumRatio:Number(Math.min(...ratios).toFixed(3)), percent, toward:end ? 'white' : 'black' };
      }
    }
  }
  return null;
}

export function suggestForeground({foreground,background,expected}) {
  const match = findColor(foreground,[{other:background,expected}]);
  if (!match) return null;
  const {color,minimumRatio, ...mix} = match;
  return {foreground:color,ratio:minimumRatio,...mix};
}

export function sharedColors({failed, passed}) {
  // Evita basar una recomendación conjunta en grupos truncados.
  if (failed.distinct > failed.pairs.length || passed.distinct > passed.pairs.length) return [];
  const candidates = new Set(failed.pairs.flatMap(p => [p.foreground, p.background]));
  const suggestions = [];
  for (const color of candidates) {
    const uses = p => p.foreground === color || p.background === color;
    const affected = failed.pairs.filter(uses);
    const affectedNodes = affected.reduce((n,p) => n + (p.count ?? 1),0);
    // Un solo par repetido también puede revelar un token de texto compartido.
    if (affectedNodes < 2 || (affected.length === 1 && affected[0].foreground !== color)) continue;
    const pairs = [...affected, ...passed.pairs.filter(uses)];
    if (pairs.some(p => p.foreground === p.background)) continue;
    const constraints = pairs.map(p => ({
      other: p.foreground === color ? p.background : p.foreground, expected:p.expected
    }));
    const change = findColor(color,constraints);
    if (change) suggestions.push({original:color, affectedNodes, affectedPairs:affected.length, checkedPairs:pairs.length, change});
  }
  return suggestions;
}

// Se ejecuta dentro de la página antes de inyectar axe. Sólo devuelve medidas.
export function measureLayout() {
  const visible = element => element.getClientRects().length &&
    element.checkVisibility({ visibilityProperty: true, opacityProperty: true });
  const limit = 12;
  function frequencies(values) {
    const counts = new Map();
    for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
    return {
      distinct: counts.size,
      top: [...counts.entries()].sort((a,b) => b[1] - a[1]).slice(0, limit)
        .map(([value, count]) => ({value, count}))
    };
  }

  const text = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,a,button,label,blockquote,small')]
    .filter(el => visible(el) && el.innerText?.trim());
  const styles = text.map(el => getComputedStyle(el));
  const roles = new Map();
  const clipped = [];
  const lines = [];
  // Agrupa fragmentos en una misma línea aunque cambie el estilo dentro del texto.
  function measureLines(el) {
    const walker = document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    const fragments = [];
    for (let node; (node=walker.nextNode());) {
      if (!node.data.trim() || !visible(node.parentElement)) continue;
      range.selectNodeContents(node);
      for (const rect of range.getClientRects()) {
        if (rect.width && rect.height) fragments.push(rect);
        if (fragments.length > 512) return null;
      }
    }
    const rows = [];
    for (const rect of fragments.sort((a,b)=>a.top-b.top)) {
      const previous = rows.at(-1);
      if (!previous || previous.bottom-rect.top < Math.min(previous.height,rect.height)/2) {
        rows.push({left:rect.left,right:rect.right,bottom:rect.bottom,height:rect.height});
      } else {
        previous.left = Math.min(previous.left,rect.left);
        previous.right = Math.max(previous.right,rect.right);
      }
    }
    if (!rows.length) return null;
    const widths = rows.map(row=>row.right-row.left);
    return {count:rows.length, longestPx:Math.round(Math.max(...widths)), lastPx:Math.round(widths.at(-1))};
  }
  for (const [i, el] of text.entries()) {
    const role = el.localName;
    const style = styles[i];
    if (lines.length < limit && /^(h[1-6]|p)$/.test(role) &&
        style.display==='block' && style.writingMode==='horizontal-tb' &&
        style.columnCount==='auto' && style.columnWidth==='auto') {
      lines.push({role,id:el.id,index:i,measurement:measureLines(el)});
    }
    if (!roles.has(role)) roles.set(role, []);
    roles.get(role).push(parseFloat(style.fontSize));
    const clipX = ['hidden','clip'].includes(style.overflowX) && el.scrollWidth > el.clientWidth + 1;
    const clipY = ['hidden','clip'].includes(style.overflowY) && el.scrollHeight > el.clientHeight + 1;
    if (clipX || clipY) clipped.push({role, id:el.id, index:i, clipX, clipY});
  }
  const sizes = {};
  for (const [role, values] of roles) {
    values.sort((a,b) => a-b);
    const middle = Math.floor(values.length / 2);
    const median = values.length % 2 ? values[middle] : (values[middle - 1] + values[middle]) / 2;
    sizes[role] = { count:values.length, min:values[0], median, max:values.at(-1) };
  }

  const container = document.querySelector('main') ?? document.body;
  const blocks = [...container.children].filter(el => visible(el) && el.getBoundingClientRect().height > 0);
  const boxes = blocks.map(el => el.getBoundingClientRect());
  const gaps = [];
  for (let i = 1; i < boxes.length; i++) {
    const previous = boxes[i - 1];
    const current = boxes[i];
    if (current.top >= previous.bottom && current.left < previous.right && current.right > previous.left) {
      gaps.push(Math.round(current.top - previous.bottom));
    }
  }
  const observations = [];
  if (sizes.h1 && sizes.p && sizes.h1.median <= sizes.p.median) observations.push('h1-sin-mayor-escala');
  if (clipped.length) observations.push('posible-recorte');
  return {
    reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    composition: {
      container:container.localName, blocks:blocks.length,
      leftEdges:frequencies(boxes.map(b => Math.round(b.left))),
      verticalGaps:frequencies(gaps)
    },
    typography: {
      elements:text.length, sizes, families:frequencies(styles.map(s => s.fontFamily)),
      weights:frequencies(styles.map(s => s.fontWeight)),
      h1ToParagraph:sizes.p?.median && sizes.h1 ? Number((sizes.h1.median / sizes.p.median).toFixed(2)) : null,
      lines, clippedCount:clipped.length, clipped:clipped.slice(0, limit)
    },
    colors:frequencies(styles.map(s => s.color)),
    observations
  };
}

export async function measureContrast() {
  const result = await window.axe.run(document, { runOnly: ['color-contrast'] });
  function summarize(rules) {
    const nodes = rules.flatMap(rule => rule.nodes);
    const pairs = new Map();
    for (const node of nodes) {
      const check = [...node.any, ...node.all, ...node.none].find(c => c.id === 'color-contrast');
      const data = check?.data;
      const pair = {
        foreground:data?.fgColor ?? null, background:data?.bgColor ?? null,
        ratio:data?.contrastRatio ?? null, expected:data?.expectedContrastRatio ?? null
      };
      const key = JSON.stringify(pair);
      if (!pairs.has(key)) pairs.set(key, {...pair, count:0, example:node.target});
      pairs.get(key).count++;
    }
    return {
      nodes:nodes.length, distinct:pairs.size,
      pairs:[...pairs.values()].sort((a,b) => a.ratio - b.ratio).slice(0,200)
    };
  }
  return {
    engine:result.testEngine.version,
    passed:summarize(result.passes), failed:summarize(result.violations),
    incomplete:summarize(result.incomplete)
  };
}
