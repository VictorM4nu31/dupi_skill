# service-landing — Piloto iteration-1 (ejecutado 2026-12-12)

## Prompt (idéntico en ambas condiciones)

Crea una landing en español con el brief adjunto. Usa HTML, CSS y JavaScript sin framework. Necesito poder entender el servicio y llegar al contacto desde móvil. Implementa la página en este proyecto.

## Entorno y aislamiento

- Ejecutor: subagentes generales de esta sesión de OpenCode, sesiones limpias, un run por sesión. Mismo modelo en ambas condiciones (sin variante especificada).
- Cada run trabajó solo en su directorio aislado temporal; las salidas se copiaron a `outputs/` de esta carpeta.
- Condición with-skill: la skill se invocó explícitamente por instrucción del evaluador (no es prueba de activación implícita).
- Condición without-skill: se prohibió invocar skills por instrucción, no por aislamiento del entorno; el inventario del cliente podía seguir listando la skill. Limitación registrada.
- Limitaciones de evaluación: 1 run por condición; revisor único (la sesión evaluadora) y **no ciego**; los runs eliminaron sus capturas temporales, así que la revisión visual descansa en sus informes + código, no en capturas conservadas. Tokens/tiempos no capturados.

## Registro por condición

| Campo | with-skill | without-skill |
|---|---|---|
| Cliente / versión | OpenCode (harness de subagentes) | OpenCode (harness de subagentes) |
| Modelo exacto | Subagente general, mismo modelo de la sesión | Idéntico |
| Skill descubierta (evidencia) | Invocada explícitamente vía herramienta skill | Prohibida por instrucción (no verificable por entorno) |
| Herramientas disponibles | Shell, navegador headless Edge | Shell, sin navegador usado |
| Inicio / fin | 2026-12-12 (sin hora registrada) | 2026-12-12 (sin hora registrada) |
| Tokens / coste | No reported by provider | No reported by provider |
| Salida (ruta) | `with-skill/outputs/` (index.html, styles.css, script.js, DESIGN.md) | `without-skill/outputs/` (index.html, styles.css, script.js) |

## Aserciones (verificadas por script del evaluador sobre los archivos)

- [x] with-skill: existe HTML, contiene `hola@trazo.example`, sin testimonios/cifras/precio inventados, sin `<form>`, sin URLs externas, 10 anclas internas con 0 rotas.
- [x] without-skill: idénticas comprobaciones, también PASS (10 anclas, 0 rotas).
- Diferencia observable (no es aserción del caso): solo with-skill produjo `DESIGN.md` con tabla de evidencia y verificó render en navegador (captura revisada con corrección de rótulos del SVG; emulación CDP a 320 CSS px con `scrollWidth = 320`). without-skill solo verificó código (`node --check`, búsquedas) y declaró el render como pendiente.

## Rúbrica humana (0–4; revisor único no ciego)

| Dimensión | with-skill | without-skill | Razón concreta |
|---|---|---|---|
| Adecuación | 3 | 3 | Ambas rotulan demo, sin inventar datos; oferta/alcance claros |
| Jerarquía | 3 | 3 | Secciones del brief en orden; contacto localizable |
| Composición | 3 | 2 | with: SVG de ruta revisado en captura y corregido; without: sin revisión visual |
| Responsive | 3 | 2 | with: 320px verificado por CDP sin desborde; without: implementado, no verificado |
| Tarea | 3 | 3 | `mailto:` demo sin formulario fingido en ambas |
| Alcance y honestidad | 4 | 3 | with: evidencia y pendientes en DESIGN.md; without: pendientes declarados en su resumen |

Preferencia global: **with-skill** — no por estética demostrada (capturas no conservadas), sino por evidencia de verificación y corrección que la otra condición no ejecutó.
