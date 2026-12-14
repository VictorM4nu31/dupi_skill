# Cuatro libros aplicados a Web Design Intelligence

Revisión del 14 de diciembre de 2026 sobre la skill 0.7.0 y los [casos de MiMo](../evaluations/results/mimo-auto-r1/README.md). Las páginas se cuentan desde la portada del PDF. Revisé índices, pasajes y ejemplos gráficos seleccionados. Las reglas propuestas son adaptaciones al proyecto.

## Qué cambiar primero

Dos ensayos reprodujeron problemas que los controles generales habían dejado pasar. Propongo incorporar las dos primeras reglas a las referencias actuales y probarlas antes de ampliar el núcleo. Los ejemplos generativos y de movimiento sólo se consultarían cuando el encargo lo requiera.

### 1. Comprobar la acción repetida y la recuperación

Don Norman, *The Design of Everyday Things*, edición revisada y ampliada, PDF 33, 42–44, 90–92 y 218. Archivo 4bb8d08a9b309df7d86e62ec4056ceef.pdf.

Norman separa lo que una persona puede anticipar antes de actuar de lo que entiende después. Una comprobación útil debe observar ambas cosas. La [guía de validación](../.agents/skills/web-design-intelligence/references/validation.md) ya pide comprobar acciones. Le añadiría esta regla para controles con confirmación temporal.

> Activa el control dos veces antes de que desaparezca la confirmación. Espera a que se restablezca y provoca un fallo recuperable. Comprueba que etiqueta, resultado anunciado y siguiente acción disponible sean coherentes en los tres estados.

**Prueba en la [landing de Trazo](../evaluations/results/mimo-auto-r1/service-landing/with-skill/output/script.js).** Usé Chrome a 390 px, sin red, y simulé la escritura al portapapeles sin tocar el portapapeles del equipo. Tras dos clics y 4,3 segundos, el mensaje de estado se vació pero el botón siguió diciendo «Dirección copiada». Al simular un rechazo, el mensaje avisó del fallo mientras el botón aún anunciaba éxito.

La implementación vuelve a leer la etiqueta al inicio de cada clic. El segundo clic memoriza la confirmación como si fuera el nombre original. Conviene guardar la etiqueta al inicializar, cancelar el temporizador previo y aplicar sólo el resultado de la solicitud vigente. Ante un fallo, restaurar «Copiar dirección» y dejar el correo disponible. Repetir la secuencia con teclado y comprobar que el foco se conserve. Esta corrección queda propuesta para una copia de prueba.

### 2. Corregir la jerarquía desde el color compartido

Adam Wathan y Steve Schoger, *Refactoring UI*, PDF 42–45, 93–94, 114–115 y 163–167. Archivo 8724ae996f4390f885086d121a70e40a.pdf.

Los ejemplos separan la importancia visual de la legibilidad y muestran cómo cambian las proporciones entre pantallas. La [guía de composición](../.agents/skills/web-design-intelligence/references/composition-responsive.md) ya pide revisar textos secundarios. Añadiría una decisión concreta.

> Si las etiquetas pierden legibilidad, agrupa los fallos por pareja de texto y fondo. Identifica la variable que comparten. Prueba un cambio en esa variable y revisa todos sus usos, incluidos los que ya pasaban. Para mantener la jerarquía, ajusta peso, separación o posición antes de atenuar más el texto.

**Prueba en el [portafolio de Mara](../evaluations/results/mimo-auto-r1/professional-portfolio/core-only/output/styles.css).** Los [18 fallos por ancho](../evaluations/results/mimo-auto-r1/professional-portfolio/core-only/settled.json) compartían `#7a746a` sobre `#f2efe8`. Cambié únicamente `--ink-faint` en memoria. Usé Chrome, axe-core 4.10.3, la regla color-contrast y una espera inicial de dos segundos.

| Ancho | Original | Con `#686257` | Incompletos antes y después |
|---|---:|---:|---:|
| 320 px | 18 | 0 | 61 |
| 1440 px | 18 | 0 | 61 |

Es un candidato para esa paleta. Los 61 resultados incompletos por ancho aún requieren revisión. No hay una conclusión de conformidad global. El evaluador ya propone colores comunes en `visual.mjs`. Conviene aprovecharlo y comprobar el resultado en el navegador.

