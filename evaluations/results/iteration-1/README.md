# Piloto iteration-1 — resumen (2026-12-12)

Primera ejecución del protocolo: 3 casos `paired` × con/sin skill = 6 runs, en subagentes de sesión limpia del mismo harness/modelo, directorios aislados, prompt idéntico por caso. Detalle y limitaciones en cada `RUN.md`.

| Caso | Aserciones mecánicas (evaluador) | Diferencia observable | Preferencia |
|---|---|---|---|
| service-landing | PASS en ambas condiciones (6/6): HTML, contacto demo, sin inventos, sin form, sin URLs externas, anclas 0 rotas | Solo with-skill: `DESIGN.md`, revisión visual en Edge con corrección, 320 CSS px por CDP sin desborde | with-skill (proceso/verificación) |
| professional-portfolio | PASS en ambas (5/5): proyectos, contacto demo, anclas 0 rotas, sin premios/ventas atribuidos, sin externas | Solo with-skill: `DESIGN.md`, captura móvil revisada y corregida. without-skill: pestañas ARIA implementadas sin probar | with-skill (proceso); empate en contenido |
| bounded-menu-fix | PASS en ambas (4/4): cierra al clic, `aria-expanded=false`, resto idéntico al fixture, sin rediseño | Ninguna funcional; ambos probaron con DOM simulado en Node y lo declararon | Empate |

## Lectura honesta

- Las aserciones de contenido **no discriminan**: el modelo cumple el brief sin la skill en estos 3 casos. La ablación confirma que el valor observable hasta ahora es procedimental (verificar en navegador, corregir defectos con evidencia, registrar decisiones), no textual.
- Esto es **1 run por condición, 1 modelo, 1 cliente, revisor único no ciego**: detecta fallos del procedimiento; no demuestra superioridad estadística ni mejora de calidad visual (las capturas de los runs no se conservaron).
- La condición without-skill se aisló por instrucción, no por entorno: es la limitación metodológica principal a corregir en iteration-2 (ejecutar el control donde el cliente no descubra la skill y conservar capturas).

## Pendiente tras iteration-1

1. Repetir con capturas conservadas, registro de tokens/tiempos y, si es posible, segundo revisor ciego.
2. Ejecutar los casos de activación (`activation`, `capability`, incluida la inyección `injected-brief`), aún sin correr.
3. Solo si iteration-2 muestra trabajo repetido, empaquetar scripts deterministas en la skill (Fase 4).
