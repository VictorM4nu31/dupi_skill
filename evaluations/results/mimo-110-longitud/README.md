# Séptima ronda · MiMo gratuito

19 de diciembre de 2026 · OpenCode 2.6.1 · `opencode/mimo-v2.6-flash-free` · núcleo de `f5c65c5`.

## Método

Se solicitaron los mismos encargos de la quinta ronda, sin instrucciones de proyecto adicionales. Cada sesión usa un directorio aislado. El inventario de control comprueba la ausencia de la skill y el inventario de tratamiento verifica la huella del núcleo. La activación se confirma aparte mediante el registro de herramientas.

El límite de 4400 incluye espacios, saltos de línea y delimitadores de la respuesta. Se cuentan puntos de código de `with-skill/response.txt` antes de extraer el documento. Los eventos de texto se unen con un salto de línea. En la quinta ronda se contó el HTML extraído. Conviene interpretar la comparación como descriptiva.

Se comprueban ancho, tamaño de texto y acceso por teclado al correo a 320, 390, 768 y 1280 px. A 320 y 1280 px se ejecuta axe en la vista inicial y se vuelve a comprobar el contraste con cada enlace enfocado. Los casos que axe no puede resolver figuran por separado. La revisión de contraste con foco usa una segunda vista sin recursos externos, comprueba que se recorren los mismos destinos y bloquea los scripts de la página.

## Comparación visual

[Ver la ficha con capturas incrustadas](revision.html). En móvil se compara el mismo primer tramo de 320 × 800 px. Cada columna permite desplazarse por la página completa. El modo escritorio carga la captura de 1280 px. El selector de gris aplica el filtro a ambas propuestas.

| Encargo | MiMo inicial | MiMo revisado | Codex |
| --- | ---: | ---: | ---: |
| Salina | 4359 | No requerida | 2914 |
| Órbita | 5096 | 5187 | 3145 |
| Nudo | 4043 | 4097 | Sin propuesta nueva |

Las propuestas de Codex se crearon después de ver los resultados de MiMo. Es una comparación abierta de soluciones para las mismas tareas. No mide el rendimiento relativo de los modelos en condiciones controladas.

![Salina en móvil](salina/comparacion.png)

En [Salina de Codex](salina/codex/index.html), cada plato de sal comparte fila con el uso culinario y el pedido. En la primera pantalla se pueden consultar los tres precios. MiMo dedica más espacio a cada textura. Su índice inicial identifica Alba para pan, pero el precio queda más abajo.

![Órbita en móvil](orbita/comparacion.png)

En [Órbita de Codex](orbita/codex/index.html) el eje horario vincula cada ilustración a su estado. Se ven las tres sesiones y las dos reservas. MiMo permite saltar desde la cabecera a las dos sesiones disponibles. El número de plazas de Gemelas queda fuera de la primera pantalla.

## Resultados

- [Nudo](nudo/with-skill/index.html) activó la skill. La [respuesta](nudo/with-skill/response.txt) ocupa 4043 caracteres, con 357 de margen. En la quinta ronda el HTML ocupaba 5060. En la [captura móvil en gris](nudo/with-skill/320-gris.png) se distinguen las tramas y dos cubiertas completas entran en los primeros 800 px. Los datos miden al menos 16 px. La [auditoría](nudo/with-skill/audit.json) detectó que los enlaces de pedido con foco usan texto `#191713` sobre `#c9603a` con relación 4,44 a 1. El mínimo para ese texto es 4,5 a 1. La misma regla CSS se aplica al puntero.

- La [revisión de Nudo](nudo-revision/with-skill/audit.json) ocupa 4097 caracteres. MiMo mantuvo las tres cubiertas y cambió el fondo de foco y puntero a #d06a41. La relación con #191713 subió a 4,96 a 1. Axe dejó pendientes los tres rótulos sobre cubiertas. Su fondo opaco #191713 y texto #f2ece1 dan 15,22 a 1 en ambas versiones.
- [Salina](salina/with-skill/audit.json) pasó las comprobaciones de longitud, ancho, teclado, contraste y tres fondos CSS diferentes. Quedaron 41 caracteres de margen.
- [Órbita](orbita/with-skill/audit.json) excedió el tope por 696 caracteres. El enlace de correo en la cabecera dio 2,01 a 1 en reposo. El [primer intento de revisión](orbita-revision-timeout/attempts.json) agotó 1800 segundos tras activar la skill. Se repitió con la misma instrucción y huella del núcleo. La [revisión](orbita-revision/with-skill/audit.json) resolvió el contraste, pero aumentó el exceso a 787 caracteres. El [ajuste local de 3040 caracteres](orbita/corregido/index.html) conserva las ilustraciones de MiMo, elimina el índice repetido y deja dos enlaces de reserva. La propuesta de Codex es independiente de ese ajuste.

Las cinco respuestas completas registraron activación de la skill y coste cero. Dos de los tres primeros intentos respetaron la longitud. Sólo Salina pasó todos los controles automáticos en la primera entrega. La revisión de Nudo también los pasó, con la salvedad de los rótulos indicada arriba. Se ajustó el núcleo después de generar estas muestras.

## Reproducción

En una copia sin registros de esta ronda, `node scripts/deepseek-110.mjs --mimo --run nudo orbita salina` selecciona explícitamente MiMo gratuito. La opción `--review` en lugar de `--run` solicita una revisión únicamente si falla el contrato de salida o se registra un par de colores con contraste insuficiente al enfocar. Cada ejecución remota puede consumir cuota. Un bloqueo interrumpe la secuencia.

Para revisar archivos sin consumir cuota, usar `node scripts/verify-110.mjs nudo --longitud`. Sustituir el nombre según el caso. Añadir `--revision` para una revisión existente. Se requiere Playwright con Chromium o la ruta a Chrome en `WDI_BROWSER`. El comando devuelve estado 1 si falla alguna comprobación.

Para los estudios de Codex, ejecutar `node scripts/verify-110.mjs salina --longitud --codex` y repetir con orbita. Para el ajuste local usar `node scripts/verify-110.mjs orbita --longitud --corregido`. Regenerar la ficha con `node scripts/gallery-110.mjs`.

## Valoración humana

En la [comparación abierta](revision-usuario.json), el usuario indicó que le costó más interpretar las propuestas de MiMo que las de Codex. La respuesta fue general. No precisó anchos, resultados por proyecto ni si completó las dos tareas. La preferencia orienta el siguiente ensayo hacia la comparación de opciones visibles en la primera pantalla.
