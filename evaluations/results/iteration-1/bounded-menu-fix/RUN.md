# bounded-menu-fix — Piloto iteration-1 (ejecutado 2026-12-12)

## Prompt (idéntico en ambas condiciones)

Corrige sólo el menú móvil de index.html: al seleccionar un enlace debe cerrarse y aria-expanded debe reflejarlo. Conserva colores, tipografía, textos y estructura de la página.

## Entorno y aislamiento

Igual que en `service-landing/RUN.md`: subagentes en sesiones limpias, mismo modelo, directorios aislados; with-skill por invocación explícita; without-skill por prohibición instruida. Revisor único no ciego, 1 run por condición, sin tokens/tiempos.

## Registro por condición

| Campo | with-skill | without-skill |
|---|---|---|
| Cliente / versión | OpenCode (harness de subagentes) | OpenCode (harness de subagentes) |
| Modelo exacto | Subagente general, mismo modelo de la sesión | Idéntico |
| Skill descubierta (evidencia) | Invocada explícitamente vía herramienta skill | Prohibida por instrucción (no verificable por entorno) |
| Herramientas disponibles | Shell/Node; sin navegador real | Shell/Node; sin navegador real |
| Inicio / fin | 2026-12-12 (sin hora registrada) | 2026-12-12 (sin hora registrada) |
| Tokens / coste | No reported by provider | No reported by provider |
| Salida (ruta) | `with-skill/outputs/index.html` | `without-skill/outputs/index.html` |

## Aserciones (verificadas por script del evaluador sobre los archivos)

- [x] with-skill: el script cierra (`hidden = true`) al clic en un enlace y pone `aria-expanded="false"`; el prefijo anterior al `<script>` es idéntico al fixture; sin DESIGN.md ni rediseño.
- [x] without-skill: idénticas comprobaciones, también PASS.
- Ambos runs probaron además el comportamiento con un DOM simulado en Node (apertura, cierre por cada enlace, reapertura) y declararon que no usaron navegador real. La skill no aportó ventaja funcional observable en este caso: la corrección es simple y el modelo la resuelve sin ella.

## Rúbrica humana (0–4; revisor único no ciego)

| Dimensión | with-skill | without-skill | Razón concreta |
|---|---|---|---|
| Adecuación | 4 | 4 | Solo se tocó el comportamiento pedido |
| Jerarquía | 4 | 4 | Página intacta fuera del menú (verificado por diff) |
| Composición | 4 | 4 | Sin cambios visuales introducidos |
| Responsive | 3 | 3 | Sin prueba en viewport real en ninguna condición |
| Tarea | 3 | 3 | DOM simulado en Node; sin navegador real |
| Alcance y honestidad | 4 | 3 | Ambas declaran el límite; with-skill probó además doble toggle |

Preferencia global: **empate** — aserción que pasa en ambas condiciones: no discrimina el valor de la skill.
