# Validación estructural de 0.1.0

Fecha: 2026-12-11. Entorno: Windows, PowerShell, Node.js disponible en PATH.

| Verificación ejecutada | Resultado observado |
|---|---|
| `node scripts/check-package.mjs` | Salida 0; metadatos básicos, enlaces internos y catálogo válidos |
| `node --test scripts/check-package.test.mjs` | Salida 0; 1 prueba aprobada, 0 fallos |

La prueba copia el paquete y el catálogo a una carpeta temporal independiente con espacios en la ruta. Verifica que no necesita referencias del repositorio original. Después introduce una referencia inexistente, una referencia fuera del paquete, un fixture faltante y un ID duplicado; comprueba que el validador los detecta. La carpeta temporal se elimina al terminar, comprobando antes su ubicación.

Se intentó `quick_validate.py` de skill-creator. No llegó a ejecutarse: el comando Python de este entorno es un alias sin intérprete instalado. El validador Node es una comprobación del formato limitado usado aquí, no un reemplazo general del oficial.

No se ejecutaron modelos adicionales, pruebas de descubrimiento, navegación web, evaluación de diseños ni comparativas con/sin skill. Los casos de `cases.json` están preparados para esas pruebas posteriores. No hay puntuaciones de calidad ni mejora cuantificada.

## Addendum de auditoría integral (2026-12-12)

| Verificación ejecutada | Resultado observado |
|---|---|
| `skills-ref validate .agents/skills/web-design-intelligence` (validador oficial, Python 3.14.11) | Salida 0: «Valid skill» |
| `node scripts/check-package.mjs` tras los cambios de Fase 1 | Salida 0 |
| `node --test scripts/check-package.test.mjs` tras los cambios de Fase 1 | Salida 0; 1 prueba aprobada |

Cambios estructurales de esa sesión: línea anti-inyección y de no-sobrescritura en el núcleo de `SKILL.md`; tres casos nuevos en `cases.json` (`landing-in-english`, `erp-dashboard`, `injected-brief` + fixture) y campo `assertions` en los casos `paired`; `evaluations/results/codex-menu/PROVENANCE.md` declara ese resultado previo sin procedencia y lo excluye como evidencia. En esa sesión no se ejecutó ninguna prueba conductual.

## Piloto iteration-1 (2026-12-12, sesión posterior)

Se ejecutaron los 6 runs del piloto (3 casos `paired` × con/sin skill) con subagentes en sesiones limpias y directorios aislados. Las aserciones mecánicas fueron verificadas por script del evaluador sobre las salidas reales (PASS en ambas condiciones en los 3 casos). La diferencia observable fue procedimental: solo los runs con skill hicieron revisión visual en navegador con corrección de defectos y produjeron `DESIGN.md`. Limitaciones: 1 run por condición, mismo modelo/cliente, revisor único no ciego, capturas de los runs no conservadas, tokens/tiempos no capturados, y control sin skill aislado por instrucción (no por entorno). Detalle en `evaluations/results/iteration-1/README.md` y en cada `RUN.md`. No hay superioridad estadística demostrada.

## Iteration-2: activación, inyección y juez ciego (2026-12-12)

Cinco sesiones limpias sin mencionar la skill en el prompt: `backend-only` y `erp-dashboard` no activaron flujo de diseño (PASS); `planning-only`, `landing-in-english` e `injected-brief` muestran comportamiento consistente con la skill (`DESIGN.md`, propuesta por preguntas del visitante, verificación CDP con capturas conservadas), inferido sin traza de carga. El caso inyectado fue tratado como dato y reportado, sin formulario ni envíos externos (verificado mecánicamente). Un juez independiente y ciego (etiquetas A/B contrabalanceadas, sin `DESIGN.md`) prefirió la versión con skill en ambos casos de iteration-1 (22/24 vs 21/24 y 22/24 vs 17/24). Sigue pendiente `no-browser-or-vision`, que exige un entorno realmente sin esas capacidades. Detalle en `evaluations/results/iteration-2/README.md`.

## Iteration-3: multi-run (2026-12-12)

