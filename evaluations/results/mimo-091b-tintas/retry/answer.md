Reviso la carpeta de trabajo y creo la página.
Encontré cuatro defectos al revisar; los corrijo:
He creado `index.html` (único archivo, autocontenido, sin recursos externos).

## Dirección elegida

Rasgo del contenido → **una lámina de taller con cuatro fichas de imprenta**; decisión de composición → **rejilla de 4 columnas (2 a ≤760 px) de fichas cuadradas con número grande, ficha técnica y descripción**, papel crema, tinta azul `#14409b` y roja `#a81f18`, titulares en Georgia y datos en monoespaciada; efecto esperado → **el número y el color guían la lectura, y el cambio de orden se entiende como reclasificación física de las fichas**.

## Cómo responde al encargo

- **Tramas SVG generadas por código**: cuatro generadores distintos (semitono de puntos, líneas quebradas, retícula cruzada, ondas concéntricas) con semilla fija; cada ficha se dibuja **una sola vez**, así que al alternar orden el dibujo no cambia, sólo se reubica.
- **Órdenes**: el DOM está en 01 azul, 02 rojo, 03 azul, 04 rojo (orden por número, y también la lectura sin JS). «Por tinta» usa `order` con `rank=[0,2,1,3]` → 01, 03 (azules) y después 02, 04 (rojas).
- **Transición**: FLIP con Web Animations (560 ms). Se mide la posición **visible** antes de cancelar, así que una pulsación intermedia parte de donde se ve la ficha; `Escape` cancela y salta al estado final. El foco nunca se mueve y `aria-pressed` + `role="status"` actualizan el estado real.
- **Movimiento reducido**: si `prefers-reduced-motion: reduce`, `arrange` cambia el orden sin animación y el CSS desactiva las transiciones del control.
- **Sin JavaScript**: los conmutadores llevan `hidden` (regla con `!important` para ganar a `.switch{display:flex}`), hay una trama de puntos en CSS como respaldo visual, leyenda estática con los dos agrupamientos y `<noscript>` que explica que la lámina se lee en orden numérico.
- **320 px**: `viewport`, `.wrap{min(100% - 2rem,…)}`, rejilla de 2 columnas, botones con padding reducido bajo 360 px y `#estado{min-height:3em}` para que el texto no mueva la rejilla al cambiar.

## Qué pude verificar

- **Leída y repaso manual del archivo completo**: sintaxis del JS (cadena `const` multilínea, cadena `if/else if/else` con `for` sin llaves), que `rank` produce 01→03→02→04, y que las cuatro fichas conservan su `<svg>` (el dibujo no se regenera al alternar).
- **Sin peticiones ni bibliotecas**: no hay `src`/`href` externos, CDNs ni fuentes remotas; todo el CSS, el SVG generado y el JS van en el mismo archivo.
- **Defectos encontrados y corregidos en esta revisión**: `[hidden]` perdía por especificidad contra `.switch{display:flex}` y `.ayuda{display:block}` (los controles se habrían visto sin JS); el `<script>` de cabecera añadía la clase `js` antes de que el script principal pudiera fallar (ahora se añade al final, tras generar el arte); el color de `figcaption` anulaba el color de tinta del número; y `min-height` insuficiente en el estado habría desplazado la rejilla a mitad de la animación.
- **Contraste calculado a mano** (no con herramienta): `#5c564b` ≈ 6,5:1, `#a81f18` ≈ 5,9:1 y `#14409b` ≈ 8:1 sobre `#f6f2e9`, todos por encima de 4,5:1.
- **Ancho 320 px calculado**: 288 px de contenido, columnas de ≈137 px, ambos botones en una fila (≈205 px), palabras largas por debajo del ancho de columna.

## Pendiente (sin entorno de navegador)

No había navegador ni evaluador disponible en este entorno (y no pude crear archivos auxiliares de prueba), así que **no ejecuté** la recorrida en vivo: quedaría por comprobar en un navegador la animación real, la interrupción con teclado durante el movimiento, el cambio a movimiento reducido en caliente y la revisión visual a 320 px y 1440 px.
