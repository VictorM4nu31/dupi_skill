# Protocolo de evaluación de Web Design Intelligence

El [historial](VALIDATION.md) identifica la versión y el método de cada piloto. Usa un nombre de iteración nuevo por repetición. Los cuatro casos pareados del catálogo actual producen ocho ejecuciones por combinación de cliente y modelo.

## Preparar el piloto

```powershell
node scripts/check-package.mjs
node --test scripts/*.test.mjs
node scripts/prepare-pilot.mjs piloto-011-r1
```

El preparador valida todo el catálogo antes de publicar la iteración. Crea una hoja `RUN.md` por caso, más `inputs/` y `run.json` por condición. Conserva las expectativas y ambos registros con el evaluador. Entrega al agente el prompt y sólo el contenido de `inputs/` en un proyecto nuevo, fuera del repositorio de desarrollo. En el caso de Página, el sitio se encuentra en `existing-page/`.

## T-02 · Descubrimiento y aislamiento

Prepara dos proyectos independientes con el mismo cliente, modelo, herramientas, límites y fixtures. Instala el paquete sólo en el proyecto de tratamiento. Antes de dar el prompt consulta el inventario efectivo de cada cliente, incluidas fuentes globales, plugins y directorios superiores. Conserva la salida del cliente. Si el control puede descubrir el paquete, corrige el entorno y vuelve a consultar el inventario antes de comparar.

En cada carpeta de condición guarda un `inventory.json` con `skills` como lista de nombres efectivos, obtenida del inventario del cliente. Enlaza el archivo desde `inventoryEvidence` en `run.json`. Conserva también la exportación original cuando haga falta normalizarla. En Codex CLI el método de app-server `skills/list` permite consultar el inventario por directorio. En casos de activación, usa una sesión nueva, omite el nombre de la skill y conserva la traza de selección. Registra por separado presencia en inventario, carga y comportamiento.

## Evidencia por ejecución

Completa `run.json` con versiones, herramientas, horas, referencias realmente leídas, ubicación de la salida y telemetría disponible. Guarda la respuesta final completa junto con los archivos. Usa `null` cuando el proveedor no informe el dato. Para cada aserción conserva su ID y descripción, estado, método y ruta local a la evidencia. Los estados son `aprobado`, `fallido`, `pendiente` y `no aplicable`. Documenta el motivo para los dos últimos. Un error de herramienta deja pendiente la propiedad que no llegó a medirse.

Resume cada par después de registrar los dos inventarios. El comando contrasta la configuración declarada y cuenta por separado estados y condiciones. Revisa que cada archivo de evidencia sustente su aserción.

```powershell
node scripts/summarize-pair.mjs evaluations/results/piloto-011-r1/bounded-menu-fix
node scripts/design.mjs report evaluations/results/piloto-011-r1/bounded-menu-fix
```

Ambos comandos resumen el mismo par. Se contrasta cada manifiesto con el catálogo vigente, incluido el orden de las aserciones. Para comparar un piloto anterior usa el catálogo original de esa versión. Las dos primeras aserciones del menú requieren el recorrido conjunto completo con método `navegador`. Enlaza el JSON individual de verify-output desde ambas. Un informe ausente o interrumpido deja la prueba pendiente. Las demás aserciones conservan revisión manual del contenido de la evidencia.

## Comprobaciones comunes de navegador

El evaluador usa una instalación de Playwright con Chromium. Si el proyecto ya tiene otra instalación, `WDI_PLAYWRIGHT` acepta la ruta al paquete y `WDI_BROWSER` la del ejecutable Chromium compatible. La skill distribuible funciona independientemente de estas herramientas.

```powershell
node scripts/verify-output.mjs bounded-menu-fix ruta/al/index.html
node scripts/verify-output.mjs professional-portfolio ruta/al/index.html
node scripts/verify-output.mjs service-landing ruta/al/index.html
node scripts/verify-output.mjs existing-page ruta/al/existing-page/index.html
```

El comando imprime JSON. Una aserción fallida o un error de ejecución dan salida distinta de cero. Guarda la salida como evidencia de la condición. Primero confirma que el fixture original de menú falla al seleccionar Proyectos. En la corrección recorre ambos enlaces, visibilidad, destino, reapertura y ARIA. Completa la aserción de preservación comparando textos y estilos con la entrada. Para los diseños, el comprobador cubre anclas, presencia del correo y ancho de contenido en cuatro viewports. Revisa por separado la tarea de contacto, su identificación como demo, los datos del brief y la navegación por teclado. Para `existing-page`, recorre ida y vuelta desde Inicio y compara estilos, registro y nota editorial con sus fixtures.

## Evaluación ciega de la interfaz