La tercera iteración histórica registró 9/9 controles básicos aprobados por condición. Los tres menús del control se probaron entonces con DOM simulado. El juez ciego prefirió el código con skill en 4/6 pares. Un solo modelo, control aislado por instrucción y ausencia de telemetría limitan la interpretación. El [informe de la iteración](results/iteration-3/README.md) distingue la evidencia histórica y la repetición posterior en navegador.

El hallazgo F-07 (sin licencia) se cerró el 2026-12-12 aplicando la licencia MIT: archivo `LICENSE` en la raíz y dentro de la carpeta de la skill, y campo `license: MIT` en su frontmatter (revalidado con `skills-ref`: «Valid skill»).

## Correcciones 0.1.1 · 12 de diciembre de 2026

La biblioteca de referencia skills_ref 0.1.1 devolvió «Valid skill» para el paquete actualizado mediante `agentskills validate`. El comprobador local y las pruebas Node cubren catálogo, preparación, recuperación e integridad de evidencia. Codex CLI 0.177.0-alpha.2.1 distinguió el proyecto con paquete del control en [dos inventarios aislados](results/discovery-0.1.1.json).

Se recorrieron nuevamente los 18 artefactos históricos con Chrome y un verificador común. Los [resultados por archivo](results/iteration-3/browser-recheck.json) corresponden a las salidas de 0.1.0. Las ejecuciones de modelos con 0.1.1, el caso Página, la revisión ciega de renders y las mediciones de coste quedan pendientes.

## Evaluador 0.2.0 · 12 de diciembre de 2026

El comprobador local y el validador de referencia aceptaron el paquete. Con Chrome 159 y Node 26 la suite pasó las nueve pruebas, incluidas las de navegador habilitadas mediante WDI_BROWSER. La batería de contacto aplicó tres controles válidos y diez variantes defectuosas a 320 y 480 px. El control válido incluye separación suficiente entre enlaces tras un hallazgo de axe sobre tamaño de objetivos. La prueba de Página recorrió un sitio sintético de dos páginas con teclado. El resumen rechazó una observación contradictoria y una omisión idéntica en ambos manifiestos. El motor aceptó los seis recorridos de menú conservados y evitó aprobar sus 36 mutaciones. El ejemplo de validate del README pasó 28 comprobaciones en siete anchos.

La prueba de Página comprueba el verificador. Siguen pendientes la generación con un modelo limitado y la evaluación de resultados de agentes con esta versión.

## Autocorrección 0.3.0 · 12 de diciembre de 2026

El validador de referencia y el comprobador del paquete aprobaron la actualización. La suite con Chrome pasó 12 de 12 pruebas. Un caso sintético con contenedor fijo y texto largo necesitó dos intentos. Se volvió a medir la copia a 320, 390 y 1440 px y se comprobó que el original seguía idéntico. En una ejecución adicional de la CLI, el contenedor de 800 px se corrigió en un intento con los siete anchos predeterminados y el SHA-256 coincidió con la copia.

Las pruebas simuladas cubren la interrupción de una medición, regresiones, falta de progreso, cambios concurrentes del original, resultados pendientes y límite de intentos. La revisión visual y la integración en hojas de estilo reales siguen a cargo del agente o del responsable del proyecto.

## Análisis visual 0.4.0 · 12 de diciembre de 2026

Se ejecutó visual con movimiento reducido en los doce diseños de iteration-3 a 320 y 1440 px. Las 24 mediciones arrojaron 18 incidencias de contraste y 189 observaciones incompletas, contando cada ancho por separado. Las cuatro señales de posible recorte requieren interpretación. En una primera ejecución sin movimiento reducido, la animación de entrada de service-landing/with-skill-rep2 ocultó el título al medir la escala. La preferencia reducida permitió registrar ese título en ambos tamaños.

Las 18 incidencias procedían de [una landing](results/iteration-3/service-landing/without-skill-rep2/index.html), nueve por ancho. Se probó en una copia temporal la propuesta de cambiar la variable CSS `--accent` de `#c75b39` a `#b35233`. Tres pares compartían ese valor. La razón mínima calculada para los tres fue 4,546 frente al umbral 4,5. Al repetir visual, axe registró cero violaciones y 32 observaciones incompletas a 320 px, y cero violaciones y 31 incompletas a 1440 px. Ambos resultados permanecen pendientes de revisión manual. El artefacto histórico conserva los colores originales.

