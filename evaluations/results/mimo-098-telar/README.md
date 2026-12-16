# Telar · 0.9.8

## Selección espontánea

Se repite el [encargo de 0.9.7](../mimo-097-telar/0.9.7/attempts.json) en [otra carpeta temporal con 0.9.8](attempts.json). OpenCode recibe la misma petición, modelo gratuito y permisos, sin mencionar la skill. La activación requiere una llamada completada a la herramienta correspondiente. El resultado visual se revisa por separado. Telar ya influyó en la guía y no es un caso reservado.

El intento r2 agotó los 900 segundos. En r3 MiMo entregó el [HTML original](with-skill/index.html) en unos 204 segundos, con 3785 caracteres de 3800 y sin explicaciones. La traza contiene `tools: []`. No se ha demostrado activación espontánea ni se puede atribuir el resultado a la nueva descripción.

El [comparador](comparacion.html) conserva las tres entregas originales y la referencia manual. A organiza un catálogo con una, dos, tres y tres columnas a 320, 390, 768 y 1280 px. B usa filas con códigos de pieza en los cuatro anchos. Ambas conservan las tramas, identifican a Cala y Delta como lino y presentan los objetos en el mismo orden. A 320 px varían la escala y la posición de la muestra dentro de la ficha, pero se pierde la diferencia entre retícula y lista. Las [mediciones](with-skill/layout.json) no detectaron desbordamiento horizontal.

## Regresión de escritorio

La CLI empaquetada de 0.9.8 usó Chrome y la instalación local de Playwright para medir dos archivos históricos. El requisito de tres columnas desde 700 px es una decisión para esta prueba de regresión. No se impone a las generaciones nuevas.

| Entrada de 0.9.7 | 320 px | 699 px | 700 px | 1280 px | Salida CLI |
|---|---:|---:|---:|---:|---:|
| [Original de MiMo](columnas-with-skill.json) | 1 | 1 | 1 | 1 | 1 |
| [Copia ajustada](columnas-ajuste.json) | 1 | 1 | 3 | 3 | 0 |

Ambos archivos aprobaron la prueba de desbordamiento. Sólo la copia ajustada cumplió la distribución esperada. La prueba automatizada también comprueba la lista vertical de la propuesta B. Para repetir desde la raíz, sustituye `with-skill` por `ajuste` en el segundo recorrido.

```powershell
node scripts/design.mjs responsive evaluations/results/mimo-097-telar/solicitada/with-skill/index.html --items ".cards > .card" --widths 320,699,700,1280 --columns 1,1,3,3
```
