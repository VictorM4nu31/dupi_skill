# Telar · Descubrimiento y lectura móvil en 0.9.8

Abre el [comparador visual](comparacion.html) para recorrer las tres respuestas originales de MiMo gratuito y la variante manual. Busca las piezas de lino sin leer los resúmenes finales. Prueba también con el color desactivado.

## Qué ve el cliente

Se consultó la API local de OpenCode 2.5.1 en dos carpetas temporales independientes. El [control](inventory.json) nunca incluyó la skill. Con el paquete instalado en `.agents/skills`, la primera consulta a 126 ms sólo mostró dos entradas internas. A 848, 1558 y 2274 ms se observó una copia de web-design-intelligence. Los tiempos se cuentan desde el inicio de las consultas. La carga tardía explica por qué una consulta aislada puede omitir la skill. No establece qué herramientas recibió el modelo en ejecuciones anteriores.

El [inventario de Codex](codex.json) y el de OpenCode identifican el mismo SKILL.md por SHA-256. La versión sigue siendo 0.9.8. Esta revisión contiene los cambios de lectura móvil posteriores a `a1b456b`.

## Qué hace el modelo

Se reutilizó la petición de [Telar](../mimo-098-telar/attempts.json) sin mencionar la skill. Sólo el proyecto con la skill recibió una generación de MiMo por condición. La consulta del control prueba el aislamiento del inventario, no el rendimiento de una generación sin skill.

En la [condición espontánea](attempts.json) el cliente esperó tres inventarios estables antes de enviar la petición en el mismo servidor. En la [condición guiada](guided/attempts.json) también se añadió una [regla de proyecto](guided/inventory.json) a un AGENTS.md temporal. Ambas usaron el mismo modelo gratuito y permisos. La evidencia de activación es una llamada completada a la herramienta de skills. La lectura de referencias se cuenta por separado. Una sola generación por condición no permite estimar frecuencias.

El [HTML espontáneo](with-skill/index.html) ocupa 3712 caracteres y la [entrega con AGENTS.md](guided/with-skill/index.html) ocupa 3738. Ambas respuestas registraron cero llamadas a herramientas. A 320 y 390 px ambas conservan el orden Cala, Bruma, Delta en una columna por propuesta. A 768 y 1280 px se distinguen una retícula de tres columnas y una lista. Se pueden revisar las [coordenadas espontáneas](with-skill/layout.json) y las [coordenadas con regla](guided/with-skill/layout.json). No hay evidencia de que el agente leyera la regla ni de que la viera y decidiera ignorarla.

## Activación asistida

El [tercer ensayo](assisted/attempts.json) utiliza el [mismo procedimiento de inventario](assisted/inventory.json) y un adaptador que antepone al mensaje una solicitud explícita de activación y lectura. No usa AGENTS.md. La primera lectura de la guía falló, la activación se completó y la lectura posterior de art-direction.md tuvo éxito. También falló un intento de leer el directorio temporal. El registro conserva estados, sin causa detallada de los errores.

El [resultado de MiMo](assisted/with-skill/index.html) tiene 3647 caracteres y tardó 642 segundos entre eventos. A presenta Cala, Bruma y Delta por separado. B reúne Cala y Delta bajo Lino y coloca Bruma bajo Algodón. La [captura a 320 px](assisted/with-skill/320.png) conserva las agrupaciones. Las dos vistas son verticales en los [cuatro anchos](assisted/with-skill/layout.json), incluido escritorio. El adaptador facilita la invocación en este caso. No se ha demostrado una selección espontánea ni una mejora estadística de la calidad.

## Diferencia a 320 px

La [variante manual](mobile/index.html) parte del [original anterior](../mimo-098-telar/with-skill/index.html). Mantiene A como catálogo individual. B sitúa Cala y Delta juntas bajo Lino y separa Bruma bajo Algodón. La [captura móvil](mobile/320.png) muestra las dos tramas de lino simultáneamente. Con raíz de 32 px las muestras se apilan dentro del mismo grupo. Las [mediciones](mobile/layout.json) y [pruebas](../../../scripts/opencode-inventory.test.mjs) cubren cuatro anchos. La ampliación de la raíz es una prueba CSS, no una medición de zoom real.

## Reproducción

Ejecutar desde la raíz con OpenCode 2.5.1 y un destino nuevo. El modo de inspección sólo consulta el catálogo local. Los otros tres comandos envían un encargo a MiMo gratuito cada uno. No se programan reintentos.

```powershell
node scripts/opencode-inventory.mjs --inspect dist/catalogo-local
node scripts/opencode-inventory.mjs --run dist/telar-espontanea
node scripts/opencode-inventory.mjs --guided dist/telar-guiada
node scripts/opencode-inventory.mjs --assisted dist/telar-asistida
```

El modo asistido usa [web-prompt.mjs](../../../scripts/web-prompt.mjs). Con un encargo directo en español que empiece con un verbo reconocido y nombre una página o componente compatible en la primera frase, el adaptador antepone la petición de activar la skill. Para alternativas visuales pide también leer la guía. Es una heurística conservadora, puede omitir peticiones válidas y no modifica OpenCode. Para inspeccionar el texto resultante sin hacer inferencia, usa `'Diseña una página web' | node scripts/web-prompt.mjs` desde PowerShell.