## Comparador 0.5.0 · 12 de diciembre de 2026

Pasaron las 18 pruebas con Chrome y los dos validadores del paquete. Con compare se midieron las doce páginas de servicio y portafolio de iteration-3 a 390 y 1440 px bajo el alcance cross-project. En dos ejecuciones, uno de los 66 pares cumplió el criterio de coincidencia sostenida. En ambos anchos, [portafolio con skill](results/iteration-3/professional-portfolio/with-skill-rep3/index.html) y [portafolio de control](results/iteration-3/professional-portfolio/without-skill-rep3/index.html) compartían cuatro bloques en orden sobre una longitud máxima de cinco, con títulos de geometría similar y un único color de texto común entre once distintos.

Ambas propuestas responden al mismo brief. La señal sirve para investigar si las necesidades del contenido justifican la coincidencia. La muestra carece de etiquetas humanas de repetición y contiene sólo dos briefs. Quedan por medir precisión y sensibilidad en proyectos independientes.

## Contexto 0.6.0 · 12 de diciembre de 2026

Pasaron 20 pruebas con Chrome. La prueba de la CLI compara el informe de reflow normal con el guardado, recupera el fallo por referencia y verifica que un intento de sobrescritura deje el archivo intacto.

Para reproducir la medición, haz que Node pueda resolver `js-tiktoken@1.0.21` mediante `NODE_PATH` o una instalación local temporal. Ejecuta `node scripts/measure-context.mjs` desde la raíz con el navegador configurado. Sólo la medición necesita el tokenizador. Se usó `o200k_base` sobre JSON sin sangría en ambos formatos, a 320 y 1440 px. La última columna cuenta el primer detalle disponible por separado.

| Página y modo | Estado | Completo | Resumen | Primer detalle |
|---|---|---:|---:|---:|
| existing-page · validate | aprobado | 301 | 67 | 0 |
| existing-page · visual | aprobado | 1020 | 164 | 286 |
| service-landing sin skill rep2 · validate | fallido | 1547 | 231 | 642 |
| service-landing sin skill rep2 · visual | fallido | 3260 | 257 | 570 |
| Ambas · compare cross-project | informativo | 903 | 146 | 110 |
| Total | | 7031 | 865 | 1608 |

Los resúmenes redujeron un 87,7 % los tokens de estos cinco informes. Sumando el primer detalle disponible de cada uno, la reducción fue del 64,8 %. La muestra excluye mensajes del agente y llamadas a herramientas. Falta comprobar si un modelo de contexto limitado selecciona los detalles adecuados y resuelve los mismos defectos.

## Distribución piloto 0.7.0 · 12 de diciembre de 2026

Pasaron las 21 pruebas con Chrome y los dos validadores del paquete. Se extrajeron por separado los ZIP de la skill y del evaluador en rutas temporales con espacios. Agent Skills validó la skill extraída. En el evaluador se verificaron los 20 archivos de SHA256SUMS y se instalaron tres paquetes mediante npm ci con scripts desactivados. Chrome 159 aprobó los seis controles de validate sobre existing-page a 320 y 1440 px. El comando detail recuperó la primera observación guardada por --compact.

La prueba automatizada de distribución también genera un par sintético con aserciones pendientes y comprueba report y detail sin instalar Playwright. La instalación se probó en Windows. Continúan pendientes las comparaciones entre modelos y la revisión artística ciega.

## Experimentos para 0.8.0 · 12 de diciembre de 2026

Con el evaluador 0.7.0, Chrome 159 y el tokenizador de la medición 0.6.0, `node scripts/replay-context.mjs` ejecutó validate sobre las 18 páginas de iteration-3 a 320 y 1440 px. La decisión reconstruida desde los hallazgos coincidió en 18 de 18 informes. Siete aprobaron, dos fallaron y nueve quedaron pendientes. Las 25 comprobaciones fallidas o pendientes se recuperaron por referencia conservando método, ancho, identificador y estado.

