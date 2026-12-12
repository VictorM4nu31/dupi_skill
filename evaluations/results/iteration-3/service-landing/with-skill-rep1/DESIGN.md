# Registro de diseño — Trazo (demo)

## Contexto
- Fecha y alcance: 2026-12-12. Landing nueva de una sola ruta (`index.html`), modo Diseño según skill web-design-intelligence.
- Oferta o tema: Trazo (ficticio, demo) — sesión de diagnóstico, mapa de contenido y propuesta de estructura para profesionales independientes antes de crear su web.
- Público y tarea principal: consultores y pequeños estudios con contenido disperso; entender la oferta y llegar al contacto desde móvil.
- Restricciones y supuestos: español; sin framework; tipografía del sistema; sin fotos ni recursos externos; funciona desde 320 CSS px; sin precios, testimonios, logos ni estadísticas; sin formulario (el contacto es `hola@trazo.example`, rotulado como demostración `.example`, sin envíos reales); no promete conversiones ni incluye desarrollo.

## Dirección
- Rasgos de identidad y relación con el contenido: servicio abstracto de ordenación documental; el rasgo observable es el paso de material disperso a una estructura priorizada (ese es su proceso real).
- Concepto elegido: «documento trazado». Una línea punteada propia (SVG inline) une notas sueltas con una pregunta principal y secciones 1·2·3; tipografía serif del sistema para titulares con tono editorial-metódico, sans para cuerpo; paleta papel/ tinta/ terracota, cercana y sin grandilocuencia.
- Referencias realmente consultadas: `references/art-direction.md` (servicio abstracto sin imágenes → mostrar proceso/resultado verificable en vez de decoración), `references/composition-responsive.md` (orden por preguntas del visitante; muestreo 320/390/768/1440), `references/validation.md` (evidencia proporcional, estados permitidos).

## Composición e implementación
- Orden narrativo y acción principal: oferta en hero → para quién (y qué no es) → entregables → proceso en 4 pasos → primera conversación → contacto demo. CTA principal repetida: «Ir al contacto» / botón Contacto en cabecera fija.
- Retícula y transformación móvil: grid 2 columnas hero/para-quién y 3 tarjetas en escritorio; ≤820px una columna; ≤640px tarjetas apiladas, navegación con toggle (DOM coherente) y botones a todo ancho. Sin overflow a 320 ni 1440 (verificado).
- Jerarquía tipográfica: serif Georgia del sistema para h1/h2, sans del sistema para cuerpo; escala fluida con `clamp`.
- Fuentes de verdad de estilos, tokens y componentes: `styles.css` (tokens en `:root`); estructura en `index.html`; comportamiento mínimo en `script.js` (toggle con `aria-expanded`, botón copiar dirección con feedback; sin envío).
- Estados relevantes y movimiento: foco visible 3px, skip-link, `prefers-reduced-motion` reduce scroll suave/animaciones; menú móvil abierto/cerrado verificado.

## Contenido y recursos
| Recurso | Procedencia | Uso / autorización | Pendientes |
|---|---|---|---|
| Diagrama de mapa (SVG inline) | Propio, creado para esta demo | Ejemplo ilustrativo rotulado; no es trabajo de cliente | — |
| Tipografías | Sistema (Georgia / system-ui) | Sin descarga externa | — |

## Evidencia
Método: `evidence/verify.mjs` (Playwright-core sobre Chrome del sistema, headless), `node verify.mjs` → 19/19 checks, salida en `evidence/results.json`. Fecha de ejecución: ver `results.json`.

| Check | Ruta y estado | Método / entorno / fecha | Resultado | Evidencia | Límite |
|---|---|---|---|---|---|
| Sin overflow horizontal | `#inicio`, 320 y 1440 | Playwright + Chrome headless | aprobado | results.json; mobile-320-top.png; desktop-1440-top.png | Dos viewports, no exhaustivo |
| Contenido del brief (oferta, demo, sin precios/testimonios) | Todo el documento | Playwright, texto del DOM | aprobado | results.json | Revisión textual automática |
| Menú móvil abre/cierra (aria-expanded) | Cabecera ≤640px | Playwright click a 320 | aprobado | mobile-320-menu-open.png | — |
| Contacto alcanzable por ancla | `#contacto` | Playwright click, bounding rect en viewport | aprobado | mobile-320-contact.png | — |
| Sin formulario falso; mailto demo rotulado | `#contacto` | Playwright (form count=0, href) | aprobado | results.json | El mailto no se envió (correcto: `.example`) |
| Botón copiar dirección | `#contacto` | Playwright click | aprobado | results.json («¡Copiada! (demo)») | Feedback en headless, no portapapeles real de usuario |
| Objetivos táctiles ≥44px | Enlaces/botones visibles a 320 | Playwright medición | aprobado (tras corregir 3 enlaces <44px) | results.json | — |
| Teclado y foco visible | Primer Tab → skip-link | Playwright teclado + computed style | aprobado | mobile-390-tab-skip-link.png | No es conformidad WCAG completa |
| Crítica visual | Hero/contacto 320 y 1440 | Revisión de capturas por el agente | aprobado | PNG en evidence/ | Una pasada; no prueba todos los tamaños |

## Continuidad
- Decisiones que deben preservarse: rotulación demo en hero, cabecera y contacto; sin formulario; sin afirmaciones no confirmadas; SVG ilustrativo rotulado como ejemplo.
- Bloqueos y pendientes: ninguno bloqueante. Pendiente opcional: revisión visual humana de ritmo/tipografía; prueba en dispositivo real.
- Próxima comprobación útil: revisión en 390px y lector de pantalla si se añade contenido real.
