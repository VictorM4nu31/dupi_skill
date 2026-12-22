# Composición y responsive

## R21 · Ordena las secciones por la decisión del visitante

Define el orden de secciones por las preguntas del visitante, la acción principal y las pruebas disponibles. Elige retícula, tipografía, color e imágenes en conjunto. Si al sustituir la marca y los títulos la propuesta sirve igual para otro oficio, revisa la pieza principal con material específico del proyecto. Respeta los patrones compartidos de una identidad existente. Ninguna paleta, fuente, bento, hero o estilo minimalista es un resultado obligatorio.

## Diseña desde las preguntas del visitante

Escribe el propósito de cada sección antes de elegir su forma. Para una landing puede ser entender la oferta, ver evidencia y decidir el siguiente paso; para un portafolio, explorar trabajos y entender el rol del autor. No impongas una secuencia universal de hero, logos, tres tarjetas, testimonios y FAQ.

Define un punto focal por grupo y una jerarquía que sobreviva sin efectos. Si varias piezas compiten, prueba a reducir primero el peso, los bordes o el detalle de las secundarias sin perder contraste ni señales de interacción. Reutiliza la escala de tamaños y espacios del proyecto. Sin separadores explícitos, deja menos distancia dentro del grupo que entre grupos. Comprueba con etiquetas de dos líneas que cada una siga más cerca de su campo que del anterior. El espacio vacío debe mejorar lectura o énfasis; si aleja el contexto necesario para decidir, redúcelo.

Cuando la tarea sea elegir, haz que se comparen las diferencias decisivas. El uso, el horario o la disponibilidad pueden ordenar la lectura. Identifica los estados con palabras. Elige el soporte y la distribución según lo que se compara. Si una alternativa se agota, conserva la información y retira la acción de reserva.

Para tres opciones breves comprueba tanto a 320 × 800 como a 1280 × 800 si se ven los datos y acciones de las tres, en especial la recomendada. Si falta espacio, quita repeticiones y ajusta el recorte antes de reducir el texto. Mantén los datos cerca de 1rem y permite desplazarse al ampliar. En escritorio, evita que el ancho infle la altura de la pieza principal. Usa el espacio lateral para las alternativas y comprueba que ninguna flecha quede sola en una línea. Conserva el detalle que distingue cada ilustración.

## R22 · Comprueba la retícula a ambos lados del cambio

## Verifica el cambio de columnas

Antes de fijar columnas, resta del alto visible cabecera, filtros, márgenes, rótulos y acciones. La imagen de la primera fila debe caber en el resto. Limita su altura con `object-fit:contain` y conserva la proporción. En una selección corta divide el alto disponible entre las opciones y prueba filas con miniatura lateral. En pantallas bajas cambia la distribución por altura aunque el ancho siga siendo de teléfono. Prueba productos en paralelo o filtros en una columna lateral para que se vean al menos dos alternativas completas cuando sea viable. En colecciones largas conserva el desplazamiento. Entre soluciones legibles que conservan el detalle y el área táctil, elige la que permite comparar más piezas sin desplazar. Conserva las proporciones de las obras al girar. Para contemplar detalles, admite una vista más amplia por pieza. Prueba con datos reales a ambos lados del punto de corte. Para tres columnas iguales desde 700 px, por ejemplo, usa `@media (min-width:700px){.galeria{grid-template-columns:repeat(3,minmax(0,1fr))}}` sobre una galería con `display:grid`. La abreviatura `grid:1fr 1fr 1fr` define filas. Comprueba cuántas piezas comienzan a la misma altura a 699 y 700 px y revisa los rótulos a 320 px y en escritorio. Para consultas de contenedor varía el ancho del contenedor.

En una vista agrupada por categoría verifica que la cabecera siga junto a sus elementos y que cada pieza aparezca una sola vez. Una lista vertical deliberada puede ser la mejor elección para leer nombres largos. Aplica el cambio de columnas sólo a la vista que lo necesita.

Consulta [tipografía](typography.md) para ajustar textos y [adaptación responsive](responsive.md) para cambiar de formato.
