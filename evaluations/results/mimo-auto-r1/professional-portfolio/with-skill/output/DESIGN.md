# Registro de diseño — Portafolio de demostración (Mara Vidal)

## Contexto

- Fecha y alcance: 2026-12-14 · sitio nuevo de una página (`index.html`, `styles.css`, `script.js`), sin framework.
- Oferta o tema: portafolio de Mara Vidal, diseñadora editorial para editoriales pequeñas y organizaciones culturales.
- Público y tarea principal: una persona que evalúa a Mara elige uno de los dos proyectos, entiende su rol y llega al contacto.
- Restricciones del brief (respetadas): contenido en español; navegación por teclado; lectura móvil; sin fuentes remotas; sin premios ni métricas comerciales; sin imágenes finales — sólo diagramas y composiciones tipográficas identificadas como representación del proceso; dirección `mara@portfolio.example` indicada como demo; el sitio debe identificarse como demostración y no enviar mensajes.
- Supuestos reversibles: los títulos de bloque de cada caso (Problema / Decisión / Resultado) y los nombres de las seis variantes de ficha son etiquetas descriptivas de la demostración, no datos del cliente.

## Dirección

- Rasgos de identidad y relación con el contenido: el contenido son publicaciones con capas separadas (narración, citas, notas) y fichas con campos de longitud variable; la persona es precisa, curiosa y sobria, sin exigencia de minimalismo.
- Concepto elegido: **cuaderno de trabajo editorial**. Papel cálido (`--papel` #f5f2ea), tinta casi negra, un solo acento de lápiz azul (`--acento` #1f4e79) para anotaciones y estado activo, y ocre (`--ocre` #7a5c17) reservado a la capa "notas" de los diagramas. Serif del sistema para la lectura, sans del sistema para etiquetas, navegación y fichas.
- Decisiones que lo expresan: retícula de tres franjas (columna de lectura medida, ficha lateral de rol/evidencia, figura ancha); reglas de 2 px que separan casos y pasos, como cortes de cuaderno; etiquetas en versalitas sans como anotaciones marginales.
- Alternativas descartadas, sólo si se evaluaron: (a) hero fotográfico — descartado porque el brief prohíbe fingir fotografías de entregables; (b) retícula de tarjetas equivalentes para los dos casos — descartada porque los casos tienen evidencias distintas y la tarea es comparar contribución, no estética.
- Referencias realmente consultadas: archivos de la skill `web-design-intelligence` (`art-direction.md`, `composition-responsive.md`, `validation.md`, `DESIGN.template.md`). No se consultaron sitios externos ni se descargaron recursos.

## Composición e implementación

- Orden narrativo y acción principal: aviso de demostración → cabecera con navegación → portada con promesa y dos acciones (proyectos / contacto) → presentación → proyectos (caso 01, caso 02) → método → contacto. Acción principal: "Ver los dos proyectos"; acción final: enlace de correo marcado como demo.
- Estructura de cada caso (la contribución se lee antes de contactar): encargo → Problema → Decisión → Resultado documentado, más una ficha lateral con "Rol de Mara", "No incluido en su rol" y "Evidencia". El caso 1 declara explícitamente que las entrevistas y las fotografías no son de Mara; el caso 2 declara la restricción de longitudes atendida.
- Retícula y transformación móvil: `--ancho` 72rem, `--medida` 42rem; la ficha lateral pasa a columna única por debajo de 56rem; el diagrama se desplaza horizontalmente dentro de un contenedor identificable (`tabindex="0"`, `role="group"`, etiqueta) por debajo de 33rem en vez de encogerse hasta hacer ilegibles sus etiquetas; en ≤34rem los botones de acción pasan a columna completa.
- Jerarquía tipográfica: h1 fluido hasta 4.2rem, h2 hasta 2.4rem, h4 en versalitas sans de .78rem, cuerpo serif fluido 1.02–1.125rem con interlínea 1.65.
- Fuentes de verdad de estilos, tokens y componentes: `styles.css` (bloque `:root`); comportamiento en `script.js`; marcado en `index.html`.
- Estados relevantes y movimiento: foco visible de 3 px en todo elemento interactivo; enlace de salto al contenido; `aria-current` en la navegación según la sección visible; botones de capa con `aria-pressed`; transiciones de 180 ms desactivadas con `prefers-reduced-motion: reduce`; `scroll-behavior: smooth` anulado con movimiento reducido; `scroll-margin-top` en secciones para que la cabecera fija no cubra los destinos.
- JS (sin framework, dos comportamientos): indicador de sección con `IntersectionObserver`; aislamiento de capas del diagrama del caso 01. Sin él, el sitio sigue siendo navegable y el diagrama muestra las tres capas.

## Contenido y recursos

| Recurso | Procedencia | Uso / autorización | Pendientes |
|---|---|---|---|
| Textos (brief + redacción propia) | `portfolio-brief.md` y ampliación coherente | Contenido del sitio; sin métricas ni premios | — |
| Diagrama de capas (SVG) | Propio, `index.html` | Representación del proceso, declarado en `<title>`, `<desc>` y pie de figura | — |
| Composición de seis fichas | Propia, HTML/CSS | Representación del proceso, declarada en el pie de figura | — |
| Tipografías | Familias del sistema (Georgia / system-ui) | Sin fuentes remotas, según el brief | — |

## Evidencia

| Check | Ruta y estado | Método / entorno / fecha | Resultado | Evidencia | Límite |
|---|---|---|---|---|---|
| Estructura HTML y anclas | `index.html` · aprobado | Revisión estática (lectura completa), 2026-12-14 | Único `h1`; encabezados en orden h1→h4; todas las anclas (`#inicio`, `#proyectos`, `#metodo`, `#contacto`, `#contenido`) con destino; etiquetas y `figcaption` presentes | Este registro | No ejecutado en navegador |
| Contraste y tokens | `styles.css` · aprobado | Cálculo manual de pares de color sobre `:root`, 2026-12-14 | Texto principal y secundario ≥ 4.5:1; foco `--acento` sobre `--papel` | Este registro | Sin medición automática |
| Navegación por teclado | `index.html`, `script.js` · no ejecutado | Requiere navegador | — | — | Pendiente: recorrido con Tab/Shift+Tab, Enter en chips, foco tras el salto, `aria-current` |
| Comportamiento JS (scroll-spy, capas) | `script.js` · no ejecutado | Requiere navegador | — | — | Pendiente: prueba de clic/teclado y de segundo pulso |
| Diseño responsive 320/390/768/1440 | `styles.css` · no ejecutado | Requiere navegador | — | — | Pendiente: revisión de reflow, del desplazamiento del diagrama y de la cabecera fija |
| Accesibilidad (axe / WDI) | — · no ejecutado | Evaluador WDI ausente en el proyecto y sin shell en el entorno | — | — | Sin analizador automático; sólo revisión manual estática |
| Movimiento reducido | `styles.css` · aprobado | Revisión estática, 2026-12-14 | Media query presente para transiciones y `scroll-behavior` | Este registro | No observado en ejecución |

## Continuidad

- Decisiones que deben preservarse: tokens en `:root`; sin fuentes ni imágenes remotas; los diagramas se identifican siempre como representación del proceso; el aviso de demostración y la nota del correo se mantienen visibles; la contribución de cada caso se lee como Rol / Problema / Decisión / Resultado; foco visible y salto al contenido.
- Bloqueos y pendientes: no hay shell ni navegador en el entorno, por lo que no se ejecutaron pruebas interactivas ni el recorrido por teclado; el contraste y la estructura se revisaron manualmente.
- Próxima comprobación útil: abrir `index.html` en un navegador y recorrer con teclado la portada → proyectos → chips del diagrama → contacto, más una revisión a 320 y 1440 px.
