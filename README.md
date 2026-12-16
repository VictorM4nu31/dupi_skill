# Web Design Intelligence

Versión estable 1.0.0 para planear, diseñar e implementar sitios de marca, landing pages y portafolios.

En desarrollo · [Plan y avances de la 1.1 sobre creatividad visual y dirección artística](docs/plan-1.1.md).

Consulta el [registro de distribución local](evaluations/results/release-1.0.0/README.md) y prueba [Umbría](evaluations/results/release-1.0.0/with-skill/index.html) a 320 px. La versión incorpora controles de longitud, cierres HTML y contraste derivados de las pruebas de Lumbre. Para usarla en otro proyecto extrae la carpeta `web-design-intelligence` en `.agents/skills/` y comprueba su presencia en el cliente.

La 0.9.9 incorpora una evaluación de Lumbre con tres condiciones, consumo por paso y pruebas de teclado. Para valorar el resultado sin conocer las condiciones, abre [la primera ficha](evaluations/results/mimo-099-lumbre/review/53172047-acd4-4fda-9892-6681c67b808d.html). La [segunda ficha](evaluations/results/mimo-099-lumbre/review/c0acdd5c-c835-44fc-a33c-ddd08d7707e1.html) invierte el orden para otra persona. Consulta el [informe técnico](evaluations/results/mimo-099-lumbre/README.md) después de registrar tu elección.

La [revisión móvil](evaluations/results/mimo-098-inventory/mobile/index.html) muestra cómo comparar dos piezas a 320 px sin perder la agrupación cuando aumenta el texto. El [ensayo de OpenCode](evaluations/results/mimo-098-inventory/README.md) distingue presencia en el catálogo, activación espontánea y uso de una regla del proyecto.

En el [comparador de MiMo](evaluations/results/mimo-098-inventory/comparacion.html) sólo la petición asistida produjo una activación registrada. Para preparar un encargo directo en español desde PowerShell, usa `'Diseña una página web' | node scripts/web-prompt.mjs`. El adaptador del repositorio imprime el mensaje que se puede enviar a OpenCode. No instala reglas ni ejecuta un modelo.

