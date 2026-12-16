# Composición y responsive

## Diseña desde las preguntas del visitante

Escribe el propósito de cada sección antes de elegir su forma. Para una landing puede ser entender la oferta, ver evidencia y decidir el siguiente paso; para un portafolio, explorar trabajos y entender el rol del autor. No impongas una secuencia universal de hero, logos, tres tarjetas, testimonios y FAQ.

Define un punto focal por grupo y una jerarquía que sobreviva sin efectos. Usa escala, agrupación, alineación y espacio para expresar relaciones. El espacio vacío debe mejorar lectura o énfasis; si aleja el contexto necesario para decidir, redúcelo.

## Verifica el cambio de columnas

Cuando la intención sea comparar piezas en paralelo, prueba con datos reales a ambos lados del punto de corte. Para tres columnas iguales desde 700 px, por ejemplo, usa `@media (min-width:700px){.galeria{grid-template-columns:repeat(3,minmax(0,1fr))}}` sobre una galería con `display:grid`. La abreviatura `grid:1fr 1fr 1fr` define filas. Comprueba cuántas piezas comienzan a la misma altura a 699 y 700 px y revisa los rótulos a 320 px y en escritorio. Para consultas de contenedor varía el ancho del contenedor.

En una vista agrupada por categoría verifica que la cabecera siga junto a sus elementos y que cada pieza aparezca una sola vez. Una lista vertical deliberada puede ser la mejor elección para leer nombres largos. Aplica el cambio de columnas sólo a la vista que lo necesita.

## Retícula y tipografía

- Reutiliza contenedores y tokens existentes. En proyectos nuevos, crea roles semánticos para fondo, texto, acción, borde y foco.
- Elige columnas según el contenido; no conserves una retícula de escritorio encogiendo todo en móvil.
- Prefiere unidades fluidas y límites de lectura frente a anchos rígidos. Usa Grid, Flexbox o container queries cuando resuelvan el problema del stack.
- Prueba títulos largos, acentos y contenido real. Evita saltos de línea manuales que sólo funcionan en una captura.
- Distingue jerarquía con pocos niveles claros. Comprueba texto pequeño, enlaces y estados secundarios, no sólo el título.
- En proyectos con tokens propios, apunta a su fuente. Considera intercambio [DTCG](https://www.designtokens.org/tr/2025.10/format/) sólo si hay un consumidor; no migres el sistema por rutina.

En prosa extensa, prueba unas 45–75 letras y espacios por línea como punto de partida. Ajusta con la fuente real. Una imagen puede usar más ancho que el párrafo. En móvil comprueba título y cuerpo por separado, sin forzar la misma proporción que en escritorio.

Si una etiqueta secundaria pierde legibilidad, agrupa incidencias por texto y fondo. Identifica el token que las origina y vuelve a medir también sus usos aprobados. Mantén la jerarquía mediante peso, espacio o posición. Para categorías y estados acompaña el color con texto, forma o patrón.

## Componer con el texto real

Empieza por la unidad que el lector necesita comparar. En una tabla de horarios, alinea las horas y deja espacio a la parada más larga. En una edición bilingüe, alinea el inicio de cada pasaje y deja que cada lengua ocupe sus propias líneas. Si las traducciones se alejan, reúne cada pareja antes de apilar la siguiente. Comprueba que el orden del documento siga teniendo sentido sin estilos.

Para el título prueba primero el texto completo con la fuente de reserva. Si queda una palabra aislada, ensaya un ancho distinto o equilibrio de líneas. Reserva los cortes explícitos para divisiones del contenido. Para el cuerpo ajusta la medida y el interlineado con un párrafo real. Para notas y controles verifica acentos, cifras y foco al ampliar el texto.

Determina la retícula por el espacio útil de la pieza. Mide el ancho que necesita una columna con el contenido más exigente. Añade el espacio entre columnas y los márgenes antes de decidir dónde caben dos. Usa unidades relativas para que crezcan los mínimos al aumentar la fuente. Prueba justo a ambos lados del cambio y dentro de contenedores más estrechos que la ventana.

En [Pausa](../assets/pausa.html), cada verso empieza en el margen y una línea de continuación lleva sangría. Compara Aire y Eco con y sin subrayados. Amplía el texto y sustituye la fuente. Si el verso largo necesita otra línea, respeta la división original y deja que crezca la altura. Evita reducir la letra para conservar una silueta.

En el evaluador visual, revisa typography.lines por ancho. Un cambio en el número de líneas sólo indica dónde mirar. Verifica en la captura si altera la lectura, oculta un control o simplemente adapta el párrafo.

## Transformación móvil

Decide el orden de lectura antes de reordenar visualmente. Conserva una secuencia DOM coherente con navegación por teclado. Especifica qué se apila, cambia de encuadre, pasa a divulgación o permanece visible.

Prueba inicialmente un ancho estrecho y otro amplio, y amplía a los tamaños objetivo del proyecto. Si no existen objetivos, usa como puntos de muestreo 320, 390, 768 y 1440 CSS px; no son breakpoints obligatorios ni prueba exhaustiva.

Investiga el origen del overflow. No lo ocultes globalmente para tapar un elemento roto. Un área con desplazamiento deliberado debe ser identificable y utilizable.

## Estados que afectan el layout

Comprueba menú abierto, foco, mensajes de validación, texto extenso y recursos ausentes cuando esos estados existan. Un sticky header no debe cubrir destinos de anclas ni controles enfocados. Un formulario necesita etiquetas y feedback con espacio suficiente, no sólo placeholders.

Apoya la revisión técnica en los criterios aplicables de [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/); la inspección de layout por sí sola no determina conformidad.