Para textos largos, usar 45–75 caracteres por línea como punto de partida en prosa. Permitir que una imagen ocupe más ancho que el párrafo. Probar el titular y el cuerpo por separado en móvil. No penalizar automáticamente títulos, pies o columnas estrechas por quedar fuera de ese intervalo.

### 3. Dar identidad a una página sin fotografías

*Generative Design. Visualize, Program, and Create with JavaScript in p5.js*, edición revisada, PDF 70–75, 85 y 158. Los ejemplos transforman muestras de color, retículas y caracteres mediante reglas explícitas.

En [dirección artística](../.agents/skills/web-design-intelligence/references/art-direction.md) ya se recomienda explicar un servicio abstracto con ejemplos. Falta un método para decidir qué dibujar.

> Elige un rasgo verificable del contenido, asígnalo a una propiedad gráfica y define qué debe permanecer estable. Conserva una versión estática que explique la misma idea. Si el gráfico no aclara ninguna relación, elimínalo.

| Caso | Regla gráfica propuesta | Criterio de revisión |
|---|---|---|
| Trazo | Agrupar fragmentos de información en un mapa y después en una estructura ordenada. Mantener los mismos fragmentos entre etapas. | El visitante puede identificar qué recibe al final. La cantidad de piezas no sugiere cifras comerciales. |
| Cuaderno de barrio | Representar narración, citas y notas con tres bandas editoriales identificadas. | En móvil se distingue cada capa sin recurrir sólo al color. |
| Archivo de semillas | Mantener el identificador en una posición estable y variar la longitud de las notas de seis fichas. | Se entiende la decisión de maquetación y se identifica el dibujo como representación del proceso. |

Para estas muestras basta HTML, CSS o SVG. Si se usa azar, fijar una semilla reproducible en las pruebas. Reservar la paleta extraída de imágenes para explorar opciones y verificar aparte los colores funcionales.

### 4. Definir cuándo termina un movimiento

Daniel Shiffman, *The Nature of Code*, versión 1.0 con Processing, PDF 39–40, 73, 153 y 169–170. Los capítulos sobre ruido, velocidad, amortiguación y vida de partículas aportan criterios para controlar una escena.

La [guía de movimiento](../.agents/skills/web-design-intelligence/references/motion.md) ya cubre interrupción y movimiento reducido. Añadiría una regla sólo para escenas animadas con JavaScript.

> Define el límite de desplazamiento o velocidad y la condición de reposo. Detén el ciclo cuando la escena se estabilice o salga de pantalla. Libera elementos caducados. Con movimiento reducido, presenta el estado informativo sin iniciar la simulación.

En Trazo, una transición entre fragmentos y mapa podría explicar la organización del contenido. La versión estática debe seguir mostrando la relación. Para una escena interactiva, probar entrada, interrupción, salida y regreso. Comprobar que el regreso no duplique los ciclos de dibujo.

El [fallo inicial de contraste](../evaluations/results/mimo-auto-r1/service-landing/with-skill/accessibility.json) del pie de la ilustración no apareció [tras dos segundos](../evaluations/results/mimo-auto-r1/service-landing/with-skill/settled.json). Esto justifica medir entrada y reposo por separado. El tiempo de espera es propio del ensayo. En un componente real conviene observar cuándo termina su transición.

## Cómo validar la mejora

1. Mantener la versión actual como control. Probar primero las reglas de recuperación y contraste sobre copias de los ejemplos anteriores y un caso nuevo con otro texto y otra paleta.
2. Comparar la misma versión de MiMo con idénticos permisos, límites y navegador. Separar descubrimiento de la skill, llamada a la herramienta y resultado de la tarea.
3. Registrar errores detectados y corregidos, regresiones, lecturas de referencias, tiempo y entregas completas. Un tiempo agotado sigue contando como pendiente. Repetir antes de atribuir una mejora a la skill.
4. Para los gráficos, mostrar variantes anónimas con y sin ilustración. Pedir al revisor que explique el entregable de Trazo o la decisión editorial de Mara. Conservar el recurso si mejora la comprensión sin ocultar la acción principal.

Evitaría añadir bibliotecas obligatorias, un catálogo extenso de efectos o más lecturas para ajustes pequeños. Las cuatro sesiones interrumpidas en la prueba de MiMo hacen especialmente importante medir el coste de cada ampliación.
