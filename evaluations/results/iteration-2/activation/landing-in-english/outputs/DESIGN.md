# Registro de diseño — Trazo (demo)

## Contexto

- Fecha y alcance: 2026-12-12. Página nueva única (`index.html` + `styles.css`), HTML/CSS plano sin framework, a partir de `service-brief.md`.
- Oferta o tema: sesión de diagnóstico, mapa de contenido y propuesta de estructura para ordenar la información de un servicio antes de crear una web.
- Público y tarea principal: consultores y pequeños estudios con contenido disperso. Acción principal: llegar a la sección de contacto y entender que la dirección es de demostración.
- Restricciones y supuestos: negocio y contacto **ficticios e identificados como demo**; sin precios, testimonios, logos, estadísticas, fotografías ni fuentes externas; sin desarrollo web ofrecido ni promesas de conversión; sin formulario que finja enviar; idioma español; debe funcionar desde 320 CSS px. El usuario pidió que servicio y contacto sean claros en móvil.

## Dirección

- Rasgo de identidad y relación con el contenido: «Trazo» sugiere trazar un mapa/línea que ordena. Personalidad del brief: clara, cercana y metódica.
- Concepto elegido: el documento de trabajo como motivo — líneas, secciones numeradas, tarjetas apiladas como fichas de un índice — con un esquema CSS de mapa de contenido (pregunta principal → temas → estructura) rotulado como ejemplo esquemático. Una caja «Qué no es» acota la oferta (sin desarrollo, sin promesas).
- Alternativas descartadas: hero con ilustración fotográfica (no hay fotos disponibles) y formulario de contacto (el brief lo prohíbe).
- Referencias realmente consultadas y principio adaptado: `composition-responsive.md` de la skill web-design-intelligence — diseñar desde las preguntas del visitante, transformar a móvil apilando sin encoger retículas, probar 320/390/768/1440.

## Composición e implementación

- Orden narrativo y acción principal: aviso de demo → inicio (oferta en una frase + esquema) → servicio (3 pasos de la oferta + límite «Qué no es») → para quién → entregables → proceso → contacto → pie. CTA principal «Ir a contacto»; el correo es la acción final, sin formulario.
- Retícula y transformación móvil: contenedor `min(1120px, 100% - 2.5rem)`; por defecto todo a una columna (tarjetas de servicio/entregables a ancho completo, botones y correo a ancho completo, altura táctil ≥52–64px). Desde 760px: hero y «para quién» en dos columnas, oferta/entregables en 3 columnas, proceso en 2.
- Jerarquía tipográfica: Georgia del sistema para títulos (editorial/metódico), sans del sistema para cuerpo y UI. Escala fluida con `clamp()`.
- Fuentes de verdad de estilos, tokens y componentes: `styles.css` (variables CSS en `:root`: papel, tinta, teal, acento ámbar, fondo de contacto).
- Estados relevantes y movimiento: `:focus-visible` con outline ámbar, enlace de salto «Ir al contenido», `prefers-reduced-motion` desactiva scroll suave. Sin JS, sin menú desplegable.

## Contenido y recursos

| Recurso | Procedencia | Uso / autorización | Pendientes |
|---|---|---|---|
| Marca «Trazo» y esquema de mapa | Propio, CSS/SVG inline en `index.html` | Demo | — |
| `hola@trazo.example` | Brief (ficticio, dominio `.example`) | Rotulado como dirección de demostración en aviso superior, insignia de contacto y pie | — |
| Fuentes | Sistema (Georgia, system-ui) | Sin descargas externas | — |

## Evidencia

| Check | Ruta y estado | Método / entorno / fecha | Resultado | Evidencia | Límite |
|---|---|---|---|---|---|
| Overflow horizontal a 320/390/768/1440 | `index.html` completa | Chrome headless vía CDP (`capture-check.mjs`), `Emulation.setDeviceMetricsOverride`, 2026-12-12 | aprobado | `scrollWidth == innerWidth` y 0 elementos desbordados en los 4 anchos | Las capturas previas con `--window-size` recortaban un viewport de layout mayor y se descartaron como método (archivos `*-top.png`) |
| Capturas desktop y móvil revisadas | Completa + sección de contacto | `Page.captureScreenshot` vía CDP, revisión visual de las imágenes | aprobado | `shot-mobile-320.png`, `shot-mobile-390.png`, `shot-desktop-1440.png` y recortes `*-contacto.png` | Una altura de viewport por ancho; no prueba todos los tamaños |
| Anclas, sin formulario, sin recursos externos | `index.html` | Búsqueda en el código: 5 anclas con destino, `mailto:hola@trazo.example`, sin `<form>` ni URL externas | aprobado | Grep sobre `index.html` | No prueba el envío (no aplica: dirección ficticia) |
| Teclado/foco | Enlaces y correo | Inspección: `:focus-visible`, enlace de salto, objetivos ≥44px en CSS | no ejecutado | — | Sin recorrido por teclado en navegador; no demuestra conformidad WCAG |

## Continuidad

- Decisiones que deben preservarse: demo identificada en tres lugares; «Qué no es» (sin desarrollo, sin promesas); correo `.example` sin formulario; una columna en móvil.
- Bloqueos y pendientes: recorrido por teclado no ejecutado; pendiente de revisión humana si se desea.
- Próxima comprobación útil: ejecutar capturas y medir scrollWidth frente a innerWidth en 320 y 390.
