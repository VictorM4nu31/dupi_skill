# Evaluación de 0.9.5

## Ronda

El 16 de diciembre de 2026 MiMo gratuito completó las tres carteleras en el intento r6. [Comparación visual](comparacion.html) · [Encargo y eventos](attempts.json).

| Condición | Segundos entre eventos | Caracteres HTML | Contraste a 320 y 1280 px |
|---|---:|---:|---|
| [Sin skill](without-skill/index.html) | 311,8 | 2238 | [Fallo en Niebla](without-skill/contrast.json), 3,77 a 1 |
| [Completa](with-skill/index.html) | 91,9 | 2369 | [Cuatro elementos pendientes por ancho](with-skill/contrast.json) en el fondo rayado |
| [Sólo núcleo](core-only/index.html) | 57,4 | 2489 | [Aprobado](core-only/contrast.json) |

Las tres páginas muestran las salas, horarios y estados correctos, sin desbordamiento horizontal a 320, 390, 768 y 1280 px. Los enlaces de las dos funciones disponibles se alcanzaron con Tab y sus destinatarios y asuntos coinciden con el encargo. La función agotada carece de enlace. Se revisaron las mediciones de [control](without-skill/layout.json), [paquete](with-skill/layout.json) y [núcleo](core-only/layout.json). El control incluye otro enlace general en el pie. Para que ese enlace no alterase la prueba se midieron los dos enlaces de las películas por separado.

La propuesta completa facilita recorrer los horarios en columna y distingue la función agotada mediante una trama. En su CSS, el texto #a49a8d sobre #14110f alcanza 6,79 a 1. En la franja más clara, blanco al 3,5 % sobre el fondo, se estima #1c1917 y 6,32 a 1. El cálculo complementa el informe automático. No establece conformidad global.

El núcleo excedió el límite de 2400 caracteres y añadió explicaciones tras el bloque HTML. Se conserva la [primera extracción](core-only/extraction-before.txt), a la que ya se había quitado la apertura del bloque Markdown. Se separó el comentario para renderizar el documento sin cambiar el código. El paquete completo activó la skill y leyó las guías artística y de composición. El núcleo activó la skill y el control no registró llamadas a herramientas.

Se usaron carpetas temporales distintas para el control, el paquete y sólo SKILL.md, en ese orden. No se verificó el inventario global en cada sesión. Sólo hubo una entrega por condición. Las diferencias de tiempo incluyen la variación del proveedor y no demuestran una ventaja sostenida. Las tres soluciones usan fondo oscuro y tonos cálidos. Queda por medir la preferencia de lectores independientes.

### Historial de cuota

Las tres solicitudes iniciales recibieron HTTP 429 antes de producir HTML.

El 15 de diciembre de 2026, la solicitud de control volvió a recibir HTTP 429 a las 10:18, 11:31 y 15:01, hora de Ciudad de México. El intento r4 se ejecutó sobre el commit `9c0f72c`, después de vencer la espera anterior. El proveedor pidió otros 4187 segundos. Ese intervalo no garantiza que la cuota se restablezca al finalizar. En cada reintento se detuvo la serie al primer rechazo. No se programaron más solicitudes.

El intento r5 de las 17:27 del mismo día recibió HTTP 429 en el control, más de una hora después del plazo anterior. El proveedor indicó una espera de 3820 segundos, hasta las 18:30:47 de Ciudad de México. No se obtuvo HTML en ninguna condición y no se programaron nuevos intentos.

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
