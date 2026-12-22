async function revisarVista({ controles = [], superficie, muestras = {}, piezas, primerCampo, cabecera, maxCabecera,
  minPiezas, obra, proporcion, tolerancia = .03, mensaje, recuperacion } = {}) {
  await document.fonts.ready
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  const raiz = document.documentElement
  const v = window.visualViewport
  const x = v?.offsetLeft ?? 0, y = v?.offsetTop ?? 0
  const ancho = v?.width ?? raiz.clientWidth, alto = v?.height ?? raiz.clientHeight
  const lista = s => Array.from(document.querySelectorAll(s))
  const visible = el => el.getClientRects().length > 0 &&
    (el.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) ??
     (getComputedStyle(el).visibility === 'visible' && getComputedStyle(el).opacity !== '0'))
  // Las mismas muestras sirven para controles, piezas y avisos. No mover el foco.
  // El navegador puede redondear el desplazamiento al píxel físico más cercano.
  const margen = .5 / (window.devicePixelRatio * (v?.scale || 1))
  function medir(el) {
    const r = el.getBoundingClientRect()
    const dentro = visible(el) && r.width > 0 && r.height > 0 &&
      r.left >= x-margen && r.top >= y-margen && r.right <= x+ancho+margen && r.bottom <= y+alto+margen
    const interceptores = new Set()
    if (dentro) for (const [u,w] of [[.5,.5],[.25,.25],[.75,.25],[.25,.75],[.75,.75]]) {
      const destino=document.elementFromPoint(r.left+r.width*u, r.top+r.height*w)
      if (!el.contains(destino)) interceptores.add(destino ? destino.localName+(destino.id ? '#'+destino.id : '') : 'fuera')
    }
    const recibe=dentro && !interceptores.size
    return { dentro, recibe, interceptores:[...interceptores], arriba:r.top-y, abajo:r.bottom-y, altura:r.height,
      tactil:r.width >= 44 && r.height >= 44,
      desactivado: el.matches(':disabled') || !!el.closest('[inert],[aria-disabled="true"]'),
      posibleRecorte: el.scrollWidth > el.clientWidth+1 || el.scrollHeight > el.clientHeight+1 }
  }
  const px = n => parseFloat(n) || 0
  function contenido(el, css) {
    return { ancho:el.clientWidth-px(css.paddingLeft)-px(css.paddingRight),
      alto:el.clientHeight-px(css.paddingTop)-px(css.paddingBottom) }
  }
  // Sólo medir texto de interfaz. No registrar valores introducidos por el usuario.
  const lienzo = document.createElement('canvas')
  function legibilidad(el, selector) {
    const select = el.matches('select:not([multiple])')
    const entrada = el.matches('input:is([type="search"],[type="text"],[type="email"],[type="tel"],[type="url"],:not([type]))')
    if (!select && !entrada && !el.matches('button')) return
    if (!entrada && !select) {
      if (!el.innerText.trim()) return
      return { recorte:el.scrollWidth>el.clientWidth+1 || el.scrollHeight>el.clientHeight+1 }
    }
    const css=getComputedStyle(el), caja=contenido(el,css)
    const candidatos=select ? Array.from(el.options,o=>o.label) : []
    if (typeof muestras[selector]==='string') candidatos.push(muestras[selector])
    const ctx=lienzo.getContext('2d')
    function anchoTexto(texto, estilo) {
      ctx.font=estilo.font || [estilo.fontStyle,estilo.fontWeight,estilo.fontSize,estilo.fontFamily].join(' ')
      if ('letterSpacing' in ctx) ctx.letterSpacing=px(estilo.letterSpacing)+'px'
      if ('wordSpacing' in ctx) ctx.wordSpacing=px(estilo.wordSpacing)+'px'
      if (estilo.textTransform==='uppercase') texto=texto.toUpperCase()
      if (estilo.textTransform==='lowercase') texto=texto.toLowerCase()
      return ctx.measureText(texto).width
    }
    const guia=entrada && el.placeholder ? anchoTexto(el.placeholder,getComputedStyle(el,'::placeholder')) : 0
    const requerido=Math.max(guia,...candidatos.map(t=>anchoTexto(t,css)))
    const disponible=caja.ancho-Math.max(0,px(css.textIndent))
    // El espacio de la flecha nativa varía según navegador y sistema.
    const revisarFlecha=select && css.appearance!=='none' && disponible-requerido<px(css.fontSize)*1.25
    return { disponible, requerido, revisarFlecha, recorte:!requerido ? null :
      requerido>disponible+1 ? true : revisarFlecha ? null : false }
  }
  function uno(selector) {
    const nodos = lista(selector).filter(visible)
    return { selector, visibles:nodos.length, ...(nodos.length===1 ? {...medir(nodos[0]), texto:legibilidad(nodos[0],selector)} : {}) }
  }
  const acciones = controles.map(uno)
  const aceptacion = {}
  function prueba(nombre, pasa, datos) {
    aceptacion[nombre] = { estado:pasa == null ? 'no ejecutado' : pasa ? 'aprobado' : 'fallido', ...datos }
  }
  if (superficie) {
    if (!acciones.length) throw new TypeError('Indica los mandos activos en controles')
    const escena=uno(superficie)
    const bloqueados=acciones.filter(a=>!a.recibe || a.desactivado)
    prueba('mandos', !bloqueados.length, {bloqueados})
    // Una capa de mandos puede cubrir parte del visor. El gesto se prueba aparte.
    const zona=escena.visibles===1 ? lista(superficie).find(visible) : null
    let punto=null
    if (zona) {
      const r=zona.getBoundingClientRect()
      const izq=Math.max(x,r.left), arriba=Math.max(y,r.top)
      const w=Math.min(x+ancho,r.right)-izq, h=Math.min(y+alto,r.bottom)-arriba
      if (w>0 && h>0) for (const u of [.5,.25,.75]) {
        const cx=izq+u*w, cy=arriba+h/2
        if (zona.contains(document.elementFromPoint(cx,cy))) { punto=[cx,cy]; break }
      }
    }
    prueba('superficie', punto ? true : zona ? null : false, {escena,punto})
  }
  const textos=acciones.filter(a=>a.texto)
  if (textos.length || acciones.some(a=>a.visibles!==1)) {
    const recortados=textos.filter(a=>a.texto.recorte).map(a=>a.selector)
    const pendientes=textos.filter(a=>a.texto.recorte==null).map(a=>a.selector)
    const ausentesOAmbiguos=acciones.filter(a=>a.visibles!==1).map(a=>a.selector)
    prueba('legibilidad', recortados.length || ausentesOAmbiguos.length ? false :
      pendientes.length ? null : true, {recortados, pendientes, ausentesOAmbiguos})
  }
  function positivo(n, clave) {
    if (!Number.isFinite(n) || n<=0) throw new RangeError(clave)
  }
  if (primerCampo) {
    const campo = uno(primerCampo)
    const etiquetas = campo.visibles===1 ? [...(lista(primerCampo).find(visible).labels || [])].filter(visible) : []
    const rotulos = etiquetas.map(medir)
    prueba('inicio', !!campo.recibe && !campo.desactivado && rotulos.every(r=>r.dentro), {campo,rotulos})
  }
  if (maxCabecera != null && !cabecera) throw new TypeError('Falta cabecera')
  if (cabecera) {
    const zona = uno(cabecera)
    if (maxCabecera != null && !(Number.isFinite(maxCabecera) && maxCabecera>0 && maxCabecera<=1)) throw new RangeError('maxCabecera')
    const fraccion = zona.visibles===1 ? Math.max(0, Math.min(alto,zona.abajo)-Math.max(0,zona.arriba))/alto : null
    prueba('cabecera', maxCabecera == null ? null : fraccion != null && fraccion<=maxCabecera,
      {zona,fraccion,maxCabecera})
  }
  if (mensaje || recuperacion) {
    if (!mensaje || !recuperacion) throw new TypeError('Indica mensaje y recuperacion juntos')
    const aviso=uno(mensaje), accion=uno(recuperacion)
    const conTexto=aviso.visibles===1 && !!lista(mensaje).find(visible).innerText?.trim()
    prueba('reintento', !!(conTexto && aviso.recibe && !aviso.posibleRecorte && accion.recibe && !accion.desactivado),
      {aviso,accion,conTexto})
  }
  if ((minPiezas != null || obra) && !piezas) throw new TypeError('Falta piezas')
  const anclasRotas = lista('a[href^="#"]').map(a => a.getAttribute('href')).filter(h => {
    if (h === '#') return false
    try {
      const id = decodeURIComponent(h.slice(1))
      return !document.getElementById(id) && !lista('a[name]').some(a => a.name === id)
    } catch { return true }
  })
  const diferidas=[]
  const imagenes = Array.from(document.images, (img, indice) => {
    const fuente=img.currentSrc || img.getAttribute('src')?.trim() || img.srcset.trim() ||
      img.closest('picture')?.querySelector('source[srcset]')?.srcset.trim()
    if (!fuente && !visible(img) && img.closest('dialog:not([open]),[hidden],template')) {
      diferidas.push(indice)
      return null
    }
    return {indice,estado:!img.complete ? 'pendiente' : img.naturalWidth ? 'cargada' : 'fallida'}
  }).filter(i => i && i.estado !== 'cargada')
  const filas = []
  let solapamiento = false
  const items = piezas ? lista(piezas).filter(visible) : []
  if (piezas) {
    const cajas = items.map(el => el.getBoundingClientRect())
      .filter(r => r.width && r.height).sort((a,b) => a.top-b.top || a.left-b.left)
    for (const r of cajas) {
      let fila = filas.at(-1)
      if (!fila || r.top - fila[0].top > 1) filas.push(fila = [])
      if (filas.at(-2)?.some(b => b.bottom > r.top) ||
          fila.some(b => r.left < b.right && r.right > b.left)) solapamiento = true
      fila.push(r)
    }
  }
  if (piezas && minPiezas != null) {
    if (!Number.isSafeInteger(minPiezas) || minPiezas<1) throw new RangeError('minPiezas')
    const completas=items.filter(el=>medir(el).recibe).length
    prueba('densidad', completas>=minPiezas && !solapamiento, {completas,total:items.length,minPiezas,solapamiento})
  }
  if (proporcion != null && !obra) throw new TypeError('Falta obra')
  if (obra) {
    if (proporcion != null) positivo(proporcion,'proporcion')
    if (!(Number.isFinite(tolerancia) && tolerancia>=0 && tolerancia<1)) throw new RangeError('tolerancia')
    const detalles=items.map((item,indice)=>{
      const nodos=[...item.querySelectorAll(obra)].filter(visible)
      if (nodos.length!==1) return {indice,ok:false,encontradas:nodos.length}
      const el=nodos[0], r=el.getBoundingClientRect(), vb=el.viewBox?.baseVal
      const natural=vb?.height ? vb.width/vb.height :
        el.naturalHeight ? el.naturalWidth/el.naturalHeight : null
      const referencia=proporcion ?? natural
      const css=getComputedStyle(el), caja=contenido(el,css)
      if (!r.width || !r.height || caja.ancho<=0 || caja.alto<=0) return {indice,ok:false}
      if (el.matches('img') && !natural) return {indice,ok:el.complete ? false : null}
      const marco=caja.ancho/caja.alto
      const ajuste=vb ? (el.preserveAspectRatio.baseVal.align===1 ? 'fill' :
        el.preserveAspectRatio.baseVal.meetOrSlice===2 ? 'cover' : 'contain') :
        el.matches('img') ? css.objectFit : 'fill'
      const actual=natural && ajuste!=='fill' ? natural : marco
      const recorte=ajuste==='cover' && Math.abs(marco/natural-1)>tolerancia ||
        ajuste==='none' && (el.naturalWidth>caja.ancho || el.naturalHeight>caja.alto)
      return {indice,marco,ajuste,recorte,actual,referencia,
        ok:referencia ? Math.abs(actual/referencia-1)<=tolerancia : null}
    })
    prueba('proporcion', !detalles.length || detalles.some(d=>d.ok===false) ? false :
      detalles.some(d=>d.ok==null) ? null : true, {detalles,tolerancia})
  }
  return { aceptacion, margen, titulo: document.title.trim(), ancho, alto, desplazamiento: [scrollX, scrollY],
    excesoHorizontal: raiz.scrollWidth - raiz.clientWidth, anclasRotas, imagenes, diferidas,
    acciones: controles.length ? acciones : null,
    reticula: piezas ? { filas: filas.map(f => f.length), solapamiento } : null }
}
