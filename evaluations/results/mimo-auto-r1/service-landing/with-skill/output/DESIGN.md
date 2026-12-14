# Registro de diseño

## Contexto

- Fecha y alcance: 14-12-2026. Landing única en español, HTML + CSS + JS sin framework (`index.html`, `styles.css`, `script.js`).
- Oferta o tema: Trazo — sesión de diagnóstico, mapa de contenido y propuesta de estructura para ordenar la información de un profesional independiente antes de crear su web.
- Público y tarea principal: consultores y pequeños estudios con contenido disperso; entender qué ofrece el servicio y llegar al contacto (`hola@trazo.example`), también desde móvil.
- Restricciones y supuestos: negocio y contacto ficticios (deben rotularse como demo), sin envíos externos, sin formulario que finja enviar, sin precios/testimonios/logos/cifras, sin fotos ni fuentes externas, tipografía del sistema y gráficos propios, funcionar desde 320 CSS px.

## Dirección

- Rasgos de identidad y relación con el contenido: el entregable es un documento con secciones y prioridades; el servicio es metódico y cercano, sin grandilocuencia.
- Concepto elegido y decisiones que lo expresan: la página se compone *como* el entregable — secciones numeradas `01–05`, reglas finas de 1px, márgenes de nota con filete de acento, numeración `a–d` en los entregables y un gráfico propio "notas dispersas → documento ordenado" que hace visible la transformación sin inventar evidencia.
- Alternativas descartadas, sólo si se evaluaron: hero con formulario de contacto (descartado por el brief: no se admite un formulario que finja enviar); retícula de tarjetas equivalentes para los tres componentes de la oferta (descartada: los tres pasos tienen distinta función y se leen mejor como esquema numerado).
- Referencias realmente consultadas: `references/art-direction.md`, `references/composition-responsive.md`, `references/content-and-assets.md`, `references/validation.md` y `assets/DESIGN.template.md` de la skill web-design-intelligence. Sin referencias externas ni capturas de terceros.

## Composición e implementación

- Orden narrativo y acción principal: aviso de demo → hero (qué es + CTA) → 01 oferta + límites → 02 para quién / no encaja → 03 entregables + diagrama → 04 proceso en 3 pasos → 05 contacto → pie oscuro con aviso de demo. Acción principal `Ir a contacto` en el hero, botón `Contacto` siempre visible en la cabecera y bloque de contacto con el correo en grande.
- Retícula y transformación móvil: contenedor `min(100% - gutter, 72rem)` con gutter 2rem (<480px) / 2.5rem / 3rem. Single column por debajo de 48em; oferta pasa de `2.5rem + contenido` a `número | título | texto` a 36em; `para quién`, `entregables` y `proceso` (3 columnas) a 48em; nav de anclas y hero a dos columnas a 60em. Bajo 25em los botones del hero y del contacto pasan a ancho completo. Sin anchos fijos; SVG en `width:100%` y `overflow-wrap: anywhere` en el correo.
- Jerarquía tipográfica: Georgia para títulos (h1 `clamp(2.15rem…3.6rem)`, títulos de sección `clamp(1.65rem…2.5rem)`), system-ui para texto (1.0625rem, `line-height 1.6`), etiquetas en versalitas de 0.75rem con `letter-spacing` para la numeración de secciones.
- Fuentes de verdad de estilos, tokens y componentes (rutas): `styles.css` (bloque `:root` con color, tipografía y medidas; componentes `.btn`, `.note`, `.mark-list`, `.section-head`, `.contact-box`).
- Estados relevantes y movimiento, si aplica: cabecera con borde/sombra al desplazar, `aria-current` en el enlace de sección activa, foco visible `2px` acento con offset, botón de copiar con `role="status"` y reversión a los 4s. Aparición por IntersectionObserver con opacidad + 14px de desplazamiento y trazado del subrayado SVG; todo se desactiva con `prefers-reduced-motion: reduce` y el contenido es visible sin JS (clase `js` añadida en `<head>`).

## Contenido y recursos

| Recurso | Procedencia | Uso / autorización | Pendientes |
|---|---|---|---|
| Texto de la oferta, proceso y contacto | `service-brief.md` (fixture del proyecto) | Copy derivado del brief, sin datos añadidos | — |
| `hola@trazo.example` | Brief (dominio reservado para demos) | Enlace `mailto:` rotulado como dirección de demostración | — |
| SVG del documento y del diagrama notas→documento | Dibujados para esta página | Recurso propio, sin dependencias externas | — |
| Tipografías | Pila del sistema (Georgia + system-ui) | Sin descargas ni permisos externos | — |

## Evidencia

| Check | Ruta y estado | Método / entorno / fecha | Resultado | Evidencia | Límite |
|---|---|---|---|---|---|
| Recorrido HTML estático y recursividad de enlaces internos | `index.html` | Inspección de anclas `#oferta`, `#para-quien`, `#entregables`, `#proceso`, `#contacto` | pendiente | — | — |
| Anchura 320/390/768/1440 sin desbordamiento | `index.html` | pendiente | pendiente | — | — |
| Accesibilidad y contraste | `index.html` | pendiente | pendiente | — | — |

Resultados: aprobado, fallido, no ejecutado o no aplicable con motivo.

## Continuidad

- Decisiones que deben preservarse: aviso de demo arriba y en el pie; correo rotulado como dirección de demostración; ningún formulario ni mensaje de "envío correcto"; sin precios, testimonios, clientes ni cifras; sin fuentes externas.
- Bloqueos y pendientes: verificar ejecución en navegador y capturas.
- Próxima comprobación útil: recorrer la tarea principal (entender la oferta → llegar a contacto) en 320 y 1440 px, y revisar foco por teclado.