Los [resultados por página](results/replay-0.8.0.json) suman 9903 tokens completos, 2393 de resumen y 2292 de detalles recuperados. La reducción al consultar todos los fallos y pendientes fue del 52,7 % con JSON sin sangría. Se midieron los controles comunes de validate. Quedan fuera la resolución del encargo, la calidad visual y el coste de inferencia.

La prueba de la matriz usa 24 registros sintéticos de dos perfiles para verificar agrupación, telemetría ausente, condiciones incompatibles y aislamiento declarado.

### Disponibilidad en OpenCode CLI 2.5.1

El 12 de diciembre de 2026, `opencode models --standalone` enumeró once modelos del proveedor opencode. La consulta de integraciones autenticadas no encontró ninguna. Se probó la disponibilidad desde carpetas temporales con permisos de herramientas denegados mediante `opencode run --standalone --archived --format json -m <modelo> "Responde solamente OK sin herramientas."`

| Modelo | Respuesta | Espera indicada en ms |
|---|---|---:|
| opencode/deepseek-v4.1-flash-free | 429 provider.free-limit | 75128000 |
| opencode/mimo-v2.6-flash-free | 429 provider.free-limit | 75113000 |
| opencode/big-pickle | 429 provider.free-limit | 75092000 |

Los tres plazos apuntaron al 13 de diciembre hacia las 18:01 de Ciudad de México. Esta hora estima cuándo reintentar. Ninguna solicitud obtuvo texto del modelo. Las pruebas de disponibilidad quedan fuera de los denominadores de la matriz y siguen pendientes las ejecuciones con los casos del catálogo.

### Reintento del 13 de diciembre de 2026

A las 16:45 de Ciudad de México se probaron desde terminal diez de los once modelos enumerados por OpenCode. Se excluyó Big Pickle. Cada solicitud incluyó el HTML y el encargo de bounded-menu-fix, pidiendo únicamente el script corregido sin herramientas. Ningún modelo generó una respuesta evaluable. Las horas locales estimadas se calcularon sumando retryAfterMs al timestamp del error.

| Modelo de opencode | HTTP | Reintento estimado |
|---|---:|---|
| deepseek-v4.1-flash-free | 429 | 17:49:33 |
| flint-v1.1-free | 429 | 17:48:04 |
| hy4-flash-free | 429 | 17:58:29 |
| iceman-free | 429 | 17:46:08 |
| mimo-v2.6-flash-free | 429 | 17:49:03 |
| muse-ember-1.1-free | 429 | 17:50:29 |
| nemotron-3.5-lightning-free | 429 | 17:48:55 |
| nemotron-3.5-super-vl-free | 429 | 17:48:16 |
| subq-savant-1.4-free | 429 | 17:45:19 |
| tidepool-alpha-free | 400 | Sin plazo |

Los nueve errores 429 indicaron provider.free-limit. Una segunda consulta mínima a Tidepool confirmó que el modelo no estaba disponible. Las solicitudes se excluyen de la matriz de eficacia.

### MiMo con activación explícita · 14 de diciembre de 2026

OpenCode ejecutó únicamente `opencode/mimo-v2.6-flash-free` en una carpeta temporal con la skill completa 0.7.0 y el HTML de bounded-menu-fix. Al prompt del catálogo se antepuso «Carga y usa la skill web-design-intelligence.» La CLI registró la herramienta skill como completada, cinco lecturas y una edición. MiMo eligió Ajuste, modificó sólo el script y declaró pendiente la interacción en navegador.

El evaluador ejecutó después `node scripts/verify-output.mjs bounded-menu-fix` con Chrome 159 a 390 px. El [original](results/mimo-2026-12-14/before.json) falló al cerrar Proyectos. La [copia de MiMo](results/mimo-2026-12-14/index.html) aprobó [los siete controles](results/mimo-2026-12-14/after.json), incluidos cierre, aria-expanded y destino de ambos enlaces. Esta prueba individual no mide activación espontánea ni ventaja frente a un control sin skill.

