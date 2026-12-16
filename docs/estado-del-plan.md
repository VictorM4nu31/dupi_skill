# Estado del plan al 16 de diciembre de 2026

El [plan de la 1.1](plan-1.1.md) separa las mejoras implementadas de las pruebas visuales y la publicación pendientes.

Versión 1.0.0 de distribución local. La [hoja de ruta revisada](../INVESTIGACION_WEB_DESIGN_INTELLIGENCE.md#10-hoja-de-ruta-revisada) limita el primer producto a sitios de marca, páginas de presentación y portafolios. La numeración de versiones no representa un porcentaje de avance.

## Qué está comprobado

- **Prueba reservada de 0.9.9.** [Lumbre](../evaluations/results/mimo-099-lumbre/README.md) registra tres condiciones, tiempos, tokens y regresiones. Las tres entregas pasaron el recorrido de teclado y presentaron distintos defectos. Las correcciones están separadas de los originales.

- **Núcleo, pilotos y QA.** Hay un paquete instalable, casos con entradas reproducibles, análisis de contraste y composición, capturas, recorridos, corrección acotada y reportes. El [historial](../evaluations/VALIDATION.md) distingue las versiones usadas en cada ensayo.
- **Dirección artística y movimiento.** [Pausa](../.agents/skills/web-design-intelligence/assets/pausa.html), [Ronda](../.agents/skills/web-design-intelligence/assets/ronda.html) y [Telar](../evaluations/results/mimo-097-telar/comparacion.html) permiten revisar tipografía y composición. Taller Tinta y Archivo de semillas cubren cambios de orden y movimiento reducido.
- **Descubrimiento en Codex.** Los inventarios de [0.9.7](../evaluations/results/discovery-0.9.7.json) y [0.9.8](../evaluations/results/discovery-0.9.8.json) identifican el archivo habilitado por SHA-256 y descartan su presencia en el repositorio de control. Estos ensayos no hicieron inferencia.
- **Distribución responsive.** El [control de columnas](../evaluations/results/mimo-098-telar/README.md) detecta ahora el fallo de escritorio de Telar aunque no haya desbordamiento. Requiere especificar qué grupo debería cambiar y en qué anchos.
- **Activación en OpenCode.** [MiMo r3](../evaluations/results/mimo-097-telar/solicitada/attempts.json) cargó la skill y leyó la guía al pedirlo explícitamente. Entregó dos organizaciones distintas en 3721 caracteres. Se conservó el original y se corrigió la cuadrícula de escritorio en una copia.

## Cierre de 0.9.9 y alcance de 1.0.0

| Trabajo | Resultado | Límite |
|---|---|---|
| Preferencia humana | [A en la ficha 53172047](../evaluations/results/mimo-099-lumbre/review/preferencia-53172047.json), correspondiente al paquete completo | Una elección, sin puntuaciones ni segundo revisor |
| Consumo | [La repetición](../evaluations/results/mimo-099-repeat/README.md) bajó de 32 542 a 19 647 tokens de salida | Dos muestras no establecen el coste típico |
| Encargos ajenos | [Backend, ERP y 3D](../evaluations/results/mimo-099-scope/README.md) sin llamadas a la skill | MiMo gratuito y tres encargos breves |
| Perfil limitado | [Trazo](../evaluations/results/mimo-099-scope/README.md) declaró las verificaciones pendientes sin navegador ni imágenes | La entrega tuvo un corte de HTML. Se validó una copia ensamblada |
| Diversidad móvil | [Umbría](../evaluations/results/release-1.0.0/with-skill/index.html) conserva dos recorridos en cuatro anchos | Activación asistida |
| Distribución | [ZIP de la skill y CLI verificados](../evaluations/results/release-1.0.0/README.md) en una instalación temporal | Windows y versiones identificadas |

Para ampliar la evidencia conviene recoger una segunda revisión independiente, contrastar más modelos sólo si se autoriza y probar con tecnologías de asistencia. La selección espontánea sigue siendo variable. El alcance de esta entrega es local y no incluye publicación ni instalación global.

## Alcance del plan original

Las fases 0 a 2 tienen implementación y pruebas dentro del alcance revisado. Motion (fase 4) tiene ejemplos y regresiones. Queda validar un portafolio completo con y sin movimiento. El benchmark (fase 6) sigue abierto según los criterios anteriores.

Business UI (fase 3, cotización en CRM), inmersión 3D (fase 5, selección espacial y alternativa accesible en distintos equipos) y extensiones (fase 7, MCP propio, shaders y WebGPU) se aplazaron. La hoja revisada condiciona su incorporación a casos de uso y beneficio medible. No son requisitos actuales del MVP.
