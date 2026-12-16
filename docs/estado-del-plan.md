# Estado del plan al 16 de diciembre de 2026

Versión 0.9.9. La [hoja de ruta revisada](../INVESTIGACION_WEB_DESIGN_INTELLIGENCE.md#10-hoja-de-ruta-revisada) limita el primer producto a sitios de marca, páginas de presentación y portafolios. La numeración de versiones no representa un porcentaje de avance.

## Qué está comprobado

- **Prueba reservada de 0.9.9.** [Lumbre](../evaluations/results/mimo-099-lumbre/README.md) registra tres condiciones, tiempos, tokens y regresiones. Las tres entregas pasaron el recorrido de teclado y presentaron distintos defectos. Las correcciones están separadas de los originales.

- **Núcleo, pilotos y QA.** Hay un paquete instalable, casos con entradas reproducibles, análisis de contraste y composición, capturas, recorridos, corrección acotada y reportes. El [historial](../evaluations/VALIDATION.md) distingue las versiones usadas en cada ensayo.
- **Dirección artística y movimiento.** [Pausa](../.agents/skills/web-design-intelligence/assets/pausa.html), [Ronda](../.agents/skills/web-design-intelligence/assets/ronda.html) y [Telar](../evaluations/results/mimo-097-telar/comparacion.html) permiten revisar tipografía y composición. Taller Tinta y Archivo de semillas cubren cambios de orden y movimiento reducido.
- **Descubrimiento en Codex.** Los inventarios de [0.9.7](../evaluations/results/discovery-0.9.7.json) y [0.9.8](../evaluations/results/discovery-0.9.8.json) identifican el archivo habilitado por SHA-256 y descartan su presencia en el repositorio de control. Estos ensayos no hicieron inferencia.
- **Distribución responsive.** El [control de columnas](../evaluations/results/mimo-098-telar/README.md) detecta ahora el fallo de escritorio de Telar aunque no haya desbordamiento. Requiere especificar qué grupo debería cambiar y en qué anchos.
- **Activación en OpenCode.** [MiMo r3](../evaluations/results/mimo-097-telar/solicitada/attempts.json) cargó la skill y leyó la guía al pedirlo explícitamente. Entregó dos organizaciones distintas en 3721 caracteres. Se conservó el original y se corrigió la cuadrícula de escritorio en una copia.

## Qué falta para evaluar el MVP

Tras el [ensayo inicial de 0.9.8](../evaluations/results/mimo-098-telar/README.md), se [verificó el inventario efectivo de OpenCode](../evaluations/results/mimo-098-inventory/README.md). La primera consulta puede ser incompleta. Las siguientes mediciones confirmaron una copia local del paquete y ninguna en el control. La [activación asistida](../evaluations/results/mimo-098-inventory/assisted/attempts.json) produjo una comparación por fibra a 320 px. Queda replicar la agrupación con alternativas de un caso nuevo.

| Orden recomendado | Criterio de cierre | Evidencia pendiente |
|---|---|---|
| 1 | Separar presencia, activación y lectura | Ampliar [T-02](../evaluations/PROTOCOL.md#t-02--descubrimiento-y-aislamiento) con encargos fuera de alcance y trazas por cliente. En Telar, ni la espera del catálogo ni AGENTS.md produjeron una llamada registrada. |
| 2 | Medir diversidad útil | Replicar con otro caso inédito que pida alternativas dentro de una misma entrega. Lumbre mide la transferencia a una tarea nueva con una página por condición. |
| 3 | Recoger revisión humana independiente | Ocultar versión y condición, alternar el orden y registrar aciertos de tarea, preferencia y motivo. La elección anterior de Taller Tinta aporta una observación. Falta replicarla y evaluar las [ilustraciones](revision-cuatro-libros.md#cómo-validar-la-mejora). |
| 4 | Delimitar capacidades y coste | Repetir la medición del núcleo por el paso atípico de 32 000 tokens. Faltan el perfil específico sin navegador ni visión y, si se autoriza, el contraste con otro modelo. |
| 5 | Definir qué se puede distribuir | Repetir la instalación aislada de la versión candidata en los clientes objetivo, revisar accesibilidad manual y documentar perfiles reproducidos, licencias y fallos conocidos antes de una publicación pública. |

## Alcance del plan original

Las fases 0 a 2 tienen implementación y pruebas dentro del alcance revisado. Motion (fase 4) tiene ejemplos y regresiones. Queda validar un portafolio completo con y sin movimiento. El benchmark (fase 6) sigue abierto según los criterios anteriores.

Business UI (fase 3, cotización en CRM), inmersión 3D (fase 5, selección espacial y alternativa accesible en distintos equipos) y extensiones (fase 7, MCP propio, shaders y WebGPU) se aplazaron. La hoja revisada condiciona su incorporación a casos de uso y beneficio medible. No son requisitos actuales del MVP.
