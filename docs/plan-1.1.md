# 1.1 · Creatividad visual y dirección artística avanzada

En desarrollo desde el 16 de diciembre de 2026. La última distribución estable es la 1.0.0. Una casilla marcada indica trabajo comprobado, no una preferencia estética demostrada.

**19 de diciembre · 1.1.0-preview.2**. [Prueba visual de los tres estudios](../evaluations/results/deepseek-110/revision.html) · [Resultados de DeepSeek](../evaluations/results/deepseek-110/README.md) · [Blender en OpenCode](blender-opencode.md).

**Séptima ronda · 19 de diciembre**. [Comparar MiMo y Codex](../evaluations/results/mimo-110-longitud/revision.html) · [Resultados y capturas](../evaluations/results/mimo-110-longitud/README.md). El núcleo en el repositorio incluye ajustes posteriores a la distribución preliminar.

## Punto de partida

- [x] La 1.0 ya permite comparar agrupaciones a 320 px, revisar sin color y distinguir continuidad de marca y repetición entre proyectos. Véanse [Ronda](../.agents/skills/web-design-intelligence/assets/ronda.html) y [el comparador](../scripts/patterns.mjs).

## 1 · Elegir una dirección

- [x] Vincular composición, espacio y tipografía a una tarea del sector. Registrar qué se conserva de la marca y qué decisión se repite sin motivo.
- [x] Probar dos recorridos con el mismo contenido en móvil y escritorio, también en gris.

