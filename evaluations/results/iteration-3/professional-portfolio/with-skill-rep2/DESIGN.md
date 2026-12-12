# Registro de diseño — Portafolio de Mara Vidal (demo)

## Contexto

- Fecha y alcance: 2026-12-12. Sitio nuevo de una página en HTML/CSS/JS sin framework, sin fuentes remotas.
- Oferta o tema: portafolio de demostración de Mara Vidal, diseñadora editorial para editoriales pequeñas y organizaciones culturales. Persona y proyectos ficticios, identificado como demo en hero, cabecera, contacto y pie.
- Público y tarea principal: quien evalúa trabajo editorial; debe elegir un proyecto, comprender el rol de Mara (incluido lo que no hizo) y llegar al contacto.
- Restricciones y supuestos: sin imágenes finales ni métricas/premios; no publicar ni enviar mensajes; correo `mara@portfolio.example` como demo. Contenido en español, navegación por teclado y lectura móvil.

## Dirección

- Rasgos de identidad y relación con el contenido: trabajo con entrevistas largas y fichas de longitudes desiguales; personalidad precisa, curiosa y sobria.
- Concepto elegido y decisiones que lo expresan: rasgo (sistemas de página) → decisión (composiciones tipográficas propias etiquetadas «representación del proceso», retícula visible con márgenes y notas) → efecto (se entiende el sistema sin fingir fotografías de entregas). Cada caso separa contexto, contribución con bloque destacado de rol y exclusiones, decisión y resultado documentado (maqueta de 32 páginas; seis tipos de ficha), sin cifras inventadas.
- Alternativas descartadas: galería fotográfica (no hay imágenes autorizadas y fingir entregas contradice el brief); tarjetas genéricas de proyecto sin rol explícito (escondería la contribución, requisito central).
- Referencias realmente consultadas: `portfolio-brief.md` (fuente única de contenido) y las referencias de la skill `web-design-intelligence` (dirección artística, composición responsive, validación). Sin referencias externas de sitios.

## Composición e implementación

- Orden narrativo y acción principal: presentación → proyectos (rol antes que resultado) → método → contacto. Acción principal: «Ver proyectos y mi rol».
- Retícula y transformación móvil: Grid de dos columnas que apila en ≤60rem conservando el orden DOM; a ≤36rem el header deja de ser fijo para no tapar anclas. Muestreo en 1440/390/320 px.
- Jerarquía tipográfica: serif del sistema (Georgia) para titulares y citas; sans del sistema para cuerpo y controles. Sin fuentes remotas.
- Fuentes de verdad de estilos, tokens y componentes (rutas): `styles.css` (tokens en `:root`), `index.html`, `script.js` (ejemplo de ficha corto/largo y `aria-current` de nav; progresivo sin JS).
- Estados relevantes y movimiento: foco visible con `:focus-visible` (outline 3px), skip link, `prefers-reduced-motion` desactiva scroll suave y transiciones. Botones de la ficha con `aria-pressed` y estado `role="status"`.

## Contenido y recursos

| Recurso | Procedencia | Uso / autorización | Pendientes |
|---|---|---|---|
| Textos de casos, método y contacto | `portfolio-brief.md` | Contenido de la demo, ficticio | Sustituir correo `.example` por dirección real antes de publicar |
| Diagramas de página y ficha | Composición CSS propia en `index.html`/`styles.css` | Representaciones del proceso, etiquetadas como tales | Ninguno; no son fotografías de entregas |

## Evidencia

Método: Chrome headless vía CDP desde `evidence/verify.mjs` (sin dependencias). Fecha: 2026-12-12. Salida: `evidence/verification.json` (18/18 checks aprobados en la última corrida) y capturas revisadas visualmente.

| Check | Ruta y estado | Método / entorno / fecha | Resultado | Evidencia | Límite |
|---|---|---|---|---|---|
| Teclado completo | `/` Tab + Enter/Space, foco visible | CDP, Chrome headless, 2026-12-12 | aprobado | `verification.json` (`tabStops`), `verify.mjs` | Headless ≠ lector de pantalla ni teclado físico |
| Ancla Proyectos sin tapar por header | `/#proyectos` | CDP, Enter real con movimiento reducido | aprobado | `verification.json` (`targetTop` 106px, `scroll-margin-top` 104px) | Solo desktop; en móvil el header es estático |
| Ficha interactiva por teclado | Caso 2, botones corto/largo | Space vía CDP | aprobado | `verification.json` | Demuestra el ejemplo, no el catálogo real |
| Overflow en 1440/390/320 | `/` | CDP `scrollWidth` + captura | aprobado | `desktop-1440.png`, `mobile-390.png`, `mobile-320.png` | Muestreo de 3 anchos, no exhaustivo |
| Contraste de muestra | Textos cuerpo/titulares/pie | Ratios desde computed styles (CDP) | aprobado | `verification.json` (`contrast`, peor 8.21 en `.lede`) | Muestra manual; no es certificación WCAG ni análisis axe |
| Movimiento reducido | `/` | Emulación `prefers-reduced-motion` | aprobado | `verification.json` (`scrollBehavior: auto`) | — |
| Sin recursos remotos ni fotos fingidas | `/` | Inspección DOM (CDP) | aprobado | `verification.json` (`remote=[]`, `imgs=0`) | — |
| Envío de mensaje | Contacto | — | no ejecutado | El `mailto:` a `.example` no se activó | Prohibido enviar por el brief; no hay backend |
| Revisión visual | 1440 y 390 px | Lectura de capturas por el agente | aprobado con correcciones | `evidence/*.png` (logo MV y header móvil corregidos tras verlas) | Captura no demuestra teclado ni envío |

## Continuidad

- Decisiones que deben preservarse: rol y exclusiones visibles antes del resultado en cada caso; diagramas etiquetados como representaciones; ninguna métrica no documentada; demo identificado.
- Bloqueos y pendientes: sustituir el correo demo antes de publicar; no ejecutado ningún envío (por diseño del encargo).
- Próxima comprobación útil: revisión con lector de pantalla (NVDA/JAWS/VoiceOver) y teclado físico; prueba de axe como complemento, sin atribuirle conformidad WCAG completa.
