# Validación con evidencia

Adapta los checks a las rutas y comportamientos modificados. Usa las herramientas existentes del proyecto o del cliente. No inventes comandos `design audit` ni instales una suite completa para una corrección pequeña.

## Pantalla inicial y movimiento

Para [teléfonos](telefono.md), anota por estado el tamaño del viewport visual y los controles previstos. Mide antes de hacer foco o pulsar. Verifica que todos los controles estén presentes, sean legibles y se puedan usar sin desplazar la página ni sus contenedores. Repite después de cambiar la orientación y cargar las fuentes. Comprueba que el dedo no tape la información que la acción modifica.

Para [movimiento natural](motion.md#movimiento-natural), registra al menos una secuencia con tiempo y posición. Compara velocidad, trayectoria y punto de apoyo con la mecánica prevista. Comprueba la interrupción, la pausa y el estado reducido, además del encuadre inicial y final.

## Antes de entregar un archivo autocontenido

Contrasta la fuente final con el DOM. Si un rótulo se superpone a un patrón, revisa primero si una etiqueta quedó cortada y el navegador desplazó el texto a otro contenedor. Comprueba los números, las notas y las etiquetas sobre los tonos más claros y oscuros de la imagen. Cuando el fondo varíe, una superficie opaca bajo el texto puede conservar el dibujo sin perder legibilidad.

Si el encargo impone un máximo de caracteres, mide la entrega completa, incluidos estilos y espacios. Para reducirla, retira adornos redundantes antes de sacrificar el foco visible, la semántica o los datos. Repite el recorrido con teclado sobre la copia final.

## Acciones con respuesta temporal

Antes de activar un control, identifica qué acción promete y cómo reconocer el resultado. Prueba éxito, repetición rápida, fallo y recuperación con teclado. Comprueba que foco, etiqueta, anuncio y estado real coincidan. Para envíos irreversibles usa una simulación y comprueba que una segunda activación no duplique la operación.

En acciones reversibles como copiar, repite antes de que caduque la confirmación. Espera a que se borre y simula un rechazo. Mantén la etiqueta estable, anuncia el resultado en una región de estado y ofrece una vía manual. Cancela temporizadores previos e ignora respuestas antiguas. Si necesitas JavaScript sin framework, adapta [este ejemplo](../assets/copy-feedback.mjs) con un botón de tipo button, un elemento con `role="status"` y el texto público que se va a copiar.

## Evaluador opcional WDI

Si el encargo exige un documento HTML5 completo con límite en caracteres y tienes el evaluador 1.1, ejecuta `node scripts/html-budget.mjs respuesta.html 4400` con el límite real y el texto íntegro antes de extraer código. Comprueba `remaining` e `issues`. Un número negativo indica cuánto debes recortar. El recuento incluye espacios y saltos de línea. Comprueba aparte la estructura interna y que no se pierdan datos, ilustraciones ni acciones.

En un proyecto que ya incluya el evaluador WDI, comprueba su disponibilidad con `node scripts/design.mjs --help` desde la raíz de ese proyecto. La carpeta distribuible de la skill también funciona sola. Si falta el evaluador o el proyecto se sirve por HTTP, usa las herramientas de prueba del proyecto.

Para HTML local de confianza usa `node scripts/design.mjs validate ruta/index.html`. En un ajuste de layout basta `responsive`. Para revisar accesibilidad usa `accessibility`. Para un enlace principal confirmado añade a validate `--cta "Contactar" --href "#contacto"` con el nombre accesible y destino reales. Usa `--email` sólo si se espera un enlace de correo visible. El modo de prueba del enlace verifica foco, destino declarado y recepción de clic. Comprueba aparte que la acción se complete en un entorno autorizado.

Si el contexto es limitado y la ayuda ofrece `--compact`, añade `--compact evidencia.json` con una ruta nueva. Revisa fallos y pendientes por ancho. Consulta el campo `ref` de cada hallazgo con `node scripts/design.mjs detail evidencia.json /checks/0`, sustituyendo la referencia del ejemplo. Conserva el informe completo para verificar las conclusiones.

Lee el JSON por ancho, corrige defectos reproducibles y repite los controles afectados. Conserva los resultados incompletos de axe para revisión manual. Si una herramienta falla, declara pendientes las propiedades sin medir. Este análisis cubre los estados y anchos registrados.

### Revisar composición, tipografía y contraste

Si el encargo incluye jerarquía o color y el evaluador está disponible, usa `node scripts/design.mjs visual ruta/index.html --widths 320,1440` con los anchos del proyecto. Contrasta las medidas de escala, alineación, separaciones y posibles recortes con el contenido y las capturas. Trátalas como observaciones. El estado del comando refleja la regla de contraste y la ejecución. Revisa los pares incompletos y el estado normal de las animaciones, pues la medición solicita movimiento reducido.

Si el contraste cambia durante la entrada, conserva la medición inicial y repite al finalizar la transición y con movimiento reducido. Documenta cada estado por separado. Una transición nunca debe impedir usar el control.

Antes de aplicar una propuesta de `sharedColors`, confirma que las combinaciones comparten el mismo token CSS. Prueba el color en una copia, repite la medición en todos los anchos y revisa su identidad, foco y estados. Evita sustituir valores globalmente por coincidencia de color.

### Probar una corrección de reflow

Si el encargo permite editar y el HTML local presenta un desbordamiento accidental, prueba `node scripts/design.mjs repair ruta/index.html --output ruta/propuesta.html` con una salida nueva junto al original. Conserva los mismos anchos y acciones de la validación inicial. La herramienta ensaya hasta dos correcciones de ancho o corte de texto sobre elementos con ID único. Usa `feedback` y `reason` para identificar bloqueos.

Revisa la copia aprobada y el CSS propuesto en `attempts`. Integra sólo las reglas justificadas en los estilos del proyecto y vuelve a validar la ruta real. Si hay regresiones, falta evidencia o el mismo defecto persiste sin progreso, cambia el diagnóstico o declara el pendiente. Evita repetir el comando indefinidamente.

## Procedimiento

1. Ejecuta build, lint o pruebas disponibles y pertinentes. Registra comando y resultado; un script inexistente no cuenta como ejecutado.
2. Con navegador, recorre la tarea principal y los estados afectados: enlaces, menú, formulario y errores cuando existan. Evita acciones externas reales no autorizadas; para envíos usa entorno de prueba o mocks explícitos.
3. Revisa tamaños objetivo, foco y recorrido por teclado. Comprueba reflow, contraste y etiquetas con métodos adecuados al alcance.
4. Captura estados representativos. Si puedes ver las imágenes, revísalas: jerarquía, legibilidad, encuadres, ritmo y coherencia con el brief. Si sólo puedes generarlas, entrega las capturas como pendientes de revisión visual.
5. Si hay movimiento, comprueba también la preferencia reducida y la disponibilidad del contenido.
6. Corrige problemas sustentados por evidencia y repite los checks afectados. Reporta bloqueos sin afirmar que la entrega está aprobada.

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
