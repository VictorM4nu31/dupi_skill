# 1.1 · Creatividad visual y dirección artística avanzada

En desarrollo desde el 16 de diciembre de 2026. La última distribución estable es la 1.0.0. Una casilla marcada indica trabajo comprobado, no una preferencia estética demostrada.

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
- [ ] Revisar a ciegas a 320 y 1280 px. Registrar qué se entiende primero, si se completa la tarea y qué rasgo distingue cada sector. Admitir empate y documentar defectos por separado.
- [ ] Corregir regresiones, repetir las pruebas afectadas y empaquetar la versión estable con su registro de distribución.

### Bitácora del piloto

- [x] Salina. Ambas versiones activaron la skill y produjeron HTML. La 1.0 excedió el límite por 69 caracteres y falló el contraste del título del pie. La 1.1 quedó en 4394 caracteres y pasó axe en ambos anchos. Las dos incluyen las tres texturas y permiten llegar al pedido con teclado.
- [x] Conservar el [primer intento de Órbita en la 1.1](../evaluations/results/mimo-110/orbita/1.1.0/attempts.json). Activó la skill, pero agotó los 900 segundos sin entregar HTML.
- [x] Órbita. La 1.0 entregó 4253 caracteres. El reintento de la 1.1 distinguió la sesión agotada con texto y trama, pero usó 7631 caracteres y envolvió el HTML en Markdown.
- [x] Corregir la detección de títulos en cabeceras externas a main y volver a medir los cuatro originales. Pasaron las 56 pruebas. El [informe técnico](../evaluations/results/mimo-110/README.md) documenta la comparación, el contraste y los recorridos de teclado.
- [ ] Reforzar el límite de salida y la legibilidad de las texturas claras. Comprobar los ajustes con nuevas entregas sin sustituir los originales.

Para cerrar la versión, exigir que las tareas esenciales sigan siendo posibles con teclado y en móvil. Si las dos páginas parecen intercambiables al ocultar la marca, revisar la decisión compartida antes de publicar. Una preferencia aislada sólo describe ese encargo.
