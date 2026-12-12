# Registro de diseño

## Contexto

- Fecha y alcance: 2026-12-12. Modo Diseño: sitio nuevo (portafolio de una página) en `index.html` + `styles.css` + `script.js`, HTML/CSS/JS sin framework, sin fuentes remotas.
- Oferta o tema: portafolio de demostración de Mara Vidal, diseñadora editorial para editoriales pequeñas y organizaciones culturales.
- Público y tarea principal: visitante de una editorial pequeña que debe elegir un proyecto, entender el rol de Mara (y lo que no hizo) y llegar al contacto demo.
- Restricciones y supuestos: persona y proyectos ficticios; sin premios ni métricas comerciales; sin imágenes finales (diagramas tipográficos identificados como representación del proceso); el correo `mara@portfolio.example` es demo (`.example`, no envía); contenido en español, navegación por teclado y lectura móvil. Brief: `portfolio-brief.md`.

## Dirección

- Rasgos de identidad y relación con el contenido: textos largos y desiguales, separación de capas (narración/citas/notas), fichas de longitudes variables; personalidad precisa, curiosa y sobria.
- Concepto elegido y decisiones que lo expresan: «la página como sistema». Rasgo → decisión → efecto: capas de lectura separadas → composición-diagrama con regla manuscrita, columnas y cajas de rol «sí hizo / no hizo» junto a cada caso → la contribución se entiende antes del contacto. Sobriedad sin forzarlo a minimalismo: papel cálido, tinta, acento óxido, serif de sistema, layouts variados por pregunta (no tarjetas repetidas).
- Alternativas descartadas: galería fotográfica fingida (descartada por el brief: no hay imágenes finales) y hero mínimo genérico (ocultaría los casos, que son la tarea principal).
- Referencias realmente consultadas y principio adaptado: referencias internas de la skill `web-design-intelligence` — `art-direction.md` (relacionar problema, rol, decisiones y resultado; no inventar métricas ni atribuir trabajo ajeno) y `composition-responsive.md` (orden por preguntas del visitante, DOM coherente con teclado, transformación móvil). Sin referencias externas de sitios.

## Composición e implementación

- Orden narrativo y acción principal: aviso demo + oferta → presentación con «sí/no es mi trabajo» → índice de casos enlazados → Caso 1 y Caso 2 en detalle (problema → decisión → resultado documentado + caja de rol) → método → contacto demo. Acción principal: elegir un caso y entender el rol antes de contactar.
- Retícula y transformación móvil: contenedor fluido `min(72rem, 100% − 2.5rem)`; columnas a 1 en móvil y 2 en ≥48rem/56rem según bloque; la caja de rol deja de ser sticky en móvil; posible desplazamiento = ninguno (sin overflow oculto global).
- Jerarquía tipográfica: serif del sistema (`Iowan Old Style`, Palatino, Georgia, Times) para titulares y cuerpo; sans del sistema para rótulos, navegación y botones. Escala fluida con `clamp()`.
- Fuentes de verdad de estilos, tokens y componentes (rutas): tokens y componentes en `styles.css` (`:root`); estructura y contenido en `index.html`; interacción en `script.js`.
- Estados relevantes y movimiento: foco visible fuerte (`:focus-visible`), enlace de salto al contenido, botones de capas con `aria-pressed` + `aria-live`, `aria-current` en la navegación al hacer scroll, `scroll-margin-top` para anclas bajo la cabecera sticky. Movimiento solo si `prefers-reduced-motion: no-preference`; con `reduce`, transiciones/anims desactivadas. Sin JS, todo el contenido permanece visible.

## Contenido y recursos

| Recurso | Procedencia | Uso / autorización | Pendientes |
|---|---|---|---|
| Textos de casos (roles, decisiones, resultados) | `portfolio-brief.md` | Demo; sin métricas ni premios inventados | Revisión editorial humana fuera de alcance |
| Diagrama Caso 1 y fichas Caso 2 | Composición tipográfica propia en HTML/CSS | Identificados en el pie como «Representación del proceso»; no son fotos de entregas | Sustituir por ejemplos reales solo si existieran con autorización |
| Fuentes | Pilas de sistema locales | Sin fuentes remotas (brief) | No aplica |
| Correo de contacto | `portfolio-brief.md` (`.example`) | Etiquetado como demo; el enlace `mailto:` no envía por sí solo | No publicar ni usar en producción |

## Evidencia

| Check | Ruta y estado | Método / entorno / fecha | Resultado | Evidencia | Límite |
|---|---|---|---|---|---|
| Enlaces internos a ids existentes, ids duplicados, referencias externas | `index.html` completa | Script Python (`HTMLParser`) local, 2026-12-12 | aprobado | 14 anclas, 0 destinos ausentes, 0 ids duplicados, 0 referencias `http(s)://` o `//` | No sustituye navegación real en navegador |
| Sintaxis JavaScript | `script.js` | `node --check script.js` | aprobado | Salida 0, sin errores | No ejecuta la lógica de botones ni el observer |
| Apariencia escritorio | Inicio, 1440×1100 | Edge headless `--screenshot`, captura revisada | aprobado | Jerarquía, aviso demo y CTA legibles; sin desborde visible | Solo primer viewport y estado inicial |
| Apariencia móvil | Inicio, ventana pedida 390×844 | Edge headless `--screenshot` + diagnóstico JS en el DOM | aprobado con límite | `innerWidth=496` (mínimo de ventana de Edge), `scrollWidth=481`, sin overflow a ese ancho; la captura a 390 recorta por el artefacto de Edge, no por la página | No es una revisión a 390 CSS px reales ni a 320 px |
| Recorrido manual con teclado y pulsación de botones de capa | Todas las secciones | — | no ejecutado | Controles nativos (`<a>`, `<button>`) con foco visible definido en CSS | Pendiente de navegador con interacción; no se afirma recorrido realizado |
| Conformidad WCAG completa | Sitio completo | — | no ejecutado | Solo criterios puntuales aplicados (salto, focos, etiquetas, `aria-live`/`aria-pressed`) | Sin auditoría; no se declara conformidad |

## Continuidad

- Decisiones que deben preservarse: etiquetado demo visible; separación «sí hizo / no hizo» en cada caso; resultados limitados a lo documentado (maqueta de 32 páginas; seis tipos de ficha) sin porcentajes; diagramas identificados como representación; navegación por teclado y orden DOM = orden de lectura.
- Bloqueos y pendientes: se revisaron capturas headless de escritorio y un ancho móvil efectivo de 496 CSS px (ver Evidencia); quedan pendientes el recorrido manual con teclado, la pulsación de los botones de capa en navegador y la revisión a 320/390 CSS px reales. La conformidad WCAG completa no se afirma: solo se aplicaron criterios puntuales (foco, etiquetas, contraste de texto principal) sin auditoría certificada.
- Próxima comprobación útil: abrir `index.html` en un navegador con interacción a 320/390/768/1440 CSS px, recorrer con Tab (salto, navegación, botones de capa) y revisar capturas.
