# Registro de diseño — Trazo (demo)

## Contexto

- Fecha y alcance: 2026-12-12. Landing nueva de una sola página (modo «Diseño» de la skill web-design-intelligence), a partir de `service-brief.md`.
- Oferta o tema: Trazo, servicio ficticio de demostración que ordena la información de un servicio antes de crear una web (sesión de diagnóstico, mapa de contenido y propuesta de estructura).
- Público y tarea principal: consultores y pequeños estudios con contenido disperso. Tarea: entender la oferta y llegar al contacto desde el móvil.
- Restricciones y supuestos: negocio y contacto ficticios rotulados como demo; sin envíos externos ni formulario; sin precios, testimonios, logos ni estadísticas; sin prometer desarrollo ni conversiones; sin fotos ni fuentes externas; tipografía del sistema; HTML/CSS/JS sin framework; funcional desde 320 CSS px. Supuesto reversible: demo interactiva del tipo de documento entregable (el mapa), marcada como ejemplo.

## Dirección

- Rasgos de identidad y relación con el contenido: servicio abstracto y metódico, sin evidencia fotográfica; el «producto» es orden documental.
- Concepto elegido y decisiones que lo expresan: «el orden se muestra, no se promete». La página se compone como un documento/mapa: secciones numeradas (01–06), tarjeta-documento con el ejemplo de mapa y sus prioridades, línea de proceso paso a paso. Color papel/tinta con azul de acción y marcador amarillo para «demo» y énfasis. Sin degradados hero ni promesas grandilocuentes: tono claro, cercano y metódico.
- Alternativas descartadas: hero con foto de stock (no hay fotos ni autorizaciones) y formulario de contacto (el brief lo prohíbe expresamente).
- Referencias realmente consultadas y principio adaptado: referencias internas de la skill — `art-direction.md` (servicio abstracto sin imágenes propias → mostrar proceso/ejemplo verificable), `composition-responsive.md` (orden por preguntas del visitante, muestreo 320/390/768/1440, no tapar anclas con el header fijo) y `validation.md` (tabla de evidencia, estados aprobado/fallido/no ejecutado). Sin referencias externas de sitios.

## Composición e implementación

- Orden narrativo y acción principal: oferta (hero con CTA a contacto) → para quién → entregables + ejemplo interactivo del mapa → proceso → límites honestos de la demo + FAQ → contacto (`hola@trazo.example`, demo) → footer. Banner de demo visible al inicio.
- Retícula y transformación móvil: contenedor fluido `min(100% - 2.5rem, 70rem)`; hero y dos columnas colapsan a una columna ≤54rem; entregables 3 columnas → 1; proceso con línea vertical. En móvil (≤48rem): menú con botón (solo se colapsa si hay JS) y CTA fija inferior «Ir a contacto» que se oculta al llegar a `#contacto`; `scroll-margin-top` en secciones para que el header fijo no tape los destinos.
- Jerarquía tipográfica: roles fluidos con `clamp()` en h1/h2; cuerpo 1rem/1.6; énfasis con marcador en «antes».
- Fuentes de verdad de estilos, tokens y componentes (rutas): `styles.css` (variables `--paper`, `--ink`, `--accent`, `--marker`, `--line`, `--radius`) y `index.html`. `script.js`: menú móvil accesible (`aria-expanded`), ejemplo del mapa por pestañas (con contenido por defecto sin JS), copiar dirección demo con `aria-live`, enlace de sección actual, ocultación de la CTA fija y revelado progresivo ( desactivado con `prefers-reduced-motion` y sin JS).
- Estados relevantes y movimiento, si aplica: menú abierto/cerrado, FAQ `<details>` nativo, pestañas del mapa, foco visible, hover, `is-current` en navegación, CTA fija oculta en contacto. Movimiento mínimo (revelado por scroll), desactivado con reduced-motion.

## Contenido y recursos