La [guía de dirección](../.agents/skills/web-design-intelligence/references/art-direction.md#dirección-por-tarea-y-ritmo) desarrolla tres casos sectoriales. La [plantilla](../.agents/skills/web-design-intelligence/assets/DESIGN.template.md) permite documentar la decisión.

## 2 · Crear ilustración original

- [x] Construir una serie generativa local y reproducible. Mantener la identidad de cada pieza al cambiar de composición.
- [x] Verificar teclado, legibilidad, desbordamiento y alternativa sin JavaScript.

Abre [Relieve](../.agents/skills/web-design-intelligence/assets/relieve.html). Selecciona Cráter, activa «En gris» y pasa a «Comparar». Comprueba qué obra tiene el formato más grande y vuelve a «Estampa». La selección se conserva. Las miniaturas reducen la densidad de curvas para evitar interferencias. Sin JavaScript se muestran tres siluetas simplificadas con sus fichas.

La [prueba de navegador](../scripts/relieve.test.mjs) cubre 320, 390, 768 y 1280 px. Axe no detectó infracciones en la vista inicial a 320 y 1280 px. Los textos pendientes de contraste en pies de obra y página dieron 14,97 a 1 al calcularlo con los colores CSS efectivos. Falta revisión humana de accesibilidad.

## 3 · Detectar repetición entre proyectos

- [x] Medir la relación entre título y texto por ancho sin guardar contenido ni nombres de fuentes. Tratar datos ausentes como desconocidos.
- [x] Comprobar que la señal tipográfica no altera el diagnóstico estructural.

El [comparador](../scripts/patterns.mjs) devuelve `similarTypography` por ancho. La [prueba](../scripts/patterns.test.mjs) cambia la escala del título sólo en escritorio y conserva el diagnóstico estructural. El primer párrafo puede ser un pie de foto. Verifica que represente el texto corriente.

## 4 · Validar antes de publicar

- [x] Ejecutar la batería local y los validadores del paquete. Pasaron 56 pruebas sin omisiones, quick_validate, agentskills validate y check-package.
- [x] Fijar el [protocolo para Salina y Órbita](../evaluations/results/mimo-110/protocolo.md) antes de generar. Se comparan la 1.0.0 (`79f57e1`) y la 1.1.0 en desarrollo (`6529a20`) con OpenCode 2.5.1, MiMo gratuito, activación solicitada, 4400 caracteres y 15 minutos por llamada.
- [x] Completar y comparar las cuatro entregas. Las cuatro registraron activación de la skill. Hubo cinco llamadas a MiMo gratuito, incluido un intento agotado.
- [x] Preparar y probar la [ficha A/B de ambos encargos](../evaluations/results/mimo-110/revision.html) con capturas en color y gris a 320 y 1280 px y descarga de respuestas.
- [x] Recoger la [respuesta a la ficha original](../evaluations/results/mimo-110/revision-usuario.json) el 17 de diciembre. El usuario eligió **ninguna** para ambos encargos porque no distinguía las propuestas. No se confirmó qué anchos revisó ni si reconoció las versiones.
- [ ] Comprobar en una nueva revisión a 320 y 1280 px si se distinguen las muestras y los estados, qué se entiende primero y si se puede completar la tarea. La revisión original no aporta una preferencia ganadora.
- [ ] Corregir regresiones, repetir las pruebas afectadas y empaquetar la versión estable con su registro de distribución.

### Bitácora del piloto

- [x] Salina. Ambas versiones activaron la skill y produjeron HTML. La 1.0 excedió el límite por 69 caracteres y falló el contraste del título del pie. La 1.1 quedó en 4394 caracteres y pasó axe en ambos anchos. Las dos incluyen las tres texturas y permiten llegar al pedido con teclado.
- [x] Conservar el [primer intento de Órbita en la 1.1](../evaluations/results/mimo-110/orbita/1.1.0/attempts.json). Activó la skill, pero agotó los 900 segundos sin entregar HTML.
- [x] Órbita. La 1.0 entregó 4253 caracteres. El reintento de la 1.1 distinguió la sesión agotada con texto y trama, pero usó 7631 caracteres y envolvió el HTML en Markdown.
- [x] Corregir la detección de títulos en cabeceras externas a main y volver a medir los cuatro originales. Pasaron las 56 pruebas. El [informe técnico](../evaluations/results/mimo-110/README.md) documenta la comparación, el contraste y los recorridos de teclado.
- [x] Reforzar el límite de salida y la revisión de texturas en gris en el núcleo y la [guía de dirección](../.agents/skills/web-design-intelligence/references/art-direction.md). Se propone reservar un cuarto del límite durante el borrador y evitar duplicar la información del índice en las fichas.

### Segunda evaluación · 16 y 17 de diciembre

- [x] Añadir al evaluador [html-budget.mjs](../scripts/html-budget.mjs) y [pruebas de regresión](../scripts/html-budget.test.mjs). Detecta longitud excesiva y delimitadores externos en la respuesta de Órbita del primer piloto. El verificador se ejecuta después de generar y no recorta archivos.
- [x] Repetir [Salina con MiMo gratuito](../evaluations/results/mimo-110-ajustes/salina/1.1.0/with-skill/index.html). Resultado de 4149 caracteres. Los cuatro enlaces reciben foco en los cuatro anchos. Axe no detectó infracciones en móvil ni en escritorio. La textura de Flor sigue tenue en gris.
- [x] Probar una [corrección local de Salina](../evaluations/results/mimo-110-ajustes/salina/1.1.0/ajuste-local/index.html) de 4042 caracteres. Se oscureció el fondo de las escamas, se reforzaron los contornos y se quitaron afirmaciones ajenas al encargo. Esta edición se conserva por separado y no cuenta como resultado de MiMo.

- [x] Registrar [dos intentos de Órbita de 900 segundos y una llamada de diagnóstico](../evaluations/results/mimo-110-ajustes/orbita/1.1.0/attempts.json). Los dos primeros agotaron el plazo. La última llamada permitió hasta 1800 segundos y terminó en 283 segundos. Sólo activó el núcleo. Su respuesta de 5993 caracteres sin Markdown excede el límite por 1593 y falla el contraste de la introducción, el estado agotado y el correo. Este resultado queda fuera del protocolo original.
- [x] Preparar la [agenda local de Órbita](../evaluations/results/mimo-110-ajustes/orbita/1.1.0/ajuste-local/index.html). Conserva los dibujos y organiza las sesiones por hora en 3132 caracteres. Se quitaron la recomendación sin fundamento y los textos redundantes. Cada sesión disponible ofrece su propio enlace y se indica el foco con un contorno.
- [x] Verificar las dos copias locales. Se probaron el recorrido de teclado y el ancho a 320, 390, 768 y 1280 px. Axe no detectó infracciones a 320 ni a 1280 px. Pasaron 60 pruebas sin omisiones y los validadores de la skill. El tiempo adicional es opcional y el valor predeterminado sigue en 900 segundos.
- [x] Preparar comparaciones abiertas de [texturas de Salina](../evaluations/results/mimo-110-ajustes/texturas.html) y [horarios de Órbita](../evaluations/results/mimo-110-ajustes/horarios.html). Cada ficha compara la respuesta de MiMo con una edición local en color y gris. La revisión a ciegas del piloto original sigue separada.
- [ ] Confirmar con entregas nuevas sin edición que se respeten los 4400 caracteres, el contraste y la separación de las texturas. La [comparación estructural](../evaluations/results/mimo-110-ajustes/with-skill.json) devolvió evidencia insuficiente por la escasa variedad de bloques medibles. Una diferencia de tipografía por sí sola no demuestra diversidad.

### Tercera evaluación · 17 de diciembre

- [x] Distribuir el presupuesto de caracteres entre texto, estructura e ilustraciones antes de generar. Reforzar el contraste del motivo con su soporte y la diferenciación de estados por forma y texto.
- [x] Preparar [verificación local](../scripts/verify-110.mjs) de inventario, activación, formato, longitud, ancho, teclado y axe. El piloto mantiene los mensajes y el modelo originales. OpenCode pasó a 2.6.1 y se amplió el máximo por llamada a 1800 segundos. No se puede aislar el efecto del cambio de instrucciones.
- [x] Construir paquetes preliminares locales de la skill y el evaluador. Se verificó el contenido de los 15 y 23 archivos respectivos contra sus fuentes. La 1.0.0 sigue siendo la distribución estable.
- [x] Registrar [dos borradores y dos revisiones de MiMo gratuito](../evaluations/results/mimo-110-verificacion/README.md) sin editar las respuestas. Salina pasó de 4538 a 4144 caracteres. Órbita pasó de 5971 a 4460 tras un intento agotado y un reintento. Las dos revisiones pasan ancho, recorrido de teclado y axe. Órbita sigue incumpliendo el límite por 60 caracteres.
- [x] Probar el [comparador de detalle](../evaluations/results/mimo-110-verificacion/revision.html) al 100 %, 200 % y ajustado, en color y gris, con capturas de 320 y 1280 px. La revisión abierta permite comparar rondas y ver el efecto de comunicar los defectos al modelo.
- [x] Validar la [copia compacta local de Órbita](../evaluations/results/mimo-110-verificacion/orbita-revision/compacto/index.html) de 4349 caracteres. Con renderizado por software se obtuvieron capturas idénticas a la revisión de MiMo a 320, 390, 768 y 1280 px, con los mismos textos y destinos. Esta copia se excluye de la evaluación del modelo. Pasaron las 64 pruebas sin omisiones y los tres validadores de la skill.
- [ ] Confirmar que ambas entregas cumplan el presupuesto sin edición local. Evaluar si la revisión por el modelo conserva las diferencias percibidas y reduce errores en encargos nuevos antes de declarar estable la versión.

### Cuarta evaluación · Dirección artística y creatividad visual

- [x] Guardar la tercera evaluación en `556f3fe` y revisar la respuesta «ninguna» del piloto. Se prioriza que el visitante distinga los motivos, sus relaciones y la acción correspondiente aun sin color.
- [x] Cambiar el [núcleo de la skill](../.agents/skills/web-design-intelligence/SKILL.md) y ampliar la [guía de dirección artística](../.agents/skills/web-design-intelligence/references/art-direction.md#distinguir-la-página-antes-de-leer-la-marca). Se contrastan una escena continua y una composición organizada por los datos. Se descarta una estructura intercambiable cuando el contenido permite otra lectura más clara.
- [x] Crear dos estudios independientes del modelo. En [Salina](../evaluations/results/mimo-110-arte/salina/estudio/index.html) se comparan las tres muestras en una lámina vinculada por números a los usos y precios. En [Órbita](../evaluations/results/mimo-110-arte/orbita/estudio/index.html) los astros se sitúan sobre un recorrido junto a la hora y la disponibilidad. Ambos documentos cumplen el límite de 4400 caracteres.
- [x] Comprobar la [geometría de los estudios](../scripts/art-110.test.mjs) a 320, 390, 560, 768, 820, 821 y 1280 px con letra base al 100 % y al 150 %. En los cuatro anchos del piloto se alcanzan los correos con teclado. Axe dejó el contraste de Órbita pendiente. La menor relación calculada entre los colores de texto y sus fondos sólidos en esas zonas fue 11,75 a 1.
- [x] Repetir ambos encargos con MiMo gratuito. Los [borradores de la cuarta ronda](../evaluations/results/mimo-110-arte/README.md) excedieron el límite de 4400 caracteres. A 320 × 800 px cada uno mostraba un motivo completo de tres. Los estudios locales mostraban los tres.
- [x] Documentar las interrupciones del 17 de diciembre. La revisión de Salina recibió HTTP 429. La de Órbita agotó 1800 segundos y el siguiente intento recibió HTTP 429. Se conservaron los mensajes y el historial de cada sesión.
- [x] Completar las [dos revisiones de MiMo gratuito](../evaluations/results/mimo-110-arte/README.md#reintentos-del-18-de-diciembre-de-2026) el 18 de diciembre. Salina pasó de 4622 a 3928 caracteres y de una a tres muestras completas a 320 × 800. Órbita pasó de 5732 a 5684 caracteres y de una a dos cajas gráficas completas. Ambos resultados proceden de una crítica dirigida.
- [x] Actualizar el [comparador](../evaluations/results/mimo-110-arte/revision.html) con seis vistas y probar sus enlaces, ancho real y escala de grises a 320 y 1280 px. Se corrigió la selección del inventario en reintentos sucesivos. Pasaron 67 pruebas sin omisiones.
- [x] Resolver en las copias locales de la quinta ronda el exceso de 1284 caracteres de Órbita, el contraste sobre el fondo estrellado y los usos y pesos de Salina a 11 px. Los resultados del modelo se miden aparte.
- [x] Registrar la [valoración humana del 18 de diciembre](../evaluations/results/mimo-110-arte/revision-usuario.json). El usuario eligió **MiMo revisado** para Salina y Órbita en la comparación abierta. No especificó el motivo ni el ancho de pantalla.

### Quinta evaluación · Lectura y contraste

- [x] Guardar la cuarta evaluación en `f688b63`. Conservar los HTML elegidos como referencia. Ajustar el núcleo para reducir repeticiones, reservar superficies uniformes para el texto y separar las muestras de los datos cuando las columnas resulten demasiado estrechas.
- [x] Corregir los defectos de la cuarta ronda en copias locales. [Salina](../evaluations/results/mimo-110-lectura/salina/estudio/index.html) conserva las tres tramas y pasa los usos y pesos de 11 a 16 px en móvil. [Órbita](../evaluations/results/mimo-110-lectura/orbita/estudio/index.html) conserva los tres dibujos, elimina el fondo estrellado bajo el texto y baja de 5684 a 3115 caracteres. Salina queda en 3001. Las dos copias cumplen el presupuesto y pasan las comprobaciones de ancho, teclado y axe.
- [x] Incorporar [pruebas de lectura](../scripts/reading-110.test.mjs) a 320, 390, 759, 760 y 1280 px con letra base al 100 %, 150 % y 200 %. Se corrigió el desbordamiento de Salina a 760 px con letra al 200 %. Las mediciones de tamaño se refieren a texto visible con datos del encargo, no a una certificación general de legibilidad.

- [x] Ejecutar cuatro llamadas a MiMo gratuito desde OpenCode 2.6.1 con el mismo límite de 4400 caracteres. El [informe de lectura](../evaluations/results/mimo-110-lectura/README.md) distingue las primeras entregas de las revisiones dirigidas.
- [x] Verificar las [texturas de Salina](../evaluations/results/mimo-110-lectura/revision.html) en el navegador. La revisión de MiMo dejaba vacías las tres muestras. La [copia corregida](../evaluations/results/mimo-110-lectura/salina-revision/corregido/index.html) recupera los degradados, mantiene los datos a 16 px y ocupa 3034 caracteres. Se añadió una prueba de regresión y se actualizó el núcleo después del ensayo.
- [x] Comprobar que [Órbita revisada](../evaluations/results/mimo-110-lectura/orbita-revision/with-skill/index.html) pasó de 5814 a 4010 caracteres y superó los controles de página. La herramienta de activación no apareció en esa ejecución. Se registra como revisión de MiMo sin activación confirmada.
- [x] Probar la instrucción CSS en [Nudo](../evaluations/results/mimo-110-lectura/nudo/with-skill/index.html), un encargo inédito. MiMo activó la skill y produjo tres cubiertas con degradados distintos. Pasaron ancho, teclado y axe. Se completaron 70 pruebas sin omisiones.
- [x] Resolver el límite de longitud de Nudo sin intervención en la séptima ronda. Pasó de 5060 a 4043 caracteres en el primer intento. Órbita sigue pendiente.

### Sexta evaluación · Longitud y conservación del diseño

- [x] Guardar la quinta ronda en `b07f96f`. En el [núcleo](../.agents/skills/web-design-intelligence/SKILL.md), presupuestar el armazón, el CSS común y el coste de cada dibujo y ficha antes de repetirlos. Para tres piezas con tope de 4400 caracteres, la referencia inicial es 3200.
- [x] Conservar la respuesta completa de DeepSeek y [contar](../scripts/html-budget.mjs) sus puntos de código antes de quitar espacios o delimitadores. Si falla el formato o el límite, permitir una sola revisión con el borrador y el recuento exacto. Mantener separados los resultados de ambos intentos.

- [x] Registrar los [cuatro intentos de DeepSeek gratuito](../evaluations/results/deepseek-110/README.md#generaciones). Órbita se probó dos veces, Nudo y Salina una vez cada uno. Los cuatro terminaron con `output-limit` antes de entregar HTML. La indicación de recuento externo tampoco resolvió el bloqueo. El evaluador ya conserva las herramientas completadas antes del fallo para futuras ejecuciones.
- [x] Resolver la presentación móvil en el [estudio local de Nudo](../evaluations/results/mimo-110-lectura/nudo/estudio/index.html). Ocupa 2502 caracteres en el archivo auditado. Las tres cubiertas se ven completas a 320 × 800 y las ondas se distinguen en gris. La [auditoría](../evaluations/results/mimo-110-lectura/nudo/estudio/audit.json) verificó el enlace de pedido, el ancho y las tres tramas. El original de MiMo se conserva por separado.
- [x] Comprobar las 12 capturas y los enlaces de la ficha de lectura. Conservar los datos de Salina, Órbita y Nudo a siete anchos entre 320 y 1280 px y con letra al 100 %, 150 % y 200 %. Pasaron 73 pruebas sin omisiones.
- [x] Generar en `dist/` una segunda distribución preliminar de la skill y el evaluador. Verificar la integridad de ambos ZIP y comparar su contenido con los 15 y 23 archivos de origen, respectivamente. Las huellas figuran en el [registro local](../evaluations/results/deepseek-110/README.md#distribución-preliminar).
- [x] Comprobar [Blender 5.3 con OpenCode](blender-opencode.md) en este equipo. El servidor anunció 13 herramientas y respondió a `get_scene_info` con una cámara, una luz y una malla. Esta integración es opcional e independiente de los ZIP.

### Séptima evaluación · MiMo gratuito y contraste al enfocar

- [x] Guardar la sexta ronda en `f5c65c5`. Repetir [Nudo](../evaluations/results/mimo-110-longitud/README.md) con MiMo gratuito sin indicaciones adicionales. La primera respuesta completa ocupa 4043 caracteres. Se ven dos cubiertas completas al abrir a 320 × 800 px y se distinguen las ondas de Marea en gris.
- [x] Añadir al piloto un control de contraste con cada enlace enfocado. Detectó 4,44 a 1 en los enlaces de pedido de Nudo. La comprobación inicial de axe no detectaba este fallo.

- [x] Recibir tres primeras respuestas de MiMo gratuito con activación confirmada. Salina ocupó 4359 caracteres y Nudo 4043. Órbita ocupó 5096. Conservar el mensaje íntegro y distinguir la primera medición de cada revisión.
- [x] Revisar Nudo y Órbita. El foco de Nudo alcanzó 4,96 a 1 con 4097 caracteres. Órbita corrigió el contraste del correo en el reintento, pero usó 5187 caracteres. Mantener el [ajuste local](../evaluations/results/mimo-110-longitud/orbita/corregido/index.html) de 3040 caracteres separado de las métricas del modelo.
- [x] Crear [Salina](../evaluations/results/mimo-110-longitud/salina/codex/index.html) y [Órbita](../evaluations/results/mimo-110-longitud/orbita/codex/index.html) con Codex para comparar las mismas tareas. Ambas muestran las tres opciones completas en el primer tramo de 320 × 800 px, cumplen el límite y pasan las comprobaciones de ancho, teclado y contraste.
- [x] Sustituir la primera ficha que el usuario no pudo ver por una comparación con 16 capturas incrustadas, lectura sin JavaScript y controles de gris y tamaño real. Incluir las comparaciones móviles directamente en el informe.
- [x] Incorporar al núcleo la comprobación de enlaces sobre fondos oscuros, el contraste con foco y puntero, y la revisión del contenido visible a 320 × 800 antes de desplazarse.
- [x] Ejecutar 78 pruebas sin fallos ni omisiones y validar la skill con ambos validadores y el comprobador de integridad.
- [x] Registrar la [valoración humana de la comparación abierta](../evaluations/results/mimo-110-longitud/revision-usuario.json). Al usuario le costó más interpretar las propuestas de MiMo que las de Codex. No especificó el motivo, los anchos revisados ni los resultados por tarea.
- [ ] Verificar el núcleo actualizado en una entrega nueva de Órbita sin edición local, dentro de 4400 caracteres. Confirmar por ancho las tareas de la revisión visual antes de publicar.

Para cerrar la versión, exigir que las tareas esenciales sigan siendo posibles con teclado y en móvil. Si las dos páginas parecen intercambiables al ocultar la marca, revisar la decisión compartida antes de publicar. Una preferencia aislada sólo describe ese encargo.
