# Taller Tinta · revisión de composición y tiempos

El 14 de diciembre de 2026 revisé las dos propuestas originales en Chrome, sin red, con el mismo alto de 844 px y anchos de 320 y 1280 px. Las capturas muestran la página completa. Para escritorio la imagen se guardó a una escala de 0,65. Las medidas están en píxeles CSS y corresponden al borde superior del primer control visible y de la primera figura.

Conocía las condiciones de origen. Esta revisión técnica no cuenta como valoración ciega. Para las valoraciones independientes se preparó el [formulario local](../../PROTOCOL.md#revisión-local-de-taller-tinta).

| Condición y captura | Primer control | Primera figura | Altura del documento |
|---|---:|---:|---:|
| [0.9.0 móvil](tinta-090-320.png) | 606 | 766 | 2369 |
| [Control móvil](tinta-control-320.png) | 424 | 517 | 3041 |
| [0.9.0 escritorio](tinta-090-1280.png) | 465 | 585 | 1949 |
| [Control escritorio](tinta-control-1280.png) | 343 | 435 | 1736 |

## Decisiones para una siguiente iteración

En escritorio, la retícula de dos por dos facilita comparar las dos tintas y evita que la cuarta pieza quede sola. Los motivos gruesos de la versión con skill permiten distinguir las siluetas y sus pies breves. En el control, la numeración junto a cada imagen permite identificarla antes de recorrer toda la ficha y las variaciones de densidad dan a cada trama una textura distinta. La distribución de tres piezas arriba y una abajo separa visualmente el último par.

En móvil, la introducción, la guía de lectura y el estado repiten información en la 0.9.0. Al abrir quedan sólo 78 px de la primera figura en pantalla, frente a 327 px en el control. Probar una sola frase junto a los controles, mantener el estado accesible y trasladar la explicación detallada después de la lámina. Conservar los botones y el orden DOM de la 0.9.0. Mostrar la ayuda sin JavaScript cuando haga falta, sin anteponer una explicación técnica a la obra.

## Tiempos y límites

Se consultaron las marcas de tiempo del historial local de herramientas de OpenCode. La primera escritura completa de index.html en la 0.9.0 terminó a los 814,1 s desde el inicio. El control tardó 566,6 s hasta esa escritura y unos 734 s hasta la respuesta final. Es tiempo de pared e incluye generación y espera. No permite atribuir la diferencia a leer documentación.

Se repitió el [mismo encargo](../mimo-090-tintas/README.md) con el mismo modelo gratuito y límite de 900 s. La primera [variante de 0.9.1](with-skill/run.json) desaconsejó archivos de sondeo y solicitó una primera entrega funcional temprana. La traza contiene una llamada a skill, cuatro lecturas y tres búsquedas. El último evento terminó hacia el segundo 154. No se registró una escritura ni hubo respuesta final. Los tokens de pasos parciales se excluyen de la comparación. Para contar lecturas se usa el campo file de operaciones read, ya que refs puede incluir menciones de archivos en la salida de otra herramienta.

El [segundo ensayo](../mimo-091b-tintas/README.md) probó una secuencia explícita de escritura y edición.