La 0.9.8 aclara cuándo generar alternativas en HTML y cómo distinguir sus agrupaciones en móvil. El [ensayo de activación espontánea](evaluations/results/mimo-098-telar/README.md) usa el encargo anterior sin nombrar la skill. El evaluador ahora permite [comprobar las columnas](scripts/README.md#comprobar-las-columnas-de-una-galería) de una galería aunque la página quepa en pantalla.

```powershell
node scripts/design.mjs responsive evaluations/results/mimo-097-telar/solicitada/ajuste/index.html --items ".cards > .card" --widths 320,699,700,1280 --columns 1,1,3,3
```

Consulta el [estado del plan](docs/estado-del-plan.md) para ver las pruebas completadas, los criterios pendientes y las extensiones aplazadas.

La 0.9.7 incluye una [guía para comparar dos direcciones](.agents/skills/web-design-intelligence/references/art-direction.md#comprobar-dos-direcciones-para-un-encargo). En [Telar](evaluations/results/mimo-097-telar/comparacion.html) puedes comprobar qué cambia al ordenar las mismas piezas por nombre o agruparlas por fibra, incluso a 320 px. El [informe](evaluations/results/mimo-097-telar/README.md) separa las generaciones de MiMo del ejemplo manual.

La 0.9.6 amplía la [guía de diversidad visual](.agents/skills/web-design-intelligence/references/art-direction.md#diversidad-visual-con-el-mismo-contenido). En [Ronda](.agents/skills/web-design-intelligence/assets/ronda.html) puedes comparar tres formas de organizar la misma cartelera. El [ensayo con MiMo](evaluations/results/mimo-096-ronda/README.md) se conserva aparte.

La 0.9.5 permite comparar por tarea el paquete completo, el núcleo y el control en el evaluador independiente. El [informe de evaluación](evaluations/results/mimo-095-ronda/README.md) separa la repetición de mediciones históricas del ensayo nuevo. La nueva función de revisión de Pausa se usa desde el repositorio.

La 0.9.4 incluye [Pausa con tipografía adaptable](.agents/skills/web-design-intelligence/assets/pausa.html) y una [guía para componer con texto real](.agents/skills/web-design-intelligence/references/composition-responsive.md#componer-con-el-texto-real). La retícula cambia según el ancho disponible y el tamaño raíz. Cuando un verso continúa en otra línea, la sangría permite identificar dónde empieza el siguiente.

La 0.9.3 incorpora una [revisión de propuestas intercambiables](.agents/skills/web-design-intelligence/references/art-direction.md#detectar-una-idea-intercambiable). El evaluador distingue cambios en la distribución de bloques aunque coincidan el orden del contenido y el título.

La 0.9.2 amplía la [guía de dirección artística](.agents/skills/web-design-intelligence/references/art-direction.md) con decisiones de escala, alternativas basadas en el sujeto y criterios para imágenes pendientes. El [ensayo Umbral](evaluations/results/mimo-092-umbral/README.md) recoge tres propuestas de MiMo y sus límites.

La fuente distribuible está en [`.agents/skills/web-design-intelligence/`](.agents/skills/web-design-intelligence/SKILL.md). Incluye un núcleo, cinco referencias condicionales, una plantilla de registro y ejemplos opcionales de interacción e ilustración. No requiere dependencias de runtime, Python ni MCP propio.

## Uso

Abre este proyecto en tu cliente y verifica que la skill aparezca en su selector o inventario. Puedes solicitarla por nombre:

> Usa la skill web-design-intelligence de .agents/skills/web-design-intelligence/SKILL.md para crear una landing de mi servicio. Conserva el stack del proyecto y utiliza el contenido de brief.md.

Para ajustes:

> Usa web-design-intelligence para corregir el menú móvil. Conserva la identidad y limita los cambios al comportamiento del menú.

Para planear sin implementar:

> Usa web-design-intelligence para proponer la dirección y estructura de mi portafolio. Por ahora entrega sólo la propuesta.

En otros repositorios, copia la carpeta completa `web-design-intelligence` dentro de `.agents/skills/`, incluidas `references/` y `assets/`. Evita copias con el mismo nombre en varias rutas de descubrimiento. No se instaló globalmente ni se modificó configuración personal.

Codex CLI y OpenCode detectaron la versión 1.0.0 extraída del ZIP sólo en el proyecto que contenía la skill. La [matriz de compatibilidad](docs/compatibility.md) detalla las versiones y pruebas pendientes.

## Validación del paquete

Desde la raíz, con Node.js disponible:

```powershell
node scripts/check-package.mjs
node --test scripts/*.test.mjs
```

El comprobador valida el subconjunto de metadatos utilizado por este paquete, rutas relativas autocontenidas y la integridad del catálogo de evaluación. No es un parser YAML general, un validador completo de Agent Skills ni una prueba de calidad visual.

La versión 1.0.0 pasó la validación de referencia con `agentskills validate .agents/skills/web-design-intelligence`. El [historial](evaluations/VALIDATION.md) identifica versiones y métodos.

## Evaluador opcional para HTML local

Desde la raíz, con Node 22 o posterior, instala las dependencias del evaluador. Para usarlo fuera del repositorio, genera una copia con `node scripts/build-cli.mjs`. El destino predeterminado es `dist/wdi-evaluator-1.0.0`. Puedes pasar otra carpeta nueva como argumento. La copia incluye el catálogo y los ejemplos necesarios para report, las versiones fijadas, un inventario SHA-256 y la [guía de instalación](scripts/README.md).

Para empaquetar ambas distribuciones por separado en Windows, ejecuta estos comandos después de generar la copia predeterminada en una carpeta dist limpia.

```powershell
tar.exe -a -cf dist/wdi-evaluator-1.0.0.zip -C dist wdi-evaluator-1.0.0
tar.exe -a -cf dist/web-design-intelligence-1.0.0.zip -C .agents/skills web-design-intelligence
```

Para desarrollar y ejecutar las pruebas en el repositorio usa los siguientes comandos.

```powershell
npm ci --prefix scripts --ignore-scripts
node scripts/node_modules/playwright/cli.js install chromium
$env:WDI_TEST_BROWSER = '1'
node --test scripts/*.test.mjs
```

Si ya tienes Chrome o Chromium, puedes omitir la descarga del navegador y definir `WDI_BROWSER` con su ruta absoluta. Esto habilita también las pruebas de navegador. Con la instalación local disponible, prueba los comandos sobre el sitio de ejemplo.

```powershell
node scripts/design.mjs inspect evaluations/fixtures/existing-page/index.html
node scripts/design.mjs responsive evaluations/fixtures/existing-page/index.html --widths 320,390,768,1440
node scripts/design.mjs accessibility evaluations/fixtures/existing-page/index.html --widths 390
node scripts/design.mjs validate evaluations/fixtures/existing-page/index.html --cta Inicio --href index.html
```

Usa páginas locales de confianza. Cada ancho abre un contexto sin red y ejecuta el JavaScript de la página. Por defecto inspect usa 390 px. El resto prueba 320, 390, 480, 580, 768, 1104 y 1440 px. El informe JSON registra anclas internas, imágenes que terminaron de cargar sin dimensiones, desbordamiento y reglas WCAG seleccionadas de axe. Los diagnósticos corresponden a los estados medidos.

En validate, `--cta` y `--href` comprueban un enlace por nombre accesible exacto, destino, acceso en hasta 60 pulsaciones Tab y recepción de clic en modo de prueba. Para un correo confirmado añade `--email hola@trazo.example` y se buscará un enlace mailto visible. Revisa por separado el resultado de la navegación o el envío. El código de salida es 0 para controles aprobados, 1 si hay fallos y 2 si sólo quedan pendientes o hay un error de uso. Los resultados incompletos de axe requieren revisión manual.

## Consultar resultados con poco contexto

Añade `--compact` a cualquier evaluación para guardar el informe completo en un archivo JSON nuevo y recibir un resumen en la terminal. El directorio debe existir. Elige una ruta distinta en cada ejecución.

```sh
node scripts/design.mjs validate ruta/index.html --compact evidencia.json
node scripts/design.mjs detail evidencia.json /checks/0
```

Sustituye `/checks/0` por el valor de `ref` que te interese. El resumen incluye recuentos, fallos, pendientes y señales de composición o comparación cuando corresponda. Consulta el detalle para identificar elementos afectados, revisar sugerencias o recuperar evidencias de un intento de reparación. `detail` lee el archivo sin abrir el navegador. Los códigos de salida de la evaluación se mantienen. Sin `--compact` recibes el informe completo como antes.

## Medir composición, tipografía y color

```powershell
node scripts/design.mjs visual evaluations/fixtures/existing-page/index.html --widths 320,1440
```

El modo visual espera las fuentes disponibles y solicita movimiento reducido. Emite dos registros por ancho.

- **Composición** es informativo. Agrupa bordes izquierdos y distancias verticales entre hijos directos consecutivos de main o body que coinciden horizontalmente. Mide en píxeles CSS los tamaños de texto por etiqueta, la relación entre las medianas de h1 y p, las familias, pesos y colores computados de elementos de texto. Una escala plana o un posible recorte puede ser deliberado. Valora cada señal en el diseño renderizado.
- **Contraste** usa la regla color-contrast de axe e identifica pares de texto y fondo, razón, umbral, frecuencia y un selector de ejemplo. Los fallos dan salida 1. Sin fallos, un resultado incompleto o sin nodos aprobados da salida 2. El código 0 indica que pasó el contraste medido. El comando analiza el estado cargado, sin desplegar menús ni recorrer estados interactivos.

Para colores hexadecimales opacos el evaluador prueba mezclas sRGB con blanco o negro en pasos de 1 %. Selecciona el primer paso que supera o iguala el umbral usando luminancia linealizada. `suggestion` considera el texto de un par. `sharedColors` busca una propuesta para un valor presente en varios pares fallidos o para un texto que falla repetidamente sobre el mismo fondo. Conserva los umbrales de los pares aprobados que usan ese valor en el ancho examinado. `affectedNodes` cuenta elementos y `affectedPairs` cuenta combinaciones. Confirma en el CSS que compartan la misma variable antes de modificarla. Omite propuestas conjuntas cuando hay más de 200 grupos aprobados o fallidos. El informe muestra hasta 12 ejemplos por grupo. Los casos incompletos quedan fuera del cálculo.

Las propuestas son independientes. Confirma qué variable CSS controla cada uso, prueba un cambio a la vez y vuelve a medir. El comando visual sólo lee la página.

En el registro de composición, `typography.lines` estima las líneas de los primeros doce títulos o párrafos visibles con caja de bloque horizontal y sin columnas CSS propias. Cada `measurement` incluye el número de líneas con texto (`count`), la anchura de la más larga (`longestPx`) y la de la última (`lastPx`), en píxeles CSS. El valor es `null` cuando faltan fragmentos medibles o se superan 512 fragmentos en un bloque. No se almacena el texto. Las métricas describen la disposición antes de aplicar recortes. Revisa también `clipped` y la captura. Los superíndices, columnas heredadas del entorno o transformaciones pueden alterar el agrupamiento.

## Comparar diseños con el mismo navegador

```powershell
$casos = 'evaluations/results/iteration-3/professional-portfolio'
node scripts/design.mjs compare "$casos/with-skill-rep3/index.html" "$casos/without-skill-rep3/index.html" --scope cross-project
```

Indica de 2 a 16 archivos HTML locales distintos. Usa `--scope cross-project` para propuestas independientes y `--scope same-site` para rutas de un sitio. La herramienta usa 390 y 1440 px salvo que indiques otros anchos con `--widths`. Mide cada página una vez por ancho con movimiento reducido y compara todos los pares. Los índices left y right apuntan a reports desde cero.

Cada bloque se describe por los tipos de contenido presentes y el tamaño del mayor grupo de artículos o elementos de lista a partir de tres hermanos. Se consideran los hijos visibles de main o body, descendiendo por envoltorios únicos. El detector busca la subsecuencia común más larga y compara el primer h1. Para señalar una coincidencia sostenida exige en cada ancho al menos un 80 % de la secuencia más larga, igual alineación del título y una diferencia máxima de una décima en la posición y anchura normalizadas y redondeadas a décimas.

Las coincidencias se etiquetan como revisión de repetición o continuidad según el alcance declarado. El solapamiento de los doce colores de texto más frecuentes y la similitud de escala h1/p (tolerancia del 10 %) aportan contexto. Los umbrales son heurísticos. Contrasta la estructura con los renders, el brief y las [fichas de dirección artística](.agents/skills/web-design-intelligence/references/art-direction.md).

En cada ancho, `sameLayout` compara las posiciones relativas de bloques consecutivos si la secuencia completa de funciones coincide y hay evidencia suficiente. `false` indica que al menos un par pasa de estar lado a lado a estar apilado o viceversa. `true` indica la misma distribución entre pares, aunque puedan cambiar márgenes, proporciones y detalles internos. Las cajas solapadas, sin área o sin correspondencia dejan el campo en `null`. Esta señal complementa el resultado estructural y no puntúa la creatividad.

`sameGroupLayout` aplica esa comparación dentro de los bloques a grupos de 3 a 24 hermanos visibles del mismo tipo (`li`, `article` o `figure`). Alinea por posición de bloque, orden de grupo, tipo y cantidad. Si cambia la secuencia, faltan grupos, se superan 12 grupos o 24 elementos por grupo, o la geometría es ambigua, devuelve `null`. No identifica el contenido de las piezas. Una reordenación de nombres dentro de la misma cuadrícula puede pasar inadvertida.

La salida 0 indica comparación informativa, incluso cuando hay patrones comunes. La salida 2 indica una medición pendiente o un error. Las secuencias de menos de tres bloques, de un solo tipo, truncadas a partir del bloque 65 o sin título medible requieren revisión manual.

## Autocorrección de desbordamientos

Para evaluar una copia de un HTML local de confianza, usa un nombre nuevo en la misma carpeta. Así la copia conserva las rutas relativas a estilos, scripts e imágenes. El documento debe estar en UTF-8 y tener cierre explícito de head.

```powershell
node scripts/design.mjs repair sitio/index.html --output sitio/propuesta.html --widths 320,390,768,1440
```

Repair ejecuta validate con los mismos argumentos de anchos y acciones en cada intento. Añade `--cta`, `--href` y `--email` cuando el encargo incluya esos destinos. El comando conserva el original y rechaza salidas preexistentes. Si el original ya pasa, termina sin generar una copia.

Cuando el único fallo es reflow y el elemento tiene un ID único compatible, el motor prueba hasta dos reglas CSS locales. Puede limitar el ancho de una caja o permitir cortes de texto largo. El JSON devuelve la medición inicial, las propuestas, los resultados por ancho y los motivos de parada. Ante falta de progreso, una nueva incidencia, un pendiente o una causa desconocida, descarta la propuesta. Sólo una copia aprobada recibe la ruta de salida y un SHA-256.

Revisa la copia en los tamaños objetivo antes de integrar sus reglas en los estilos del proyecto. Las reglas pueden afectar anchos fuera de la muestra. El motor no determina por sí solo si un desplazamiento horizontal es deliberado ni si se conserva la intención visual.

## Evaluar su utilidad

Las [tres iteraciones de 0.1.0](evaluations/VALIDATION.md) incluyen 18 ejecuciones en la tercera, nueve por condición. El juez evaluó el código. Una [revisión posterior en navegador](evaluations/results/iteration-3/browser-recheck.json) recorre los artefactos conservados. Sigue el [protocolo](evaluations/PROTOCOL.md) para evaluar la versión actual con el [catálogo](evaluations/cases.json).

El modo `report` resume las dos condiciones de un caso preparado. La revisión de decisiones artísticas y del contenido sigue a cargo del evaluador.

Para comparar modelos en el repositorio de desarrollo, usa `node scripts/prepare-pilot.mjs perfil-r1 --core`. El [protocolo de la matriz](evaluations/PROTOCOL.md#matriz-de-modelos) explica cómo registrar las tres condiciones y resumir los resultados. La preparación no consume llamadas a modelos.

## Ejemplos interactivos

En [Ronda](.agents/skills/web-design-intelligence/assets/ronda.html), elige «Por hora» para localizar la primera función libre, «Por película» para recorrer títulos por orden alfabético y «Por sala» para ver la programación de cada espacio. Activa «Ver en gris» y comprueba qué diferencias de jerarquía y agrupación se mantienen. La versión sin JavaScript conserva los horarios y enlaces.

En [Pausa](evaluations/results/mimo-093-pausa/reference/index.html), alterna el marcado de cortes de verso. Es una referencia del repositorio para el [ensayo editorial con MiMo](evaluations/results/mimo-093-pausa/README.md). Los originales generados se conservan por separado.

En [Pliegue](.agents/skills/web-design-intelligence/assets/pliegue.html), alterna entre «Comparar» y «Ver detalle». Identifica las tres costuras por el recorrido del hilo y cuenta los travesaños de Escalera. La escala y la distribución cambian mientras las ilustraciones y sus textos permanecen iguales.

Abre [Archivo de semillas](.agents/skills/web-design-intelligence/assets/seed-archive.html) en el navegador, incluso sin conexión. Alterna entre «Por forma» y «Por número» para seguir seis ilustraciones SVG generadas con semillas reproducibles. Los botones aceptan Tab, Enter y espacio. Sin JavaScript queda la explicación textual. La lámina es opcional y sirve para estudiar cómo representar una clasificación sin perder la identidad de cada elemento.

En [Taller Tinta](.agents/skills/web-design-intelligence/assets/ink-order.html), alterna entre «Por número» y «Por tinta». Pulsa Escape durante el cambio o activa la reducción de movimiento del sistema. Las fichas deben quedar en el orden elegido, también en el DOM. La [prueba con MiMo](evaluations/results/mimo-091b-tintas/README.md) documenta las diferencias con la generación original.

## Desarrollo

Para revisar Taller Tinta sin revelar cuál de las dos propuestas utilizó la skill, ejecuta `node scripts/prepare-review.mjs revision-tinta`. Las dos hojas interactivas funcionan sin conexión. El [protocolo](evaluations/PROTOCOL.md#revisión-local-de-taller-tinta) explica cómo separar la clave y recoger las respuestas.

La [revisión de los cuatro libros](docs/revision-cuatro-libros.md) explica las decisiones de interacción, jerarquía, ilustración y movimiento. Las [pruebas de regresión](scripts/book-regressions.test.mjs) usan Chrome y los archivos históricos de MiMo sin modificarlos. El [ejemplo de copia](.agents/skills/web-design-intelligence/assets/copy-feedback.mjs) es opcional. Llama a `bindCopyFeedback(button, status, texto)` una vez al montar el control y ejecuta la función devuelta al desmontarlo.

La [investigación](INVESTIGACION_WEB_DESIGN_INTELLIGENCE.md) registra las fuentes y el razonamiento de alcance. La implementación incluye únicamente los módulos que sirven al MVP. La próxima iteración debe partir de fallos observados en los casos, no de ampliar instrucciones por anticipación.

Licencia MIT (véase `LICENSE` en la raíz y dentro de la carpeta de la skill, para que las copias distribuidas sean autocontenidas).
