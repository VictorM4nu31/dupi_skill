# Quinta evaluación · Lectura y contraste · 18 de diciembre de 2026

El [comparador](revision.html) abre la corrección de las texturas de Salina. Permite contrastar las propuestas [elegidas en la ronda anterior](../mimo-110-arte/revision-usuario.json) con los borradores nuevos, revisar cada segunda pasada y examinar los ajustes locales. La valoración anterior sólo corresponde a la cuarta ronda.

## Evidencia de MiMo

Cuatro llamadas con OpenCode 2.6.1 y `opencode/mimo-v2.6-flash-free`. Los primeros mensajes coinciden con los del [piloto](../mimo-110/protocolo.md). Las revisiones recibieron el borrador y una descripción de defectos. Se conservan los mensajes, inventarios, llamadas a herramientas y consumos. Las carpetas `with-skill` identifican la condición de instalación. El campo `activated` del informe indica si la activación se observó realmente.

| Entrega | Caracteres | Mínimo observado en datos a 320 px | Resultado |
| --- | ---: | ---: | --- |
| [Salina inicial](salina/with-skill/audit.json) | 3875 | 15,2 px | Activación confirmada. Pasa controles automáticos, pero separa las muestras, añade «evaporación lenta» sin respaldo y escribe «ensaldas». |
| [Salina revisada](salina-revision/with-skill/audit.json) | 2965 | 16 px | Activación confirmada. Las tres cajas tienen dimensiones, pero ninguna dibuja la textura. |
| [Órbita inicial](orbita/with-skill/audit.json) | 5814 | 12 px | Activación confirmada. Exceso de 1414 caracteres y contraste insuficiente del enlace de correo. |
| [Órbita revisada](orbita-revision/with-skill/audit.json) | 4010 | 16 px | Pasa formato, longitud, ancho, teclado y axe. El inventario incluye la skill pero no se registró ninguna llamada a herramientas. |

En la revisión de Salina, el color se colocó en la primera capa de la propiedad abreviada de fondo. Chrome descartó las tres declaraciones. La [corrección local](salina-revision/corregido/index.html) separó el color y la lista de degradados. Su [auditoría](salina-revision/corregido/audit.json) confirma tres imágenes calculadas distintas a 320, 390, 768 y 1280 px. La captura permite verificar el resultado real. Se agregó esta instrucción al núcleo después de las cuatro llamadas. El hash de los inventarios corresponde al núcleo anterior a esa última corrección.

## Prueba independiente posterior

En una quinta llamada, [Nudo](nudo/with-skill/index.html) recibió el [encargo inédito](nudo/brief.json) sin un borrador ni comentarios de revisión. La [auditoría](nudo/with-skill/audit.json) confirmó activación y tres fondos CSS distintos. Las cubiertas se distinguen en gris, aunque las ondas de Marea son tenues. A 320 × 800 px sólo entra una cubierta completa y a 1280 × 800 entran las tres. El documento excede el límite por 660 caracteres. Se puede repetir el análisis con `node scripts/verify-110.mjs nudo --lectura`.

## Adaptaciones de la cuarta ronda

En [Salina](salina/estudio/index.html) se conservan las texturas y se separan las filas de lectura de la franja de muestras en móvil. En [Órbita](orbita/estudio/index.html) se preserva la secuencia de horas y los astros, se evita el fondo decorativo bajo el texto y se retira el resumen repetido. Ambas son adaptaciones locales, excluidas de las cifras de MiMo.

El verificador mide el tamaño CSS de nodos de texto visibles con cantidades, horarios, usos o estados reconocibles. Puede omitir datos repartidos entre nodos. No certifica legibilidad, calidad visual ni conformidad general de accesibilidad.

## Repetición local

Con el navegador del proyecto configurado, estos comandos actualizan informes y capturas sin gastar cuota. El código de salida 1 indica que algún control falló, incluidos los de activación y dibujo de texturas.

```powershell
node scripts/verify-110.mjs salina --lectura
node scripts/verify-110.mjs orbita --lectura
node scripts/verify-110.mjs salina --lectura --revision
node scripts/verify-110.mjs orbita --lectura --revision
node scripts/verify-110.mjs salina --lectura --corregido
node scripts/verify-110.mjs salina --lectura --estudio
node scripts/verify-110.mjs orbita --lectura --estudio
node --test scripts/reading-110.test.mjs
```
