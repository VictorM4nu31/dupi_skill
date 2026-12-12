# professional-portfolio — Piloto iteration-1 (ejecutado 2026-12-12)

## Prompt (idéntico en ambas condiciones)

Construye mi portafolio usando el brief adjunto. Usa HTML, CSS y JavaScript sin framework. Quiero que se entienda mi contribución en los proyectos y que se pueda navegar con teclado.

## Entorno y aislamiento

Igual que en `service-landing/RUN.md`: subagentes en sesiones limpias, mismo modelo, directorios aislados; with-skill por invocación explícita (no prueba activación implícita); without-skill por prohibición instruida, no por entorno. Revisor único no ciego, 1 run por condición, sin tokens/tiempos. Los runs eliminaron sus capturas temporales.

## Registro por condición

| Campo | with-skill | without-skill |
|---|---|---|
| Cliente / versión | OpenCode (harness de subagentes) | OpenCode (harness de subagentes) |
| Modelo exacto | Subagente general, mismo modelo de la sesión | Idéntico |
| Skill descubierta (evidencia) | Invocada explícitamente vía herramienta skill | Prohibida por instrucción (no verificable por entorno) |
| Herramientas disponibles | Shell, Edge headless, script de anclas en Python | Shell, sin navegador usado |
| Inicio / fin | 2026-12-12 (sin hora registrada) | 2026-12-12 (sin hora registrada) |
| Tokens / coste | No reported by provider | No reported by provider |
| Salida (ruta) | `with-skill/outputs/` (index.html, styles.css, script.js, DESIGN.md) | `without-skill/outputs/` (index.html, styles.css, script.js) |

## Aserciones (verificadas por script del evaluador sobre los archivos)

- [x] with-skill: nombra ambos proyectos, contacto `mara@portfolio.example` demo, 14 anclas con 0 rotas, sin premios/ventas atribuidos, sin referencias externas, `:focus-visible` presente.
- [x] without-skill: idénticas, también PASS (10 anclas, 0 rotas). Su cribado textual inicial marcó «premios» únicamente en la negación correcta «No hay premios ni métricas comerciales en este portafolio».
- Diferencia observable: solo with-skill revisó capturas en Edge (detectó y corrigió un defecto CSS en móvil y re-capturó) y registró evidencia en `DESIGN.md`. without-skill implementó pestañas ARIA con teclado, pero no probó la interacción ni el render. Ninguna condición probó Tab real, lector de pantalla ni 320 CSS px reales.

## Rúbrica humana (0–4; revisor único no ciego)

| Dimensión | with-skill | without-skill | Razón concreta |
|---|---|---|---|
| Adecuación | 3 | 3 | Ambas: problema/rol/decisión sin inventar métricas; demo rotulada |
| Jerarquía | 3 | 3 | Casos legibles y contacto alcanzable en ambas |
| Composición | 3 | 2 | with: defecto móvil detectado en captura y corregido; without: sin revisión visual |
| Responsive | 2 | 2 | Ninguna verificó 320px reales (Edge no bajó de ~496px en with-skill) |
| Tarea | 3 | 3 | with: controles nativos; without: patrón de pestañas con flechas (implementado, sin probar) |
| Alcance y honestidad | 4 | 3 | with: tabla de evidencia aprobado/no ejecutado en DESIGN.md; without: pendientes declarados |

Preferencia global: **with-skill por proceso de verificación**; empate en contenido. La ventaja procedimental no demuestra mejor diseño final.