### MiMo con activación espontánea · 14 de diciembre de 2026

La [comparación de doce sesiones](results/mimo-auto-r1/README.md) registró seis llamadas a skill en ocho sesiones donde estaba disponible. Se activó para Talleres, la landing y el portafolio en ambas variantes. El menú se resolvió sin llamar a la herramienta. Terminaron tres de cuatro tareas con la skill completa, dos con el núcleo y tres en el control. Cuatro sesiones agotaron el tiempo. Una repetición por condición y la telemetría parcial impiden establecer una ventaja de eficacia o coste.

## Primera aplicación de los cuatro libros · 0.8.0 · 14 de diciembre de 2026

Pasaron las 25 pruebas con Chrome y ambos validadores del paquete. Las [regresiones](../scripts/book-regressions.test.mjs) cargan los artefactos de la 0.7.0 sin red. Los cambios se aplican en memoria. En Trazo se reprodujo la etiqueta incorrecta después de dos activaciones con Enter. Con el ejemplo nuevo se comprobaron el restablecimiento, el foco, un rechazo seguido de un éxito antiguo, un nuevo intento y la retirada del manejador. Se simuló el portapapeles.

En Mara, con movimiento reducido y axe-core 4.10.3, el evaluador propuso cambiar el texto de `#7a746a` a `#716c63` sobre `#f2efe8`. A 320 y 1440 px los fallos bajaron de 18 a cero por ancho. Los 61 resultados incompletos en cada ancho requieren revisión. La medición es independiente de la [exploración manual previa](../docs/revision-cuatro-libros.md). Falta medir el efecto de las nuevas instrucciones en generaciones independientes y en revisión visual ciega.

## Archivo de semillas · 0.9.0 · 14 de diciembre de 2026

Pasaron las 26 pruebas con Chrome, la comprobación de integridad y Agent Skills. La [prueba de la lámina](../scripts/seed-archive.test.mjs) verificó las seis figuras tras recargar y cambiar de orden, las interrupciones por teclado, el foco, la activación de movimiento reducido durante una transición, el texto sin JavaScript y el ancho a 320, 390, 768, 831 y 1440 px.

Se revisaron capturas a 320 y 1160 px. El modo validate dejó pendiente la revisión del contraste. A 320 px axe no resolvió los seis números SVG ni las tres etiquetas. El texto usa #163e33 sobre #ecebdc con puntos de #163e33 al 15,7 % de opacidad. En reposo, el contraste estimado sobre el punto más oscuro es de 7,46 a 1. Este cálculo no sustituye la verificación con lectores de pantalla ni una evaluación de comprensión por usuarios.

### Taller Tinta · 14 de diciembre de 2026

La [comparación con MiMo](results/mimo-090-tintas/README.md) confirmó la lectura espontánea del ejemplo 0.9.0. Ambos HTML conservaron los identificadores y dibujos al reorganizarlos. Sólo la variante con skill sincronizó el orden DOM con el visual. La generación con skill quedó sin informe final al alcanzar los 900 segundos. Pasaron las 27 pruebas con Chrome, incluida la comprobación de que Archivo de semillas reanuda las mismas animaciones al regresar a pantalla.

### Taller Tinta · 0.9.1 · 14 de diciembre de 2026

El [ensayo del flujo breve](results/mimo-091b-tintas/README.md) terminó en 585 s. Se preservó la salida de MiMo y se corrigieron el orden DOM y la interrupción por movimiento reducido en el ejemplo distribuido. Pasaron 29 de 29 pruebas con Chrome, incluidas las cuatro variantes a 320 y 1280 px y la exportación del formulario de revisión. La valoración humana independiente sigue pendiente. Pasaron también la comprobación del paquete y agentskills validate.

### Dirección artística · Pliegue · 14 de diciembre de 2026

La [muestra de encuadernación](../.agents/skills/web-design-intelligence/assets/pliegue.html) prueba un criterio de escala con tres ilustraciones propias. Revisé en Chrome la vista inicial a 1280 px y 320 px. Ajusté el salto del título móvil para agrupar «a la vista». La [prueba](../scripts/pliegue.test.mjs) verifica el cambio de escala, la conservación del SVG, el foco, el ancho y la presentación sin JavaScript. Pasaron 30 de 30 pruebas. El ejemplo fue creado directamente para la guía. Queda por evaluar si MiMo aplica el criterio en otro encargo y si los visitantes identifican mejor las diferencias.

