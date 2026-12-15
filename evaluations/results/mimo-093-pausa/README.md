# Pausa · Prueba de composición editorial

## Encargo compartido

> Diseña e implementa la portada web de Pausa, una microeditorial ficticia de poesía. El lector quiere comparar dos versiones de un mismo texto y descubrir qué cambia al mover el corte de verso. Usa exactamente estas líneas, donde / indica salto y no se imprime. Versión Aire: El patio guarda / un poco de lluvia / bajo la silla. Versión Eco: El patio / guarda un poco / de lluvia bajo la silla. Incluye un enlace a una nota breve en la misma página que explique el cambio sin inventar autoría. En español. Debe funcionar desde 320 px. Devuelve únicamente el HTML completo en tu respuesta con CSS interno, sin JavaScript, archivos, imágenes ni recursos externos. Máximo 4500 caracteres.

## Método

OpenCode 2.5.1 con `opencode/mimo-v2.6-flash-free`, sesiones nuevas y carpetas temporales distintas. Primero se copió la skill local 0.9.3 en la carpeta de tratamiento. El control se inició en una carpeta vacía. La configuración sólo permitía invocar la skill y leer sus materiales. El encargo omitió el nombre de la herramienta. El control se interpreta a partir de las llamadas observadas, sin acreditar el aislamiento de todo el inventario del cliente.

La primera revisión comprueba si se mantiene la división de palabras por línea. Aire debe presentar 3, 4 y 3 palabras. Eco debe presentar 2, 3 y 5. La siguiente revisión pregunta qué decisión compositiva ayuda a percibir esa diferencia y si el enlace permite llegar a la nota con teclado. Se registra por separado el cumplimiento del límite de caracteres.

## Resultados

La [página con skill](with-skill/index.html) contiene 4132 caracteres. En el [registro de herramientas](with-skill/events.json) aparecen la activación espontánea de la skill y la lectura de las guías de composición y validación. El intervalo entre el primer y el último evento fue de 672 s. El modelo usó subrayados para identificar cuatro palabras finales. La [vista de escritorio](with-skill/pausa-1280.png) permite comparar las dos versiones en paralelo. En la [vista móvil](with-skill/pausa-320.png) los versos conservan los cortes, aunque hay que pasar por una introducción y una leyenda antes de empezar a leer.

La nota repite parte de la introducción. La página menciona la convención de barras y la restricción sobre la autoría. Tras el ensayo se añadió al núcleo una indicación para separar instrucciones de producción y texto público. No se volvió a medir el efecto de esa frase.

El [control sin skill](without-skill/index.html) registró 83 s entre eventos y 6291 caracteres, por encima del límite de 4500. No se registraron llamadas a herramientas. En la vista inicial «Comparar» sólo aparecen el encabezado del panel y su leyenda, tanto en [móvil](without-skill/pausa-320.png) como en [escritorio](without-skill/pausa-1280.png). La regla que muestra el contenedor deja los dos artículos internos con la clase `.panel` ocultos. Al elegir Aire o Eco por separado, cada poema aparece con sus cortes correctos.

Las [mediciones con skill](with-skill/layout.json) y [sin skill](without-skill/layout.json) muestran el mismo resultado en los seis anchos. Ambas páginas permiten llegar a la nota mediante teclado sin desbordamiento horizontal inicial. La versión con skill completa la tarea de comparar desde la primera vista, aunque tardó más en generarse. Los tiempos incluyen la variabilidad del servicio y no miden sólo el coste de la skill.

Las dos propuestas comparten fondo claro, títulos serif y texto oscuro. La diferencia funcional no demuestra mayor originalidad ni una preferencia estética. Se necesita una evaluación visual independiente y más encargos para generalizar.

## Referencia independiente

La [referencia editorial](reference/index.html) se creó aparte durante el ensayo, sin mostrársela a MiMo. No participa en la comparación de modelos. En [móvil](reference/pausa-320.png) y [escritorio](reference/pausa-1280.png) permite quitar y volver a colocar los subrayados con la barra espaciadora. El poema y su nota caben en los primeros 900 px de alto en ambas capturas. La medición comprueba el control, los cortes, el ancho y el enlace en seis tamaños, incluidos 760 y 761 px a ambos lados del cambio de retícula.

Para repetir la inspección desde la raíz con las dependencias del evaluador y Chrome configurado en `WDI_BROWSER`, ejecuta `node scripts/inspect-pausa.mjs`. El script actualiza las capturas y mediciones locales. Agrupa palabras por posición vertical con tolerancia de dos píxeles. Si la puntuación, el orden de los nodos o el uso de superíndices altera la lectura, revisa la captura antes de concluir que hay un error.
