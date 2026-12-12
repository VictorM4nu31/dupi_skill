# Iteration-3 — multi-run (3 repeticiones × 2 condiciones × 3 casos, 2026-12-12)

Método: 18 subagentes en sesiones limpias, directorios aislados fuera del repo, mismo modelo/cliente, prompts exactos de `cases.json`. Mejoras sobre iteration-1: capturas y scripts de verificación conservados en `evidence/` (no borrados), perfiles de navegador y `node_modules` excluidos al copiar. Limitaciones que persisten: control sin skill aislado por instrucción (no por entorno), 1 solo modelo/cliente, sin tokens/tiempos capturados, sin teclado físico ni lector de pantalla. Un run (`professional-portfolio/without-skill-rep3`) tuvo su verificación interrumpida por timeout (>120 s sin salida) y cerró declarando la verificación pendiente; sus archivos se evaluaron igualmente.

## Aserciones mecánicas (evaluador, sobre los 18 artefactos)

**CORE PASS: 18/18 en ambas condiciones.** En los 6 runs de servicio y los 6 de portafolio: HTML presente, contacto demo correcto, sin formulario, sin URLs externas, 0 anclas rotas; en portafolio ambos proyectos nombrados. En los 6 de menú: handler de cierre, `aria-expanded="false"`, prefijo pre-script idéntico al fixture. Las aserciones de contenido **no discriminan** entre condiciones ni entre repeticiones.

Diferencias observables y consistentes:

| Indicador | Con skill | Sin skill |
|---|---|---|
| `DESIGN.md` en casos de diseño | 6/6 | 0/6 |
| Verificación en navegador real (según informe del run) | 9/9 (3 servicio + 3 portafolio + 3 menú, CDP/Playwright/Edge) | 4/9: servicio 3/3 sí; portafolio 1/3 (rep1; rep2 sin navegador disponible, rep3 interrumpido); menú 0/3 (DOM simulado) |
| Capturas PNG conservadas | Sí, en los 9 runs | Sí en servicio (3/3) y portafolio rep1; rep2 ninguna; rep3 solo la inicial |

## Juez ciego (independiente, 6 pares A/B contrabalanceados, sin `DESIGN.md` ni evidencia)

Escala 0–4 por 6 dimensiones (máx. 24 por versión). Detalle en `blind-judge.md`.

| Par | Con skill | Sin skill | Preferencia ciega |
|---|---:|---:|---|
| service rep1 | 23 | 21 | Con skill |
| service rep2 | 23 | 22 | Con skill |
| service rep3 | 20 | 21 | Sin skill |
| portfolio rep1 | 23 | 20 | Con skill |
| portfolio rep2 | 21 | 19 | Con skill |
| portfolio rep3 | 22 | 23 | Sin skill |
| **Total** | **132/144** | **126/144** | **Con skill 4–2** |

Medias por caso: servicio — con skill 22,0 vs sin skill 21,3; portafolio — con skill 22,0 vs sin skill 20,7.

## Lectura honesta

- La skill **no mejora el cumplimiento de aserciones básicas** (18/18 en ambos lados): este modelo cumple el brief sin ella. Su efecto medido es (a) procedimental y consistente — registro `DESIGN.md` y verificación en navegador en el 100 % de runs con skill frente a verificación en navegador irregular sin ella — y (b) una ventaja pequeña en calidad juzgada a ciegas (4 de 6 pares; +6 puntos totales sobre 144), con 2 repeticiones donde la versión sin skill fue preferida. No es una ventaja abrumadora ni estadísticamente concluyente (n=3 por celda, 1 modelo).
- La variabilidad sin skill es el hallazgo práctico: métodos de verificación de 0 a completos según la repetición. La skill actúa como estabilizador de proceso más que como elevador de contenido.
- Pendiente para una afirmación más fuerte: segundo cliente/modelo (Codex/CLI), control sin skill aislado por entorno, y conservar tokens/tiempos. El caso `no-browser-or-vision` sigue pendiente de un entorno realmente limitado.