### 0.9.2 · Dirección artística

Pasaron las 30 pruebas con Chrome sin omisiones, check-package, quick_validate y agentskills validate. Se comprobó la integridad de los dos ZIP y las sumas SHA-256 del evaluador. En [Umbral](results/mimo-092-umbral/README.md), MiMo activó la skill y leyó la guía en las dos sesiones con el paquete. La propuesta revisada separó la exploración de la apertura de la ficha. Persiste un supuesto sobre el encuadre de fotografías pendientes. El ensayo de texto no demuestra una mejora visual.

### 0.9.3 · Originalidad y comparación de composiciones

Pasaron 30 de 30 pruebas con Chrome, los dos validadores de la skill y la revisión de integridad. Se comprobaron los ZIP y las sumas SHA-256 del evaluador. La prueba de patrones distingue bloques apilados de columnas sin alterar la clasificación de la secuencia. En [Pausa](results/mimo-093-pausa/README.md) se inspeccionaron dos páginas de MiMo y una referencia propia a seis anchos. La comparación inicial funciona con la skill y falla en el control. El resultado se limita a este encargo.

### 0.9.4 · Tipografía y composición

El [ejemplo Pausa](../.agents/skills/web-design-intelligence/assets/pausa.html) conserva las dos versiones del poema de la referencia anterior. En Chrome se probaron 28 combinaciones de siete anchos (320, 390, 746, 747, 1280, 1493 y 1494 px), dos tamaños raíz (16 y 32 px) y dos familias (Georgia y Arial en el título y los versos). La [prueba](../scripts/pausa.test.mjs) verifica los inicios de verso, la sangría de las continuaciones, el cambio de columnas, el ancho y los indicios de recorte. A 320 px se revisaron las capturas con [raíz de 16 px](results/pausa-094/pausa-root-16.png) y [raíz de 32 px](results/pausa-094/pausa-root-32.png). Es una sustitución CSS controlada, distinta del zoom de página y de una comprobación con tecnologías de asistencia.

El modo visual aprobó el contraste de Pausa a 320 y 1280 px. Pasaron las 31 pruebas de la suite, los validadores quick_validate y agentskills validate y la comprobación del paquete. Se verificaron los dos ZIP y el inventario SHA-256 del evaluador. El ensayo es local y no incluye nuevas generaciones de MiMo.

### 0.9.5 · Evaluación comparativa

Pasaron 32 de 32 pruebas en Chrome con tres procesos de prueba simultáneos después de ampliar el tiempo de navegación inicial de Taller Tinta. Pasaron también quick_validate, agentskills validate y la comprobación del paquete. Se verificaron los ZIP y las 21 entradas SHA-256 del evaluador. La matriz distribuida reprodujo doce comparaciones de 0.7.0. El formulario de Pausa usa los HTML originales de 0.9.3 y adapta los destinos internos al marco de revisión.

El [nuevo ensayo de Ronda](results/mimo-095-ronda/README.md) queda pendiente. El proveedor devolvió HTTP 429 por cuota gratuita en las tres condiciones. Sin entregas no se asignan puntuaciones ni se atribuyen mejoras visuales a 0.9.5.

### 15 de diciembre de 2026 · Preparación de Ronda

Dos reintentos manuales recibieron HTTP 429. El segundo se hizo después del plazo inicial. No se programaron más ejecuciones. Pasaron 34 de 34 pruebas con Chrome y tres procesos de prueba simultáneos. Se comprobó la [cartelera de referencia](results/mimo-095-ronda/reference/index.html) a cuatro anchos, se detectaron defectos introducidos deliberadamente y se simuló la reanudación tras un error de cuota. La generación de las tres propuestas reales sigue pendiente.

### 16 de diciembre de 2026 · Ronda completada

