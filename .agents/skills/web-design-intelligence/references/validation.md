# Validación con evidencia

Adapta las comprobaciones a las rutas y comportamientos modificados. Usa las herramientas existentes del proyecto o del cliente. No inventes comandos `design audit` ni instales una suite completa para una corrección pequeña.

## Pantalla inicial y movimiento

Para [teléfonos](telefono.md), anota por estado el tamaño del viewport visual y los controles previstos. Mide antes de hacer foco o pulsar. Verifica que todos los controles estén presentes, sean legibles y se puedan usar sin desplazar la página ni sus contenedores. Repite después de cambiar la orientación y cargar las fuentes. Comprueba que el dedo no tape la información que la acción modifica.

Para [movimiento natural](motion.md#movimiento-natural), registra al menos una secuencia con tiempo y posición. Compara velocidad, trayectoria y punto de apoyo con la mecánica prevista. Comprueba la interrupción, la pausa y el estado reducido, además del encuadre inicial y final.

## Antes de entregar un archivo autocontenido

Contrasta la fuente final con el DOM. Si un rótulo se superpone a un patrón, revisa primero si una etiqueta quedó cortada y el navegador desplazó el texto a otro contenedor. Comprueba los números, las notas y las etiquetas sobre los tonos más claros y oscuros de la imagen. Cuando el fondo varíe, una superficie opaca bajo el texto puede conservar el dibujo sin perder legibilidad.

Si el encargo impone un máximo de caracteres, mide la entrega completa, incluidos estilos y espacios. Para reducirla, retira adornos redundantes antes de sacrificar el foco visible, la semántica o los datos. Repite el recorrido con teclado sobre la copia final.

## Acciones con respuesta temporal

Antes de activar un control, identifica qué acción promete y cómo reconocer el resultado. Prueba éxito, repetición rápida, fallo y recuperación con teclado. Comprueba que foco, etiqueta, anuncio y estado real coincidan. Para envíos irreversibles usa una simulación y comprueba que una segunda activación no duplique la operación.

En acciones reversibles como copiar, repite antes de que caduque la confirmación. Espera a que se borre y simula un rechazo. Mantén la etiqueta estable, anuncia el resultado en una región de estado y ofrece una vía manual. Cancela temporizadores previos e ignora respuestas antiguas. Si necesitas JavaScript sin framework, adapta [la función de confirmación](../assets/copy-feedback.mjs) con un botón de tipo button, un elemento con `role="status"` y el texto público que se va a copiar.

## Comprobaciones autónomas

Selecciona las comprobaciones pertinentes al encargo. Usa las herramientas del proyecto si existen. Las funciones siguientes se pueden ejecutar por separado en JavaScript y no requieren instalar paquetes. No ejecutes código de páginas de procedencia desconocida.

### Integridad de la entrega

Si se pide solo HTML completo con límite de caracteres, pasa a esta función la respuesta original sin recortar ni extraer el código. Cuenta puntos de código Unicode, espacios y saltos de línea. Si el contrato utiliza bytes, mide con `TextEncoder` en la codificación acordada. Los extremos correctos no garantizan que el contenido esté completo.

```js
function revisarHTML(texto, limite) {
  if (typeof texto !== 'string' || !Number.isSafeInteger(limite) || limite < 1)
    throw new TypeError('Se requiere texto y un límite entero positivo')
  const caracteres = Array.from(texto).length
  const errores = []
  if (caracteres > limite) errores.push('longitud')
  if (!/^\s*<!doctype\s+html\s*>/i.test(texto)) errores.push('inicio')
  if (!/<\/html\s*>\s*$/i.test(texto)) errores.push('cierre')
  return { caracteres, margen: limite - caracteres, errores }
}
```

### Recursos, acciones y geometría

Ejecuta `revisarVista` en el documento renderizado después de cargar datos y fuentes. Pasa en `controles` un selector único por cada acción prevista en ese estado, incluso las que sospechas que faltan. Usa `piezas` para los hijos directos de una sola retícula regular. Si se omiten, esas mediciones quedan pendientes. Ejecuta antes de usar herramientas que desplacen el documento automáticamente.

```js
async function revisarVista({ controles = [], piezas } = {}) {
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
  const acciones = controles.map(selector => {
    const nodos = lista(selector).filter(visible)
    if (nodos.length !== 1) return { selector, visibles: nodos.length }
    const el = nodos[0], r = el.getBoundingClientRect()
    const dentro = r.left >= x && r.top >= y && r.right <= x + ancho && r.bottom <= y + alto
    const recibe = dentro && [[.5,.5],[.25,.25],[.75,.25],[.25,.75],[.75,.75]]
      .every(([u,w]) => el.contains(document.elementFromPoint(r.left+r.width*u, r.top+r.height*w)))
    return { selector, visibles: 1, dentro, recibe, tactil: r.width >= 44 && r.height >= 44,
      desactivado: el.matches(':disabled, [aria-disabled="true"]') || !!el.closest('[inert]'),
      posibleRecorte: el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight }
  })
  const anclasRotas = lista('a[href^="#"]').map(a => a.getAttribute('href')).filter(h => {
    if (h === '#') return false
    try {
      const id = decodeURIComponent(h.slice(1))
      return !document.getElementById(id) && !lista('a[name]').some(a => a.name === id)
    } catch { return true }
  })
  const imagenes = Array.from(document.images, (img, indice) => ({
    indice, estado: !img.complete ? 'pendiente' : img.naturalWidth ? 'cargada' : 'fallida'
  })).filter(i => i.estado !== 'cargada')
  const filas = []
  let solapamiento = false
  if (piezas) {
    const cajas = lista(piezas).filter(visible).map(el => el.getBoundingClientRect())
      .filter(r => r.width && r.height).sort((a,b) => a.top-b.top || a.left-b.left)
    for (const r of cajas) {
      let fila = filas.at(-1)
      if (!fila || r.top - fila[0].top > 1) filas.push(fila = [])
      if (filas.at(-2)?.some(b => b.bottom > r.top) ||
          fila.some(b => r.left < b.right && r.right > b.left)) solapamiento = true
      fila.push(r)
    }
  }
  return { titulo: document.title.trim(), ancho, alto, desplazamiento: [scrollX, scrollY],
    excesoHorizontal: raiz.scrollWidth - raiz.clientWidth, anclasRotas, imagenes,
    acciones: controles.length ? acciones : null,
    reticula: piezas ? { filas: filas.map(f => f.length), solapamiento } : null }
}
```

- **Cobertura.** Repite por estado y a ambos lados del punto de cambio. Compara con el inventario inicial, verifica áreas seguras, etiquetas, iconos, imágenes de fondo y recursos diferidos. Un resultado vacío no descarta defectos en un iframe, un árbol de sombra o contenido aún sin cargar. Inspecciona manualmente los bordes interiores y el foco. Resuelve las mediciones pendientes antes de emitir un dictamen.
- **Columnas.** Contrasta el número de piezas por fila con el previsto en cada ancho. Exige al menos una fila completa cuando haya suficientes piezas. Acepta una última fila parcial si mantiene el orden y la cantidad total. Revisa aparte las composiciones escalonadas, superpuestas o con celdas combinadas.
- **Acción principal.** Confirma el rol, el nombre accesible, el destino y el estado esperado. Recorre la interfaz con Tab y Mayús+Tab, activa con teclado y comprueba la recepción del puntero sin lanzar operaciones externas. Para un fragmento verifica el elemento visible tras navegar. Para correo revisa destinatario y parámetros decodificados. Simula los envíos y distingue la recepción del clic de la finalización de la tarea.
- **Accesibilidad.** Revisa orden de lectura, etiquetas, texto alternativo, avisos de error, trampas de teclado y retorno del foco. Si se utiliza axe, conserva por separado infracciones y resultados incompletos con regla, nodo y versión. Completa la revisión manualmente.

### Composición, tipografía y contraste

Compara título, primer párrafo representativo, agrupaciones, alineaciones y separaciones con el contenido real. Registra tamaño, peso, interlineado, longitud de la última línea, alturas y recortes. Una línea adicional puede ser una adaptación válida. Contrasta con capturas y con la tarea del visitante.

Mide los pares de color efectivos con la [referencia de contraste de WCAG](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Para texto normal comprueba 4,5 a 1 y para texto grande 3 a 1 cuando corresponda. Revisa los fondos reales tras aplicar transparencia, degradados, imágenes y capas. Si el fondo cambia, repite en inicio, transición, reposo, foco, interacción y movimiento reducido. Marca como pendiente cualquier combinación que el analizador no pueda resolver.

Antes de modificar un color compartido, identifica la variable o regla que controla cada uso. Ensaya el cambio en una copia y verifica todos sus pares, incluidos los que ya pasaban. Conserva la identidad visual y evita sustituir colores globalmente por coincidencia de valor.

### Corregir sin introducir regresiones

Localiza el primer elemento que excede el ancho disponible. Comprueba cajas que salen por la izquierda o la derecha, anchos mínimos, cadenas largas, medios y recortes internos. Distingue el desplazamiento intencional del desbordamiento accidental. Prueba un cambio acotado en una copia o rama de trabajo. Repite las mismas acciones, tamaños y preferencias antes y después. Si empeora un estado, falta evidencia o el defecto persiste sin progreso, descarta el cambio y revisa la causa. Integra solo las reglas justificadas y vuelve a medir la ruta final.

Cuando compares versiones, conserva el mismo contenido, entorno y presupuesto. Registra hallazgos y pendientes por estado y ancho con la evidencia original. No atribuyas una mejora a la skill si también cambió el encargo o la herramienta.

## Procedimiento

1. Ejecuta build, lint o pruebas disponibles y pertinentes. Registra comando y resultado; un script inexistente no cuenta como ejecutado.
2. Con navegador, recorre la tarea principal y los estados afectados: enlaces, menú, formulario y errores cuando existan. Evita acciones externas reales no autorizadas; para envíos usa entorno de prueba o mocks explícitos.
3. Revisa tamaños objetivo, foco y recorrido por teclado. Comprueba reflow, contraste y etiquetas con métodos adecuados al alcance.
4. Captura estados representativos. Si puedes ver las imágenes, revísalas: jerarquía, legibilidad, encuadres, ritmo y coherencia con el brief. Si sólo puedes generarlas, entrega las capturas como pendientes de revisión visual.
5. Si hay movimiento, comprueba también la preferencia reducida y la disponibilidad del contenido.
6. Corrige problemas sustentados por evidencia y repite las comprobaciones afectadas. Reporta bloqueos sin afirmar que la entrega está aprobada.

## Qué prueba cada herramienta

| Evidencia | Permite concluir | No demuestra |
|---|---|---|
| Build exitoso | El código cumple ese proceso de compilación | Que el sitio se vea o funcione correctamente |
| Captura revisada | Apariencia de ese estado y viewport | Teclado, envío real o todos los tamaños |
| Recorrido registrado | Funcionamiento observado de esa tarea | Ausencia de otros defectos |
| axe u otro analizador | Resultados de las reglas ejecutadas | Conformidad WCAG completa |
| Comparación visual | Diferencias respecto a una referencia | Belleza u originalidad |
| Lighthouse local | Métricas bajo esas condiciones de laboratorio | INP real de la población en producción |

Las capturas de regresión requieren condiciones consistentes: navegador, sistema, viewport, fuentes y datos. No actualices una referencia automáticamente para silenciar una diferencia no revisada. Consulta [Playwright: capturas](https://playwright.dev/docs/test-snapshots) y [accesibilidad](https://playwright.dev/docs/accessibility-testing) cuando uses esas herramientas.

## Registro mínimo

Para trabajos pequeños basta una lista en la entrega. Para diseños completos registra una tabla en DESIGN.md o un reporte enlazado:

| Check | Ruta y estado | Método / entorno | Estado | Evidencia | Límite |
|---|---|---|---|---|---|

Estados permitidos: `aprobado`, `fallido`, `no ejecutado`, `no aplicable`. Incluye fecha y ubicación de archivos. Un error de herramienta se registra como `no ejecutado` con su causa, no como aprobado. Usa `no aplicable` con motivo, no para esconder evidencia faltante.

No apruebes una entrega con navegación principal rota, contenido esencial inaccesible o fallos conocidos que impidan la tarea objetivo. Distingue esos bloqueos de ajustes estéticos opcionales.

Para rendimiento, [Web Vitals](https://web.dev/articles/vitals) define objetivos de campo LCP ≤2.5 s, INP ≤200 ms y CLS ≤0.1 al percentil 75. Si sólo mediste laboratorio, etiquétalo así. Para accesibilidad usa los criterios aplicables de [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/), con revisión manual complementaria.
