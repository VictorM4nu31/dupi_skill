# Evaluación de 0.9.5

## Ronda

Se intentó generar una cartelera de cineclub con MiMo gratuito en OpenCode 2.5.1. Se crearon tres carpetas temporales separadas para el control, el paquete completo y el núcleo. El núcleo contenía sólo SKILL.md. Las tres solicitudes recibieron HTTP 429 antes de producir HTML. El [registro del encargo y los intentos](attempts.json) conserva las condiciones y los intervalos de espera comunicados por el proveedor. No hay resultados de diseño para esta versión.

El 15 de diciembre de 2026, la solicitud de control volvió a recibir HTTP 429 a las 10:18, 11:31 y 15:01, hora de Ciudad de México. El intento r4 se ejecutó sobre el commit `9c0f72c`, después de vencer la espera anterior. El proveedor pidió otros 4187 segundos. Ese intervalo no garantiza que la cuota se restablezca al finalizar. En cada reintento se detuvo la serie al primer rechazo. No se programaron más solicitudes.

### Ensayo manual

Desde la raíz, con OpenCode instalado y las dependencias del evaluador disponibles, elige uno de estos modos.

- `node scripts/run-ronda.mjs --inspect` mide las páginas ya guardadas sin llamar al proveedor.
- `node scripts/run-ronda.mjs --run` solicita a MiMo gratuito las condiciones aún pendientes y después inspecciona los archivos obtenidos. Comprueba la versión y el tiempo de espera del último rechazo. Tras un error del proveedor detiene las solicitudes y devuelve código 2. No vuelve a intentar por su cuenta. El límite local es de 900 segundos por sesión.

En Windows se usa el ejecutable de OpenCode de la instalación npm. Si está en otro lugar, define `WDI_OPENCODE` con la ruta del ejecutable. Usa `WDI_BROWSER` para señalar Chrome si no tienes Chromium de Playwright. Las carpetas temporales de cada condición conservan los materiales de la prueba. Si el HTML necesita revisión manual, el comando indica dónde está el texto.

El [inspector](../../../scripts/inspect-ronda.mjs) usa Chrome sin red ni JavaScript de página. Comprueba las tres funciones y sus salas, el estado textual, los dos enlaces de consulta con sus asuntos, la ausencia de enlace para Niebla, la mención de demostración, el acceso con Tab y el límite de 2400 caracteres. No abre el cliente de correo. Genera un informe por condición y capturas a 320 y 1280 px. Si el marcado no permite identificar una función por proximidad de su título y hora, revisa el resultado manualmente. Valora recortes, contraste, composición y preferencia visual por separado.

### Control del instrumento

La [cartelera de referencia](reference/index.html) se creó localmente para probar el inspector. No es una respuesta de MiMo y queda fuera de la comparación. Pasó los controles a 320, 390, 768 y 1280 px. Consulta [las mediciones](reference/layout.json), [la captura móvil](reference/ronda-320.png) y [la de escritorio](reference/ronda-1280.png). La prueba automática introduce errores intencionales en una copia en memoria. La reanudación se comprueba mediante respuestas simuladas.

## Comprobación del evaluador con datos de 0.7.0

La [matriz histórica](historical-070.json) se reproduce con `node scripts/model-matrix.mjs evaluations/results/mimo-auto-r1`. Los [resultados originales](../mimo-auto-r1/README.md) corresponden a cuatro encargos y tres condiciones. El menú y la página existente aprobaron en las tres condiciones. En la landing y el portafolio los tiempos agotados impiden resolver los pares. En total hay seis empates y seis comparaciones pendientes. El resultado verifica la herramienta y no establece un beneficio de la versión actual.

## Evaluación visual independiente

La [revisión de Pausa](../../PROTOCOL.md#revisión-local-de-pausa) utiliza las dos páginas de 0.9.3 y no incluye puntuaciones sintéticas en la evaluación. La preferencia visual sigue pendiente.