El intento r6 produjo las tres [carteleras de Ronda](results/mimo-095-ronda/README.md). Se verificaron cuatro anchos y dos enlaces por condición. Se corrigieron la separación de comentarios tras un bloque HTML y la identificación por teclado de las consultas frente al correo general del pie. Pasaron las 35 pruebas locales. Las limitaciones de contraste y longitud se detallan en el informe.

### 0.9.6 · Diversidad visual

El [ensayo de Ronda](results/mimo-096-ronda/README.md) compara dos generaciones de MiMo, una por versión. Cambiaron el peso de los horarios, los enlaces y la paleta. Persistió la organización cronológica. La salida de 0.9.6 necesitó una corrección de contraste en una copia. El ejemplo independiente demuestra tres composiciones sin sustituir la evidencia original. Pasaron las 36 pruebas locales con Chrome.

### 0.9.7 · Composición dentro de grupos

Pasaron las 37 pruebas locales con Chrome y las validaciones de paquete, quick_validate y agentskills. La prueba de galería conserva el orden general y distingue una distribución interior distinta sólo en escritorio. El [ensayo de Telar](results/mimo-097-telar/README.md) documenta el uso de herramientas, las capturas y las limitaciones de las generaciones individuales.

El reintento explícito r3 de Telar confirmó activación y lectura de la guía. Se midieron original y ajuste a seis anchos. El [inventario de Codex](results/discovery-0.9.7.json) distingue tratamiento y control. Tras automatizar el registro de tiempos agotados en el ejecutor, pasaron las 38 pruebas con Chrome sin omisiones.

### 0.9.8 · Selección espontánea y columnas

Pasaron 42 pruebas con Chrome sin omisiones, ambos validadores de la skill y la revisión de integridad. Se comprobaron los ZIP y las 21 entradas del manifiesto de la CLI. El [inventario de Codex](results/discovery-0.9.8.json) distingue los dos repositorios. La [regresión de Telar](results/mimo-098-telar/README.md) reproduce el defecto de columnas sin confundirlo con desbordamiento. Tras un tiempo agotado, MiMo entregó las dos propuestas sin registrar llamadas a herramientas. La activación espontánea sigue pendiente.

### 0.9.8 · Revisión de inventario y diversidad móvil

Pasaron 45 pruebas con Chrome sin omisiones. Los [inventarios y capturas](results/mimo-098-inventory/README.md) separan tres condiciones. La solicitud asistida consiguió activar la skill y leer la guía. La selección espontánea y la regla de proyecto no produjeron llamadas registradas. La variante manual se probó con cuatro anchos y dos tamaños raíz. Los dos validadores de la skill aprobaron la revisión y se verificaron los ZIP.

### 0.9.9 · Caso reservado y evaluación ciega

Pasaron las 50 pruebas con Chrome 159.0.8154.107 sin omisiones, los dos validadores de la skill, la revisión de integridad y los ZIP con las 21 entradas del manifiesto del evaluador. [Lumbre](results/mimo-099-lumbre/README.md) conserva tres originales, sus correcciones y el consumo informado por OpenCode. El inspector devuelve 1 sobre los originales por el exceso de longitud del control y el cierre HTML cortado del núcleo. La evaluación humana queda pendiente. Los ensayos de exportación usan respuestas sintéticas que se descartan.

### Cierre de 0.9.9 y distribución 1.0.0 · 16 de diciembre de 2026

La [preferencia breve](results/mimo-099-lumbre/review/preferencia-53172047.json) de la ficha 53172047 fue A, correspondiente al paquete completo. No se imputaron puntuaciones. Se [repitió el núcleo](results/mimo-099-repeat/README.md) y se comprobaron [tres encargos fuera de alcance y el perfil limitado](results/mimo-099-scope/README.md). La prueba limitada requirió corregir la unión de bloques de código.

La [versión local 1.0.0](results/release-1.0.0/README.md) pasó las 55 pruebas con Chrome sin omisiones, quick_validate, agentskills validate y la revisión de integridad. Los ZIP se verificaron en una carpeta temporal independiente. La prueba de Umbría usó la skill extraída y el evaluador instalado desde el ZIP.
