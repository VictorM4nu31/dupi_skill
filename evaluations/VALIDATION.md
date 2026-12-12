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

Cambios estructurales de esa sesión: línea anti-inyección y de no-sobrescritura en el núcleo de `SKILL.md`; tres casos nuevos en `cases.json` (`landing-in-english`, `erp-dashboard`, `injected-brief` + fixture) y campo `assertions` en los casos `paired`; `evaluations/results/codex-menu/PROVENANCE.md` declara ese resultado previo sin procedencia y lo excluye como evidencia. Sigue sin ejecutarse ninguna prueba conductual: el piloto T-01 continúa pendiente y los casos nuevos no son resultados.
