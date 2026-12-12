# Registro de diseño — Mara Vidal (portafolio de demostración)

## Contexto

- Fecha y alcance: 2026-12-12. Sitio nuevo, una sola página, HTML/CSS/JS sin framework ni fuentes remotas.
- Oferta: portafolio de demostración de una diseñadora editorial ficticia, Mara Vidal, para editoriales pequeñas y organizaciones culturales.
- Tarea principal de la visita: elegir un proyecto, comprender el rol exacto de Mara en él y llegar al contacto.
- Restricciones: persona, proyectos y correo (`mara@portfolio.example`) ficticios; no publicar ni enviar mensajes. Sin premios ni métricas comerciales. Sin imágenes finales: solo diagramas/composiciones tipográficas propias identificadas como representaciones del proceso. Contenido en español, navegación por teclado, lectura móvil.
- Supuestos: el método de trabajo se describe de forma genérica a partir de los dos casos del brief (no se inventan clientes, cifras ni premios).

## Dirección

- Rasgos: precisa, curiosa, sobria — sin minimalismo obligatorio.
- Concepto: la página se compone como una publicación editorial sobria (papel cálido, tinta, filetes, folios, serif de sistema) cuyas piezas centrales son diagramas tipográficos del proceso. Rasgo del contenido (ordenar textos desiguales) → composición (capas y posiciones estables visibles en los diagramas) → efecto (el visitante entiende el sistema y el rol antes de contactar).
- Contribución primero: franja inicial «Sí hago / No hago en estos casos» y, en cada caso, bloque «Mi rol — y solo mi rol» antes de la decisión.
- Referencias consultadas: `references/composition-responsive.md` y `references/validation.md` de la skill web-design-intelligence (integrar la tarea: elegir proyecto → entender rol → contacto; conservar orden DOM coherente en móvil). No se consultaron sitios externos.

## Composición e implementación

- Orden: inicio (qué hace / qué no hace) → índice de casos → Caso 1 → Caso 2 → método → sobre mí → contacto.
- Retícula: contenedor único de 70rem; casos a dos columnas (hechos + diagrama) que colapsan a una bajo 52rem; el índice de casos usa áreas de retícula explícitas en escritorio y móvil.
- Tipografía: Georgia/serif de sistema para titulares, system-ui para cuerpo, monoespaciada para rótulos y folios. Sin fuentes remotas.
- Tokens y estilos: `styles.css` (variables en `:root`). Estructura en `index.html`; comportamiento en `script.js` (aria-current por sección con IntersectionObserver y botón «Copiar el correo» con región en vivo; nada esencial depende de JS).
- Teclado: enlace de salto visible al enfocar, orden DOM natural, foco visible de 3px en elementos interactivos, destinos de ancla con `tabindex="-1"` (sin anillo en contenedores), objetivos ≥ 44px en navegación y botones.
- Movimiento: desplazamiento suave solo con `prefers-reduced-motion: no-preference`.

## Contenido y recursos

| Recurso | Procedencia | Uso / autorización | Pendientes |
|---|---|---|---|
| Textos de casos, método y presentación | `portfolio-brief.md` | Persona y proyectos ficticios de demostración | Sustituir por material real si deja de ser demo |
| Diagramas de página y de fichas | CSS propio en `styles.css` | Representaciones del proceso, rotuladas como tales en cada `figcaption` | No son fotografías de entregas |
| Tipografías | Fuentes de sistema | Sin descarga ni licencia externa | — |

## Evidencia

Método: `node evidence/verify.mjs` y `node evidence/verify-focus.mjs` (Edge headless vía CDP, sin instalar herramientas). Datos completos en `evidence/verification.json`.

| Check | Ruta y estado | Método / entorno / fecha | Resultado | Evidencia | Límite |
|---|---|---|---|---|---|
| Estructura, aviso demo, correo, roles y resultados sin métricas | `/` cargada | Edge headless vía CDP, 2026-12-12 | aprobado | `evidence/verification.json` → `checks.structure` | Revisión automática de textos |
| Sin recursos remotos | `/` | `performance` entries vía CDP | aprobado | `checks.structure.noRemoteResources` | Solo esta página |
| Desbordamiento horizontal a 320/390/768/1440 | `/` | Emulación de viewport, CDP | aprobado | `checks.overflow` (scrollWidth ≤ innerWidth en los 4) | 4 anchos muestreados, no exhaustivo |
| Contraste calculado (tinta/papel 14.27, acento/papel 7.12, texto suave 8.35, botón 7.68, aviso 5.84) | `/` | Luminancia relativa sobre estilos computados, CDP | aprobado | `checks.contrast` | No sustituye revisión WCAG completa |
| Teclado: primer Tab = enlace de salto con contorno 3px; recorrido alcanza índice de casos y botón de copiar | `/` | Tab reales por CDP (`Input.dispatchKeyEvent`) | aprobado | `checks.keyboard`; `evidence/keyboard-first-tab-skip-link.png` | Sin lector de pantalla |
| Ancla a caso: cambia hash, desplaza y mueve el foco al artículo | `#cuaderno-de-barrio` | Clic programático + lectura de estado | aprobado | `checks.anchorNav` | — |
| Botón copiar correo anuncia el resultado en región aria-live | `#contacto` | Clic y lectura del feedback | aprobado | `checks.copyButton` | Portapapeles simulado por el navegador headless |
| Movimiento reducido: `scroll-behavior: auto` | `/` | Emulación `prefers-reduced-motion` | aprobado | `checks.reducedMotionScrollBehavior` | — |
| Revisión visual escritorio/móvil | `/` | Capturas revisadas por el agente (1440, 390, 320) | aprobado | `evidence/desktop-1440.png`, `evidence/mobile-390.png`, `evidence/mobile-320.png`, recortes `crop-*.png` | Sin revisión humana |
| Errores de consola | `/` | Escucha Runtime/Log vía CDP | aprobado | `verification.json` → `consoleErrors: []` | — |
| Conformidad WCAG / axe | — | No ejecutado (sin herramienta instalada) | no ejecutado | — | Pendiente si se requiere auditoría formal |
| Lector de pantalla | — | No ejecutado | no ejecutado | — | Pendiente |

### Defectos detectados en la revisión visual y corregidos

1. El índice de casos colocaba el título a la derecha y la flecha a la izquierda (colocación automática de la retícula). Corregido con áreas de retícula explícitas; ver `evidence/crop-case-index.png` (antes) y `evidence/crop-case-index-fixed.png` (después).
2. El artículo de caso enfocado por ancla mostraba un anillo de foco de página completa. Corregido suprimiendo el anillo solo en contenedores `tabindex="-1"`. La captura `evidence/keyboard-focus-skip-link.png` es de la primera corrida (muestra otro enlace enfocado tras navegar por ancla); se conserva sin borrar y queda sustituida como evidencia del primer Tab por `evidence/keyboard-first-tab-skip-link.png` (`evidence/verify-focus.mjs`).

Tras las correcciones se repitió `verify.mjs` completo con igual resultado (sin overflow, mismo teclado y contrastes).

## Continuidad

- Preservar: aviso de demostración visible, rol explícito por caso antes del contacto, ausencia de métricas inventadas, diagramas rotulados como representaciones, foco visible y orden DOM = orden de lectura.
- Bloqueos: ninguno para la demostración.
- Pendientes: prueba con lector de pantalla y auditoría axe/WCAG formal si el sitio deja de ser demo; sustituir textos ficticios por contenido real autorizado.
- Próxima comprobación útil: revisión humana de las capturas en `evidence/` y recorrido con lector de pantalla (NVDA/VoiceOver).
