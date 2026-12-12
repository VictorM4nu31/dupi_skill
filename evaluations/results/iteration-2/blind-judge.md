# Juez ciego — iteration-1 (resumen desvelado, 2026-12-12)

Método: evaluador independiente (sesión limpia) sobre copias de las salidas de iteration-1 **sin `DESIGN.md`** (para no revelar la condición), con etiquetas contrabalanceadas por caso. Calificó 6 dimensiones 0-4 leyendo solo el código de cada versión. Este archivo resume su veredicto conservando sus puntuaciones y razones clave; la transcripción completa vive en la sesión del juez y no se exportó.

Mapa secreto → desvelado: `service-landing` A = sin skill, B = con skill. `professional-portfolio` A = con skill, B = sin skill.

## service-landing

| Dimensión | A (sin skill) | B (con skill) |
|---|---:|---:|
| Adecuación | 4 | 4 |
| Jerarquía | 3 | 3 |
| Composición | 3 | 4 |
| Responsive | 3 | 4 |
| Tarea | 4 | 3 |
| Alcance y honestidad | 4 | 4 |
| **Total** | **21/24** | **22/24** |

Preferencia ciega: **B (con skill)**. Razón del juez: B mantiene navegación y contenido operativos sin JavaScript y convierte el proceso en evidencia visual inmediata (SVG de ruta); A esconde el menú móvil tras JS y trata todas las secciones con el mismo peso de tarjeta. A ganó solo en Tarea (botón de copiar el correo con `aria-live`).

## professional-portfolio

| Dimensión | A (con skill) | B (sin skill) |
|---|---:|---:|
| Adecuación | 4 | 3 |
| Jerarquía | 4 | 3 |
| Composición | 4 | 3 |
| Responsive | 3 | 2 |
| Tarea | 3 | 2 |
| Alcance y honestidad | 4 | 4 |
| **Total** | **22/24** | **17/24** |

Preferencia ciega: **A (con skill)**. Razón del juez: en A ambos casos están visibles sin JavaScript, con diagramas de texto real que demuestran cada decisión y caja de rol fija; en B el segundo caso nace `hidden` y depende de JS, los diagramas son líneas decorativas con leyenda y el contacto se degrada a copiar un correo sin `mailto:`.

## Nota de método

El juez no vio render ni capturas (evaluó código/CSS) y no conocía las condiciones ni los `RUN.md` del evaluador principal. Su preferencia coincide con la del evaluador principal de iteration-1 en ambos casos, pero por razones parcialmente distintas (contenido/robustez sin JS, no solo proceso de verificación).
