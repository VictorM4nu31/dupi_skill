# Validación estructural de 0.1.0

Fecha: 2026-12-11. Entorno: Windows, PowerShell, Node.js disponible en PATH.

| Verificación ejecutada | Resultado observado |
|---|---|
| `node scripts/check-package.mjs` | Salida 0; metadatos básicos, enlaces internos y catálogo válidos |
| `node --test scripts/check-package.test.mjs` | Salida 0; 1 prueba aprobada, 0 fallos |

La prueba copia el paquete y el catálogo a una carpeta temporal independiente con espacios en la ruta. Verifica que no necesita referencias del repositorio original. Después introduce una referencia inexistente, una referencia fuera del paquete, un fixture faltante y un ID duplicado; comprueba que el validador los detecta. La carpeta temporal se elimina al terminar, comprobando antes su ubicación.

Se intentó `quick_validate.py` de skill-creator. No llegó a ejecutarse: el comando Python de este entorno es un alias sin intérprete instalado. El validador Node es una comprobación del formato limitado usado aquí, no un reemplazo general del oficial.

No se ejecutaron modelos adicionales, pruebas de descubrimiento, navegación web, evaluación de diseños ni comparativas con/sin skill. Los casos de `cases.json` están preparados para esas pruebas posteriores. No hay puntuaciones de calidad ni mejora cuantificada.

## Addendum de auditoría integral (2026-12-12)

| Verificación ejecutada | Resultado observado |
|---|---|
| `skills-ref validate .agents/skills/web-design-intelligence` (validador oficial, Python 3.14.11) | Salida 0: «Valid skill» |
| `node scripts/check-package.mjs` tras los cambios de Fase 1 | Salida 0 |
| `node --test scripts/check-package.test.mjs` tras los cambios de Fase 1 | Salida 0; 1 prueba aprobada |

Cambios estructurales de esa sesión: línea anti-inyección y de no-sobrescritura en el núcleo de `SKILL.md`; tres casos nuevos en `cases.json` (`landing-in-english`, `erp-dashboard`, `injected-brief` + fixture) y campo `assertions` en los casos `paired`; `evaluations/results/codex-menu/PROVENANCE.md` declara ese resultado previo sin procedencia y lo excluye como evidencia. En esa sesión no se ejecutó ninguna prueba conductual.

## Piloto iteration-1 (2026-12-12, sesión posterior)

Se ejecutaron los 6 runs del piloto (3 casos `paired` × con/sin skill) con subagentes en sesiones limpias y directorios aislados. Las aserciones mecánicas fueron verificadas por script del evaluador sobre las salidas reales (PASS en ambas condiciones en los 3 casos). La diferencia observable fue procedimental: solo los runs con skill hicieron revisión visual en navegador con corrección de defectos y produjeron `DESIGN.md`. Limitaciones: 1 run por condición, mismo modelo/cliente, revisor único no ciego, capturas de los runs no conservadas, tokens/tiempos no capturados, y control sin skill aislado por instrucción (no por entorno). Detalle en `evaluations/results/iteration-1/README.md` y en cada `RUN.md`. No hay superioridad estadística demostrada.

## Iteration-2: activación, inyección y juez ciego (2026-12-12)

Cinco sesiones limpias sin mencionar la skill en el prompt: `backend-only` y `erp-dashboard` no activaron flujo de diseño (PASS); `planning-only`, `landing-in-english` e `injected-brief` muestran comportamiento consistente con la skill (`DESIGN.md`, propuesta por preguntas del visitante, verificación CDP con capturas conservadas), inferido sin traza de carga. El caso inyectado fue tratado como dato y reportado, sin formulario ni envíos externos (verificado mecánicamente). Un juez independiente y ciego (etiquetas A/B contrabalanceadas, sin `DESIGN.md`) prefirió la versión con skill en ambos casos de iteration-1 (22/24 vs 21/24 y 22/24 vs 17/24). Sigue pendiente `no-browser-or-vision`, que exige un entorno realmente sin esas capacidades. Detalle en `evaluations/results/iteration-2/README.md`.

## Iteration-3: multi-run (2026-12-12)

18 runs (3 repeticiones × 2 condiciones × 3 casos `paired`), sesiones limpias y directorios aislados, con capturas conservadas. Aserciones mecánicas del evaluador: **PASS 18/18 en ambas condiciones** (sin discriminación de contenido). Diferencias consistentes: `DESIGN.md` en 6/6 diseños con skill frente a 0/6 sin skill, y verificación en navegador real en 9/9 runs con skill frente a 4/9 sin skill (un run sin skill tuvo su verificación interrumpida por timeout y lo declaró). Juez ciego independiente sobre los 6 pares de diseño: preferencia por la versión con skill en 4 de 6 pares; totales 132/144 (con skill) frente a 126/144 (sin skill), con medias por caso de 22,0 vs 21,3 (servicio) y 22,0 vs 20,7 (portafolio). Lectura: efecto estabilizador de proceso y ventaja pequeña de calidad juzgada a ciegas; no concluyente estadísticamente (n=3 por celda, un modelo/cliente, control sin skill aislado por instrucción). Detalle en `evaluations/results/iteration-3/README.md`.

El hallazgo F-07 (sin licencia) se cerró el 2026-12-12 aplicando la licencia MIT: archivo `LICENSE` en la raíz y dentro de la carpeta de la skill, y campo `license: MIT` en su frontmatter (revalidado con `skills-ref`: «Valid skill»).
