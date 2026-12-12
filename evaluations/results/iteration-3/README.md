# Iteration-3 — multi-run (3 repeticiones × 2 condiciones × 3 casos, 2026-12-12)

Método: 18 subagentes en sesiones limpias, directorios aislados fuera del repo, mismo modelo/cliente, prompts exactos de `cases.json`. Mejoras sobre iteration-1: capturas y scripts de verificación conservados en `evidence/` (no borrados), perfiles de navegador y `node_modules` excluidos al copiar. Limitaciones que persisten: control sin skill aislado por instrucción (no por entorno), 1 solo modelo/cliente, sin tokens/tiempos capturados, sin teclado físico ni lector de pantalla. Un run (`professional-portfolio/without-skill-rep3`) tuvo su verificación interrumpida por timeout (>120 s sin salida) y cerró declarando la verificación pendiente; sus archivos se evaluaron igualmente.

## Aserciones mecánicas (evaluador, sobre los 18 artefactos)

Los controles básicos históricos pasaron en 9/9 ejecuciones con skill y 9/9 sin skill. En los diseños se comprobaron contenido y anclas. En los menús se comprobó la conservación del prefijo del fixture. Los tres controles de menú sin skill usaron DOM simulado; la aserción de navegador quedó pendiente en esas ejecuciones.

Diferencias observables y consistentes:

| Indicador | Con skill | Sin skill |
|---|---|---|
| `DESIGN.md` en casos de diseño | 6/6 | 0/6 |
| Verificación en navegador real (según informe del run) | 9/9 (3 servicio + 3 portafolio + 3 menú, CDP/Playwright/Edge) | 4/9: servicio 3/3 sí; portafolio 1/3 (rep1; rep2 sin navegador disponible, rep3 interrumpido); menú 0/3 (DOM simulado) |
| Capturas PNG conservadas | Sí, en los 9 runs | Sí en servicio (3/3) y portafolio rep1; rep2 ninguna; rep3 solo la inicial |

## Revisión ciega del código de seis pares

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

- El juez prefirió el código generado con skill en cuatro de seis pares. Calificó HTML, CSS y JavaScript. La calidad de los renders requiere una evaluación ciega independiente.
- La variabilidad sin skill es el hallazgo práctico: métodos de verificación de 0 a completos según la repetición. La skill actúa como estabilizador de proceso más que como elevador de contenido.
- Pendiente para una afirmación más fuerte: segundo cliente/modelo (Codex/CLI), control sin skill aislado por entorno, y conservar tokens/tiempos. El caso `no-browser-or-vision` sigue pendiente de un entorno realmente limitado.

## Revisión posterior de los artefactos

Con Chrome 159.0.8154.59 se volvió a probar el contenido archivado usando el mismo verificador y viewport móvil para ambos grupos. Los seis menús pasaron apertura, selección, cierre, ARIA y reapertura. Los doce diseños pasaron las comprobaciones de anclas, correo presente y reflow a 320, 390, 768 y 1440 px. El menú original falló al cerrar tras seleccionar Proyectos. Esta revisión posterior mide las páginas guardadas y conserva por separado el método utilizado por cada agente. [Resultados por archivo y comprobación](browser-recheck.json).
