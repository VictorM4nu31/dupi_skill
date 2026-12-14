# Composición y responsive

## Diseña desde las preguntas del visitante

Escribe el propósito de cada sección antes de elegir su forma. Para una landing puede ser entender la oferta, ver evidencia y decidir el siguiente paso; para un portafolio, explorar trabajos y entender el rol del autor. No impongas una secuencia universal de hero, logos, tres tarjetas, testimonios y FAQ.

Define un punto focal por grupo y una jerarquía que sobreviva sin efectos. Usa escala, agrupación, alineación y espacio para expresar relaciones. El espacio vacío debe mejorar lectura o énfasis; si aleja el contexto necesario para decidir, redúcelo.

## Retícula y tipografía

- Reutiliza contenedores y tokens existentes. En proyectos nuevos, crea roles semánticos para fondo, texto, acción, borde y foco.
- Elige columnas según el contenido; no conserves una retícula de escritorio encogiendo todo en móvil.
- Prefiere unidades fluidas y límites de lectura frente a anchos rígidos. Usa Grid, Flexbox o container queries cuando resuelvan el problema del stack.
- Prueba títulos largos, acentos y contenido real. Evita saltos de línea manuales que sólo funcionan en una captura.
- Distingue jerarquía con pocos niveles claros. Comprueba texto pequeño, enlaces y estados secundarios, no sólo el título.
- En proyectos con tokens propios, apunta a su fuente. Considera intercambio [DTCG](https://www.designtokens.org/tr/2025.10/format/) sólo si hay un consumidor; no migres el sistema por rutina.

En prosa extensa, prueba unas 45–75 letras y espacios por línea como punto de partida. Ajusta con la fuente real. Una imagen puede usar más ancho que el párrafo. En móvil comprueba título y cuerpo por separado, sin forzar la misma proporción que en escritorio.

Si una etiqueta secundaria pierde legibilidad, agrupa incidencias por texto y fondo. Identifica el token que las origina y vuelve a medir también sus usos aprobados. Mantén la jerarquía mediante peso, espacio o posición. Para categorías y estados acompaña el color con texto, forma o patrón.

## Transformación móvil

Decide el orden de lectura antes de reordenar visualmente. Conserva una secuencia DOM coherente con navegación por teclado. Especifica qué se apila, cambia de encuadre, pasa a divulgación o permanece visible.

Prueba inicialmente un ancho estrecho y otro amplio, y amplía a los tamaños objetivo del proyecto. Si no existen objetivos, usa como puntos de muestreo 320, 390, 768 y 1440 CSS px; no son breakpoints obligatorios ni prueba exhaustiva.

Investiga el origen del overflow. No lo ocultes globalmente para tapar un elemento roto. Un área con desplazamiento deliberado debe ser identificable y utilizable.

## Estados que afectan el layout

Comprueba menú abierto, foco, mensajes de validación, texto extenso y recursos ausentes cuando esos estados existan. Un sticky header no debe cubrir destinos de anclas ni controles enfocados. Un formulario necesita etiquetas y feedback con espacio suficiente, no sólo placeholders.

Apoya la revisión técnica en los criterios aplicables de [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/); la inspección de layout por sí sola no determina conformidad.
