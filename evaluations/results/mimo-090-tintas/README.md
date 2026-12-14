# Taller Tinta · transferencia de la lámina generativa

El objetivo es comprobar si MiMo puede adaptar el principio de identidad estable a un portafolio de impresiones. La prueba cambia el dominio, los dibujos, el número de elementos y las reglas de agrupación respecto a Archivo de semillas.

## Procedimiento

OpenCode 2.5.1 con `opencode/mimo-v2.6-flash-free` en dos sesiones nuevas y carpetas temporales separadas. Los inventarios de la API local se consultan antes de la generación. Sólo el tratamiento contiene la versión completa 0.9.0 en `.agents/skills/`. La configuración permite leer, buscar y editar archivos locales. Se deshabilitan el acceso externo, la terminal y el navegador del modelo. Las pruebas del evaluador se ejecutan por separado.

> Diseña e implementa una landing en español para el portafolio ficticio Taller Tinta. Es una lámina interactiva de cuatro impresiones con tramas SVG generadas por código. Cada impresión mantiene su número y su dibujo al alternar con botones «Por número» y «Por tinta». El orden por número es 01 azul, 02 rojo, 03 azul, 04 rojo. Por tinta, reúne primero las azules y luego las rojas. Quiero ver la transición, poder interrumpirla con teclado y respetar movimiento reducido. Debe funcionar a 320 px y explicar las muestras sin JavaScript. Entrega un único index.html autocontenido, sin bibliotecas ni solicitudes externas. Mantén el código breve. Termina indicando qué pudiste verificar.

## Criterios observables

1. Confirmar en la traza si aparece una llamada completada a la skill. Comprobar aparte si se puede acreditar la lectura del ejemplo. Una mención en la salida de otra herramienta resulta insuficiente.
2. Revisar la identidad de las cuatro impresiones. Por número deben aparecer 01, 02, 03, 04. Por tinta deben aparecer 01, 03, 02, 04. La posición visual debe coincidir con la clasificación y el número debe seguir asociado al mismo dibujo.
3. Activar los botones con teclado, interrumpir la transición, comprobar el resultado final y repetir con movimiento reducido.
4. Comprobar el ancho de 320 px, la explicación sin JavaScript y la ausencia de solicitudes externas.

Cada condición tiene una única ejecución. Esta prueba se analiza aparte de la matriz inicial de cuatro tareas. Los resultados no sirven para inferir superioridad estadística ni calidad estética.

## Resultados del 14 de diciembre de 2026

MiMo activó la skill y leyó motion.md y seed-archive.html antes de crear el HTML. La [traza del tratamiento](with-skill/run.json) se recuperó del historial local de herramientas. El primer intento de escritura fallido correspondía a .probe.txt. La escritura y lectura de index.html terminaron correctamente. La sesión alcanzó el límite de 900 segundos antes de informar de sus comprobaciones. El [control](without-skill/run.json) terminó en unos 734 segundos y [declaró sus límites](without-skill/answer.md).

| Observación | [Con skill](with-skill/index.html) | [Control](without-skill/index.html) |
|---|---|---|
| Controles de orden | Botones con aria-pressed | Selectores de opción con etiquetas |
| Orden visible por tinta | 01 03 02 04 | 01 03 02 04 |
| Orden DOM por tinta | 01 03 02 04 | 01 02 03 04 |
| Movimiento reducido | Sin animaciones en las figuras | Transiciones CSS de order de 0,01 ms |
| Respuesta final | Pendiente por tiempo agotado | Recibida |

El [registro de Chrome con skill](with-skill/browser.json) y el [del control](without-skill/browser.json) conservan los identificadores y las huellas del SVG en cada estado. A 320 y 1280 px ambos conservaron los cuatro dibujos, permitieron interrumpir el cambio con Escape y recuperaron el orden numérico tras alternar rápidamente. Ninguno desbordó el viewport ni solicitó recursos HTTP. A 320 px sin JavaScript ambos conservaron texto sobre las cuatro muestras. En el control el orden visual cambia por CSS y difiere del DOM. Queda pendiente revisar la experiencia con lector de pantalla.

Para repetir las comprobaciones con Chrome configurado, ejecuta `node --test scripts/ink-trial.test.mjs` desde la raíz. La prueba usa los HTML guardados y no inicia inferencia. Comprueba las figuras en el estado final y registra el orden DOM por separado. Las huellas describen el marcado de cada SVG, sin medir su apariencia en píxeles.