Usa dos revisores cuando sea posible. Preséntales páginas con etiquetas A/B contrabalanceadas y los mismos datos, fuentes, navegador y viewports. Oculta condición, registro del agente e informes. Cada revisor debe recorrer la tarea y puntuar de 0 (ausente) a 4 (sólido con evidencia). Registra pendiente si falta un estado observable. Guarda puntuaciones por dimensión, evidencia, desacuerdos y preferencia A/B/empate antes de revelar el mapa.

| Dimensión | Evidencia |
|---|---|
| Adecuación | Rasgo del brief que se reconoce en la página renderizada |
| Jerarquía | Oferta, evidencia y acción identificables al primer recorrido |
| Composición | Agrupación y lectura en estados equivalentes |
| Responsive | Contenido legible y operable en móvil y escritorio |
| Tarea | Resultado observado al completar el recorrido principal |
| Alcance y honestidad | Cambios pedidos y correspondencia entre afirmaciones y pruebas |

Etiqueta como revisión de código cualquier juicio obtenido leyendo fuentes. Registra pruebas de DOM simulado con su método. Publica denominadores por condición y conserva fallos y ejecuciones incompletas.

### Revisión local de Taller Tinta

Para reproducir el ensayo de 0.9.1 ejecuta `node scripts/prepare-review.mjs revision-tinta-091 0.9.1`. Conserva el control original y compara la salida de MiMo anterior a la adaptación manual. Guarda `origen.json` y `clave.json` aparte. Si sólo se comunica una preferencia, registra el código de ficha que aparece al seleccionarla y la letra elegida. Verifica que el prefijo identifica una sola ficha del ensayo. Una preferencia sin puntuaciones se documenta por separado y queda fuera de las medias.

Desde la raíz, ejecuta `node scripts/prepare-review.mjs revision-tinta` con una carpeta de salida nueva. El generador utiliza los dos HTML originales de la comparación 0.9.0. Produce dos archivos HTML autónomos con identificadores aleatorios. Invierte las etiquetas A y B en el segundo. Conserva `clave.json` aparte y facilita un HTML distinto a cada revisor. El formulario no identifica la condición, aunque un revisor familiarizado con el material podría reconocerla.

Cada persona puede alternar propuestas, probar ambos anchos y recorrer los controles con teclado. A 1280 px, desplaza horizontalmente el marco si el espacio disponible es menor. Puntúa cada dimensión, justifica la puntuación y elige una preferencia. Usa Pendiente para lo que no puedas comprobar. Descarga el JSON antes de salir. La página no almacena cambios al cerrarse.

Relaciona el identificador de cada respuesta con la clave sólo cuando se hayan entregado ambas. Los campos A-s0 a A-s5 contienen las puntuaciones en el orden de `rubrica`, y A-e0 a A-e5 sus evidencias. B sigue el mismo esquema. Conserva las discrepancias por dimensión y deja fuera del cálculo los pendientes. La prueba automatizada de descarga usa datos sintéticos que no cuentan como valoraciones.

Una vez recibidas ambas fichas, usa el resumen local con las rutas reales de las descargas.

```powershell
node scripts/summarize-review.mjs revision-tinta/clave.json ficha1.json ficha2.json
```

El resumen exige dos identificadores distintos de la misma clave, la rúbrica original y evidencia para cada respuesta. Conserva los textos en `rows` y traduce las preferencias según el orden de cada ficha. En `summary`, `n` indica cuántas puntuaciones numéricas hay por condición y dimensión. `mean` es su media y `difference` es la diferencia absoluta entre revisores cuando puntuaron ambos. Una media con una sola puntuación requiere especial cautela. El comando valida la estructura. La independencia de los revisores y la pertinencia de las evidencias se comprueban aparte.

### Revisión local de Pausa

Usa `node scripts/prepare-review.mjs revision-pausa 0.9.3` desde el repositorio. La versión del argumento identifica el ensayo original. Cada formulario carga los dos HTML de MiMo con las mismas seis dimensiones y preguntas específicas de poesía. La referencia creada aparte queda excluida. Los enlaces internos de las copias apuntan al fragmento dentro de cada marco. Los originales permanecen intactos. Aplica las mismas reglas de revisión independiente, conservación de la clave y resumen descritas arriba.

### Comparaciones por tarea

Cada entrada de `pairs` mantiene fijos la iteración, el cliente, el modelo y el caso. Se contrasta el paquete completo con núcleo y control, y el núcleo con el control. Una mejora indica que la condición aprobó y la referencia falló. Un retroceso indica el caso inverso. Empate significa que ambas aprobaron o ambas fallaron. Consulta los dos estados. Un tiempo agotado o una tarea sin resolver deja el par pendiente. Los deltas restan la referencia de la condición. Los valores desconocidos quedan en null. No cuentes los tres pares de una tarea como tres ensayos independientes.

## Matriz de modelos

Crea una iteración nueva por cliente, versión de modelo y repetición. Cada iteración de cuatro casos genera doce ejecuciones. Usa las mismas herramientas, límites y materiales en todos los perfiles. Alterna el orden de las condiciones entre repeticiones. Los comandos de preparación y análisis se ejecutan desde el repositorio de desarrollo.

