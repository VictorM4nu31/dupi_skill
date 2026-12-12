# Registro de diseño — Mara Vidal (portafolio de demostración)

## Contexto

- Fecha y alcance: 2026-12-12. Modo **Diseño** (sitio nuevo, una página).
- Oferta o tema: portafolio de demostración de Mara Vidal, diseñadora editorial
  (persona y proyectos ficticios; no publicar ni enviar mensajes).
- Público y tarea principal: editoriales pequeñas y organizaciones culturales que
  visitan para **elegir un proyecto, comprender el rol de Mara y llegar al contacto**.
- Restricciones y supuestos: HTML/CSS/JS sin framework, sin fuentes remotas,
  contenido en español, navegación por teclado, lectura móvil. Sin premios ni
  métricas comerciales. Sin imágenes finales: diagramas tipográficos propios
  identificados como representaciones del proceso. Contacto
  `mara@portfolio.example` indicado como demo (enlace `mailto:` sin envío real;
  no hay formulario).

## Dirección

- Rasgos de identidad: precisión, curiosidad sobria; el contenido central son
  textos largos y fichas desiguales.
- Concepto elegido: **la página como pliego editorial** — folio numerado por
  sección, líneas de registro, notas al margen y composiciones tipográficas que
  representan el proceso. Rasgo → decisión → efecto: textos largos y desiguales →
  zonas estables visibles en diagramas interactivos → el visitante entiende la
  contribución de Mara antes de contactar.
- Alternativas descartadas: galería de «imágenes de proyectos» (fingiría entregas
  reales que no existen) y hero con lista de servicios genérica (no mostraría el rol).
- Referencias realmente consultadas: referencias internas de la skill
  `web-design-intelligence` (`art-direction.md`, `composition-responsive.md`,
  `validation.md`). Sin referencias externas visuales.

## Composición e implementación

- Orden narrativo y acción principal: presentación con caja «Mi contribución, en una
  frase» → índice de proyectos con rol → Caso 01 → Caso 02 → método → contacto.
  Cada caso se estructura: problema / mi rol (destacado) / lo que no hice /
  decisión / resultado documentado (demo).
- Retícula y transformación móvil: contenedor 68rem; móvil ≤44rem apila hero,
  fichas de caso, método y el pliego representación. Orden DOM = orden de lectura.
- Jerarquía tipográfica: serif del sistema (Palatino/Georgia) para títulos,
  sans del sistema para cuerpo. Sin fuentes remotas.
- Fuentes de verdad de estilos: tokens CSS en `:root` de `styles.css`
  (fondo papel, tinta, acento óxido #9c3a18, verde #155e50, línea, foco).
- Estados relevantes: foco visible 3px en todo elemento interactivo; skip link;
  pestañas de fichas con ←/→/Inicio/Fin (patrón tabs, roving tabindex); botones de
  capa con `aria-pressed`; navegación con `aria-current` por sección; movimiento
  reducido respetado (`prefers-reduced-motion` apaga smooth scroll y transiciones).
  Sin JS, las seis fichas quedan visibles (`<noscript>`).

## Contenido y recursos

| Recurso | Procedencia | Uso / autorización | Pendientes |
|---|---|---|---|
| Textos de casos | `portfolio-brief.md` (sintético) | Demo ficticia declarada en la página | Ninguno |
| Diagramas (pliego, fichas) | Composición tipográfica propia en HTML/CSS | Etiquetados «Representación del proceso» | Ninguno |
| Fuentes | Pilas del sistema | Sin descargas | Ninguno |

## Evidencia

Método: Chrome del sistema vía `puppeteer-core` (instalado solo en
`evidence/verify/`). Script: `evidence/verify/verify.mjs`; resultados:
`evidence/verify/results.json`; logs: `evidence/verify/run1.log` (2 fallos de
overflow tras el primer run) y `run2.log` (0 fallos tras corregir la causa:
`white-space: nowrap` en `.index-role`, corregido con `min-width: 0` y sin nowrap).
Capturas revisadas visualmente el 2026-12-12:
`evidence/screenshots/01-desktop-hero.png`, `02-desktop-caso1.png`,
`03-desktop-caso2.png`, `04-desktop-contacto.png`, `05-mobile-hero.png`,
`06-mobile-caso1.png`, `07-mobile320-hero.png`.

| Check | Ruta y estado | Método / entorno / fecha | Resultado | Evidencia | Límite |
|---|---|---|---|---|---|
| Contenido del brief (casos, roles, resultados sin inventar) | `/` completo | innerText en Chrome headless, 2026-12-12 | aprobado | `results.json`, run2.log | No valida redacción editorial fina |
| Sin recursos remotos | `/` | Revisión de `[src]/[href]`, 2026-12-12 | aprobado | run2.log (`[]`) | — |
| Skip link y orden de foco | `/` | Tab/Enter reales por teclado, 2026-12-12 | aprobado | run2.log (foco 3px solid en la secuencia) | No probado con lector de pantalla |
| Botones de capa (Caso 01) | `/#cuaderno` | Enter sobre «Citas»: capa oculta y `aria-pressed=false`, 2026-12-12 | aprobado | run2.log | — |
| Pestañas de fichas (Caso 02) | `/#archivo` | ArrowRight/End/Home por teclado, 2026-12-12 | aprobado | run2.log | — |
| Contraste de tokens | `/` | Cálculo WCAG de ratios desde `styles.css`, 2026-12-12 | aprobado | run2.log: texto/papel 14.35:1, acento 8.28:1, teal 6.84:1, botones ≥6.93:1 | No es conformidad WCAG completa |
| Reflow sin overflow horizontal | `/` a 320/390/768 px | Medición scrollWidth vs clientWidth, 2026-12-12 | aprobado tras corrección | run1.log (fallo) → run2.log (pasa) | Otros anchos no medidos |
| Sin JS | `/` | JS desactivado, 2026-12-12 | aprobado | run2.log (6 paneles visibles) | — |
| Apariencia desktop/móvil | `/`, `/#cuaderno`, `/#archivo`, `/#contacto` | Capturas revisadas visualmente, 2026-12-12 | aprobado | `evidence/screenshots/*.png` | Una pasada visual; sin revisión con usuarios |
| Lector de pantalla / conformidad WCAG | `/` | — | no ejecutado | — | Pendiente de revisión manual con SR real |
| Lighthouse / rendimiento de campo | `/` | — | no ejecutado | — | Sin presupuesto de rendimiento en el brief |

## Continuidad

- Decisiones que deben preservarse: rol explícito y acotado («lo que no hice») en
  cada caso; resultados limitados a lo documentado en la demo (32 páginas, seis
  tipos de ficha) sin métricas ni premios; diagramas etiquetados como
  representaciones; contacto solo como correo demo.
- Bloqueos y pendientes: revisión con lector de pantalla real y con teclado en
  navegador distinto de Chrome; si el correo dejara de ser demo, sustituir el
  `mailto:` por el canal real acordado con la persona titular.
- Próxima comprobación útil: recorrido completo solo con teclado de índice →
  caso 1 → caso 2 → contacto en 390 px, y pasada con lector de pantalla.
