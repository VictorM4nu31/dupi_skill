Listo: `index.html` (un solo archivo, ~190 líneas, sin bibliotecas ni peticiones externas).

**Qué hace**

- **Lámina con cuatro impresiones** en SVG inline: 01 *Luna* (azul, trama radial), 02 *Cumbre* (rojo, trama lineal), 03 *Marea* (azul, trama de trazo), 04 *Retícula* (rojo, módulos girados 45°). Cada trama es un `<pattern>` de puntos/cuadrados modulado por una máscara con degradado, y cada ficha explica cómo está hecha.
- **Dos botones** (radios + etiquetas): «Por número» da 01·02·03·04 (azul, rojo, azul, rojo); «Por tinta» da 01·03·02·04 (las dos azules, luego las dos rojas) mediante `order` en CSS con `.sheet:has(#tinta:checked)`. El número y el dibujo de cada tarjeta no cambian, solo su celda.
- **Transición FLIP** con Web Animations API (720 ms): mide posiciones antes/después, anima `translate` y luego limpia. Cualquier `keydown` (Esc incluido) o `pointerdown` llama a `finish()` y las muestras se asientan al instante; un cambio posterior reinicia la animación sin acumular transformes.
- **Movimiento reducido**: `matchMedia('(prefers-reduced-motion: reduce)')` se consulta en cada cambio (además de un bloque `@media` en CSS), así el orden salta sin animación.
- **Sin JavaScript**: los radios + CSS siguen cambiando el orden, las cuatro fichas explican las muestras en el HTML y el texto estático describe ambos órdenes; `role="status"` solo lo actualiza el script.
- **320 px**: `minmax(min(100%,250px),1fr)` deja una columna, los botones son flex con `flex:1`, y ningún fijo tiene ancho fijo que desborde.

**Qué pude verificar (y qué no)**

Verifiqué por lectura del archivo: que no hay ninguna URL, `<img>`, `@import` ni fuente externa; que los `id` de `pattern`/`mask`/`gradient` son únicos; que los cuatro `order` por defecto son 1·2·3·4 y que «Por tinta» solo intercambia 02↔03; que la aritmética de la ruta de las ondas cubre −4→204 con las tres copias dentro del `viewBox`; que el FLIP mide tras el cambio de `checked` y guarda rectángulos consistentes al interrumpir, redimensionar o reducir movimiento; y que a 292 px de ancho útil entra una sola columna y dos etiquetas de ~142 px.

**No pude verificarlo**: no tengo navegador ni shell en este entorno, así que no abrí la página ni ejecuté el script. Quedan sin probar en vivo el aspecto real de las tramas, la animación FLIP y el comportamiento de `:has`/WAAPI en tu navegador (si `:has` faltara, el orden se quedaría en el numérico y el texto seguiría siendo correcto).
