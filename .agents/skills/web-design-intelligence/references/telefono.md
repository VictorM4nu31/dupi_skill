# Diseño para pantallas de teléfono

Prueba cada estado, el giro y la pantalla más corta con texto real. Conserva la legibilidad, las áreas táctiles y el detalle de la escena.

## R26 · Reserva la altura de las acciones antes de encuadrar

## Jerarquía y espacio disponible

- Clasifica las acciones por estado antes de distribuirlas. En visores y reproductores de pantalla completa reserva espacio sin desplazamiento para las que requieren acceso inmediato, como pausa y salida. Si el encargo exige todos los controles a la vista, comprueba el inventario completo.
- En tareas breves intenta mostrar el conjunto de acciones frecuentes en la primera pantalla. Si falta espacio, compacta la cabecera y agrupa controles antes de desplazar contenido. Mantén el desplazamiento vertical para recorridos largos. En una vista de tarea, deja a la vista el primer paso útil completo, por ejemplo la etiqueta y el campo. Si la cabecera lo desplaza, reduce primero el adorno y los espacios, especialmente en horizontal. Sitúa cada acción junto a la información necesaria para decidir. Los ajustes secundarios pueden agruparse bajo un control visible y rotulado. Calcula el ancho mínimo de cada filtro con la guía o la opción más larga, relleno, iconos y flecha. Si la suma no cabe, permite otra fila o usa una columna lateral. Evita repartir el espacio sobrante entre campos sin un mínimo legible. Comprueba su [legibilidad](validation.md#aceptación-por-estado) con la fuente de reserva y la definitiva.
- Elige la composición por el espacio que necesita el contenido. En formularios compactos agrupa campos breves compatibles si caben sus valores y etiquetas sin alterar el orden de lectura. Para colecciones decide la [densidad según la tarea](composition-responsive.md#verifica-el-cambio-de-columnas). Al girar, prueba una vista dividida con imagen estable y texto desplazable. No fuerces dos columnas si una de ellas queda ilegible.
- Calcula el espacio disponible a partir del viewport visible, las barras del navegador, las áreas seguras y el teclado. Para una experiencia de pantalla completa usa una retícula con bandas automáticas para controles y una zona central flexible. Usa svh como base conservadora y dvh cuando el visor deba responder al cambio de altura. Descuenta las áreas seguras una sola vez.
- En visores reserva primero la altura de los controles y del texto principal. Reduce márgenes decorativos, elimina repeticiones y redistribuye las acciones en filas o columnas. Mantén estable el alto entre capítulos y comprueba el encuadre de la pose más amplia. Evita recortar el lienzo, bajar la resolución, ocultar overflow o aplicar escalado global para ganar espacio.
- Empieza con 16 px para el texto principal y comprueba la legibilidad con ampliación. Procura áreas táctiles de al menos 44 × 44 px CSS. Agrupa título y metadatos en un solo botón cuando indiquen la misma acción. Distingue el botón de detalle del selector de capítulo y verifica el foco tras cerrar una ficha.

## R27 · Protege los gestos y el detalle de la escena

## Escenas e interacción

- Ajusta la cámara a la relación de aspecto del visor, mantén visible la silueta y deja sitio a rótulos. Prueba la pose más ancha y el giro manual. Conserva la escala del texto HTML, incluso si cambia la resolución interna de WebGL.
- Si el visor incluye contenido editorial largo, deja que se desplace dentro de su región y conserva las acciones en una zona independiente que no tape texto. En diálogos, mantén visibles título, cierre y acciones. Permite zoom y ampliación. Si una ampliación extrema impide el ajuste físico, prioriza que todo siga accesible y declara la excepción. Nunca cuentes un estado con controles recortados como aprobado.
- Respeta movimiento reducido y conserva una alternativa accesible sin WebGL. Limita la altura de los diálogos al espacio visible y permite desplazarlos. Evita controles dependientes de hover.
- Para reducir trabajo sin cambiar la imagen, descarta dibujos repetidos, libera superficies temporales tras estabilizarse y conserva los recursos compartidos. Si acotas una transición, añade margen para desenfoque y sombras y comprueba los bordes al reanudar. Contrasta imágenes a idéntico tamaño y pose antes de atribuir una diferencia al renderizado.

## R28 · Comprueba los estados y el giro con texto real

## Prueba de aceptación

1. Incluye un teléfono estrecho de 320 px, anchos de 360 a 430 px, alturas cortas y orientación horizontal. Comprueba también ambos lados de cada punto de cambio, tableta y escritorio.
2. Antes de cualquier gesto comprueba que el inicio de la tarea y las acciones inmediatas caben en el viewport visual útil. Para las demás, recorre la página o abre su grupo y comprueba cada control cuando corresponde usarlo. Mide el área táctil frente al objetivo de R26. Descarta recortes por contenedores, superposiciones y etiquetas truncadas. Prueba el centro y los bordes interiores mediante elementFromPoint. Verifica posición de scroll antes y después, ya que la automatización puede desplazar la página implícitamente.
3. Recorre la tarea, gira el teléfono y comprueba movimiento reducido. Si hay capítulos, abre sus fichas, cierra y vuelve atrás. Registra las condiciones emuladas y las pruebas físicas por separado.
4. Registra por tamaño, orientación y estado qué acciones inmediatas funcionan sin desplazar y cuáles resultan inaccesibles durante el recorrido. En formularios abre el teclado y comprueba que puedas ver el campo enfocado, corregirlo y llegar al envío. Comprueba 320 × 568 y 568 × 320 antes de ampliar la matriz. Informa los fallos concretos y evita extrapolar a tamaños sin probar. Guarda las pruebas fuera del repositorio de la skill y conserva las vistas externas solicitadas según [el destino del encargo](repository-hygiene.md).