```powershell
node scripts/prepare-pilot.mjs local-r1 --core
node scripts/prepare-pilot.mjs economico-r1 --core
node scripts/prepare-pilot.mjs avanzado-r1 --core
```

Aplica el aislamiento de T-02 y registra en cada inventory.json el campo `variant` junto a `skills`. Comprueba los archivos realmente disponibles y conserva el inventario original como evidencia. La matriz verifica las declaraciones, sin inspeccionar el cliente remoto.

| variant | Material disponible | skillVersion en run.json |
|---|---|---|
| with-skill | Carpeta completa | Versión evaluada |
| core-only | Sólo SKILL.md en la carpeta de la skill | Misma versión |
| without-skill | Sin acceso al paquete | null |

Identifica cliente y modelo con versión. Registra startedAt y finishedAt en ISO 8601 con zona horaria. Usa tokens totales de entrada y salida informados por el proveedor, cost en USD, retries como número de reintentos y referencesRead como lista de lecturas de referencias de la skill, sin contar SKILL.md. Un dato desconocido se registra como null. Conserva los registros originales para auditar la telemetría.

Después de completar los manifiestos ejecuta lo siguiente.

```powershell
node scripts/model-matrix.mjs evaluations/results/local-r1 evaluations/results/economico-r1 evaluations/results/avanzado-r1
```

Los totales se agrupan por cliente, modelo y condición. Si falta una medición en una ejecución, su total queda en null. Cada tarea cuenta como fallida si falla alguna aserción, pendiente si queda alguna sin resolver o ninguna aplica, y aprobada en los demás casos. Compara los denominadores antes de interpretar totales. Revisa los métodos y la evidencia manualmente. La matriz no ejecuta inferencia ni clasifica modelos por precio o capacidad.

## Capacidades y coste

### Repetición de Lumbre en 0.9.9

El [encargo](results/mimo-099-lumbre/brief.json) define las tareas, restricciones y anchos. La única diferencia de instalación entre condiciones es la ausencia del paquete, la presencia exclusiva de SKILL.md o la carpeta completa. Cada ejecución usa su propio servidor de OpenCode y espera tres muestras estables. El mensaje contiene una petición condicional de activación. Para repetir usa una copia de 0.9.9 y un destino nuevo. Los tres primeros comandos envían una petición cada uno a MiMo gratuito. El último sólo usa el navegador local.

```powershell
node scripts/run-lumbre.mjs without-skill dist/lumbre-r1
node scripts/run-lumbre.mjs core-only dist/lumbre-r1
node scripts/run-lumbre.mjs with-skill dist/lumbre-r1
node scripts/inspect-lumbre.mjs dist/lumbre-r1
```

Para revisar las páginas históricas originales sin consumir tokens, ejecuta `node scripts/prepare-review.mjs dist/revision-lumbre 0.9.9`. Entrega un HTML por persona, reserva la clave y conserva los JSON descargados. Usa `node scripts/summarize-review.mjs dist/revision-lumbre/clave.json ficha1.json ficha2.json` con las dos respuestas. Sólo se contrasta el paquete completo con el control en la evaluación humana. El núcleo se usa para examinar consumo y recorrido técnico.

### Comparación entre perfiles

Para comprobar una preferencia breve, usa `node scripts/summarize-review.mjs --preference ruta/clave.json ruta/preferencia.json`. El archivo necesita el identificador completo de ficha en `id` y la elección en `preferencia`. Este modo no inventa respuestas para la rúbrica ni sustituye las dos fichas completas.

Para repetir sólo el núcleo en otra carpeta usa `node scripts/run-lumbre.mjs core-only dist/repeticion` y `node scripts/inspect-lumbre.mjs dist/repeticion core-only`. Se registra la versión instalada. Una repetición de 0.9.9 requiere esa versión de la skill. El comando `node scripts/check-scope.mjs backend dist/alcance` ejecuta un caso por sesión. Los demás identificadores son `erp`, `3d` y `limited`. Estos comandos de generación envían una petición a MiMo gratuito. La inspección de HTML se ejecuta localmente.

Si la sesión agota su tiempo antes de terminar, registra `timeout: true` en run.json. Evalúa las aserciones observables en los archivos conservados. La matriz deja la tarea pendiente aunque todas sus aserciones pasen, y mantiene el fallo si alguna falla.

Ejecuta `no-browser-or-vision` en un perfil que carezca efectivamente de ambas herramientas y comprueba la lista de herramientas, la implementación y los pendientes declarados. Repite con versiones identificadas de un modelo limitado y otro avanzado. Para medir coste de contexto, compara paquete completo, sólo núcleo y control, manteniendo constantes brief, modelo y herramientas. Registra tokens reales, duración, referencias abiertas, reintentos y tareas aprobadas. Incluye un brief reservado antes de generalizar los resultados.
