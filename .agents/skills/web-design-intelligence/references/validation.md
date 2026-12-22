# Validación con evidencia

Adapta las comprobaciones a las rutas y comportamientos modificados. Usa las herramientas existentes del proyecto o del cliente. No inventes comandos `design audit` ni instales una suite completa para una corrección pequeña.

## R61 · Revisa la pantalla inicial y la respuesta a acciones

## Pantalla inicial y movimiento

En teléfono aplica la [prueba de acceso por estado](telefono.md#prueba-de-aceptación). Repite después de cambiar la orientación y cargar las fuentes. Comprueba que el dedo no tape la información que la acción modifica.

Para [movimiento natural](motion-realism.md#movimiento-natural), registra al menos una secuencia con tiempo y posición. Compara velocidad, trayectoria y punto de apoyo con la mecánica prevista. Comprueba la interrupción, la pausa y el estado reducido, además del encuadre inicial y final.

## Acciones con respuesta temporal

Antes de activar un control, identifica qué acción promete y cómo reconocer el resultado. Prueba éxito, repetición rápida, fallo y recuperación con teclado. Comprueba que foco, etiqueta, anuncio y estado real coincidan. Tras activar desde el borde inferior de la vista, verifica que se leen el resultado y el siguiente paso sin desplazamiento manual, también con el teclado abierto cuando proceda. Para envíos irreversibles usa una simulación y comprueba que una segunda activación no duplique la operación.

En acciones reversibles como copiar, repite antes de que caduque la confirmación. Espera a que se borre y simula un rechazo. Mantén la etiqueta estable, anuncia el resultado en una región de estado y ofrece una vía manual. Cancela temporizadores previos e ignora respuestas antiguas. Si necesitas JavaScript sin framework, adapta [la función de confirmación](../assets/copy-feedback.mjs) con un botón de tipo button, un elemento con `role="status"` y el texto público que se va a copiar.

## R62 · Ejecuta las comprobaciones autónomas aplicables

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

Ejecuta `revisarVista` en el documento renderizado después de cargar datos y fuentes. Pasa en `controles` un selector único por cada acción que deba estar visible en ese punto del recorrido, incluso si sospechas que falta. Repite la medición tras desplazarte o abrir un panel. Evalúa la visibilidad inicial según R26. Usa `piezas` para los hijos directos de una sola retícula regular. Si se omiten, esas mediciones quedan pendientes. Ejecuta antes de usar herramientas que desplacen el documento automáticamente.

Usa la función autónoma [revisarVista](../assets/revisar-vista.js) en el contexto de la página de prueba. Carga el archivo como script clásico del evaluador o evalúa su contenido junto con la llamada. No lo incluyas en la entrega web. Conserva las mediciones de `controles` y `piezas` aunque no se especifiquen criterios de aceptación.

### Aceptación por estado

Antes de probar fija los selectores y objetivos según R21, R26 y R30. Ejecuta los casos aplicables en cada tamaño de R28. Ejemplos independientes con límites ilustrativos:

```js
// Vista inicial del formulario, antes de enfocar o desplazar
await revisarVista({primerCampo:'form [name="nombre"]', cabecera:'header', maxCabecera:0.33})
// Colección poblada, con título y acciones dentro de cada pieza
await revisarVista({piezas:'main > article', minPiezas:2, obra:'svg'})
// Barra de exploración con una consulta representativa, sin datos personales
await revisarVista({controles:['#q','#filter','#clear'], muestras:{'#q':'Editorial'}})
// Visor activo. Incluye todos los mandos habilitados que deban responder ahora.
await revisarVista({superficie:'canvas', controles:['#left','#right','#reset']})
// Tras provocar el fallo, sin reposicionar la vista desde la prueba
await revisarVista({mensaje:'[role="alert"]', recuperacion:'form button[type="submit"]'})
```

- `primerCampo` comprueba posición, activación y límites de etiquetas nativas visibles. Para otros rótulos revisa la asociación y la visibilidad manualmente. `maxCabecera` limita la fracción de altura visible ocupada por la cabecera. Sin límite se informa sólo la medida.
- `minPiezas` cuenta piezas completas de la retícula sin solapamiento. Define el mínimo para los datos y el tamaño probados. Para `obra` usa un descendiente por pieza. Se compara el contenido ajustado con el `viewBox`, las dimensiones naturales o una `proporcion` explícita (ancho / alto). Tolerancia relativa por defecto de 0,03. Sin referencia queda pendiente. Revisa `recorte` por separado y confirma visualmente transformaciones, bandas y cortes. Vuelve a medir `diferidas` al abrir el diálogo o mostrar la sección.
- `legibilidad` estima el ajuste del texto en los `controles` indicados. Usa la guía del campo, las opciones del selector y las `muestras` suministradas. En botones con texto detecta desbordamiento. Si falta una referencia de texto o el margen para la flecha nativa es dudoso, verifica la captura. Comprueba además iconos, superposiciones, contraste y ampliación.
- Con `superficie`, revisa `mandos.bloqueados` e `interceptores`. Usa `superficie.punto` como inicio candidato del arrastre en coordenadas de la ventana. Si no se encuentra, inspecciona la zona libre. Completa la prueba funcional de [R54](realtime-3d.md). La recepción geométrica por sí sola no prueba el cambio de vista.
- `mensaje` y `recuperacion` comprueban juntos el aviso con texto y la acción habilitada. Contrasta el texto con el fallo esperado y activa el control para verificar el resultado real.

Revisa cada entrada de `aceptacion`. Los criterios omitidos no se evalúan. Un selector solicitado ausente o ambiguo falla. La comprobación geométrica muestrea cinco puntos y puede requerir revisión de superposiciones o elementos con `pointer-events:none`. Si falla un caso, aplica R63 y repite con los mismos datos y umbrales. Sin navegador registra la prueba como no ejecutada.

- **Cobertura.** Repite por estado y a ambos lados del punto de cambio. Compara con el inventario inicial, verifica áreas seguras, etiquetas, iconos, imágenes de fondo y recursos diferidos. Un resultado vacío no descarta defectos en un iframe, un árbol de sombra o contenido aún sin cargar. Inspecciona manualmente los bordes interiores y el foco. Resuelve las mediciones pendientes antes de emitir un dictamen.
- **Columnas.** Contrasta el número de piezas por fila con el previsto en cada ancho. Exige al menos una fila completa cuando haya suficientes piezas. Acepta una última fila parcial si mantiene el orden y la cantidad total. Revisa aparte las composiciones escalonadas, superpuestas o con celdas combinadas.

Completa la revisión de [accesibilidad y contraste](accessibility.md).

## R63 · Verifica el fallo y respeta el alcance

En una auditoría de sólo lectura documenta cómo reproducir el fallo y qué resultado demostraría su resolución. Aplica las correcciones siguientes únicamente cuando se hayan pedido cambios.

### Corregir sin introducir regresiones

Localiza el primer elemento que excede el ancho disponible. Comprueba cajas que salen por la izquierda o la derecha, anchos mínimos, cadenas largas, medios y recortes internos. Distingue el desplazamiento intencional del desbordamiento accidental. Prueba un cambio acotado en una copia o rama de trabajo. Repite las mismas acciones, tamaños y preferencias antes y después. Si empeora un estado, falta evidencia o el defecto persiste sin progreso, descarta el cambio y revisa la causa. Integra solo las reglas justificadas y vuelve a medir la ruta final.

Cuando compares versiones, conserva el mismo contenido, entorno y presupuesto. Registra hallazgos y pendientes por estado y ancho con la evidencia original. No atribuyas una mejora a la skill si también cambió el encargo o la herramienta.

## Procedimiento

1. Ejecuta build, lint o pruebas disponibles y pertinentes. Registra comando y resultado; un script inexistente no cuenta como ejecutado.
2. Con navegador, recorre la tarea principal y los estados afectados: enlaces, menú, formulario y errores cuando existan. Evita acciones externas reales no autorizadas; para envíos usa entorno de prueba o mocks explícitos.
3. Revisa tamaños objetivo, foco y recorrido por teclado. Comprueba reflow, contraste y etiquetas con métodos adecuados al alcance.
4. Captura estados representativos. Si puedes ver las imágenes, revísalas: jerarquía, legibilidad, encuadres, ritmo y coherencia con el brief. Si sólo puedes generarlas, entrega las capturas como pendientes de revisión visual.
5. Si hay movimiento, comprueba también la preferencia reducida y la disponibilidad del contenido.
6. Si el encargo incluye implementación, corrige problemas sustentados por evidencia y repite las comprobaciones afectadas. Reporta bloqueos sin afirmar que la entrega está aprobada.

## R64 · Informa sólo de lo que demuestra cada herramienta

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