| Recurso | Procedencia | Uso / autorización | Pendientes |
|---|---|---|---|
| Textos de oferta, proceso y contacto | `service-brief.md` (fixture) | Demo ficticia, rotulado en la página | Sustituir por contenido real si el negocio dejara de ser demo |
| Marca «Trazo» y gráfico de trazo | SVG propio en `index.html` | Propio, sin terceros | — |
| Tipografía | Sistema (`system-ui`…) | Sin descarga externa | Confirmar licencia/marca real en producción |
| Dirección `hola@trazo.example` | Brief (`.example` reservado) | Solo `mailto:`, sin formulario ni envíos | Dirección real queda fuera de esta demo |

## Evidencia

Método: `node evidence/verify.mjs` con Microsoft Edge headless del sistema vía Playwright (caché npx), 2026-12-12. Salida: `evidence/results.json` y capturas en `evidence/`. Revisión visual manual de las capturas por el agente (jerarquía, legibilidad, demo visible, contacto alcanzable).

| Check | Ruta y estado | Método / entorno | Resultado | Evidencia | Límite |
|---|---|---|---|---|---|
| Sin overflow horizontal | Inicio, 320/390/768/1440 px | Edge headless, script | aprobado | `results.json` (diff=0px en los 4 anchos) | Solo esos 4 anchos |
| Estructura es, sin `<form>`, demo rotulada, `mailto:` demo | Todo el documento | Script (DOM) | aprobado | `results.json` | No prueba entrega de correo (no debe llegar a ningún sitio) |
| Menú móvil abre/cierra y no tapa el destino | `#proceso` a 390 px | Script (clic real) | aprobado | `mobile-390-menu-open.png` | Un destino probado |
| Ejemplo interactivo del mapa | `#entregables` | Script (clic en pestaña) | aprobado | `tablet-768-entregables.png`, `results.json` | Interacción de demo, sin backend |
| FAQ `<details>` | `#preguntas` | Script | aprobado | `results.json` | — |
| Copiar dirección con feedback `aria-live` | `#contacto` | Script (permisos clipboard) | aprobado | `mobile-390-contacto.png` | Clipboard simulado con permisos del contexto de prueba |
| CTA fija móvil → `#contacto` y se oculta al llegar | Inicio → contacto | Script (clic real) | aprobado | `mobile-390-contacto.png` | Solo ≤48rem |
| Primer Tab = enlace de salto | Carga inicial | Script (teclado) | aprobado | `results.json` | Recorrido completo de teclado no ejecutado |
| `prefers-reduced-motion` sin animación y contenido visible | `#entregables` | Contexto emulado | aprobado | `results.json` (opacity=1) | — |
| Sin JavaScript: navegación y contenido visibles | 390 px | Contexto sin JS | aprobado | `mobile-390-nojs.png` | — |
| Errores de consola/pageerror | Rutas recorridas | Script | aprobado (ninguno) | `results.json` | Solo las rutas ejercitadas |
| Capturas desktop/tablet/móvil | Inicio, entregables, contacto | Captura + revisión manual | aprobado | `desktop-1440-top.png`, `tablet-768-entregables.png`, `mobile-320-top.png`, `mobile-390-top.png` | Una captura no demuestra conformidad WCAG |

## Continuidad

- Decisiones que deben preservarse: rotulación demo en banner, marca y contacto; sin formulario que finja envíos; sin precios/testimonios/estadísticas ni promesas de conversión; CTA a contacto alcanzable en móvil; tokens en `styles.css`.
- Bloqueos y pendientes: ningún bloqueo. Pendiente fuera de alcance: revisión humana visual final, recorrido completo de teclado/lector de pantalla y cualquier dato real de negocio (precios, contacto real, desarrollo web).
- Próxima comprobación útil: si se sale de la demo, repetir `node evidence/verify.mjs` tras sustituir contacto y contenidos, y añadir prueba de envío real solo en entorno autorizado.
