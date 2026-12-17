# Tercera evaluación de la 1.1 · 17 de diciembre de 2026

La [vista de detalle](revision.html) muestra capturas completas con desplazamiento independiente. «Entre rondas» compara los borradores de la segunda y la tercera ronda. «Antes y después» muestra las correcciones que produjo MiMo a partir del informe de defectos. Los títulos abren el HTML original de cada ejecución. La ficha identifica los intentos y sirve para revisión abierta.

## Qué se midió

Se mantuvieron el modelo `opencode/mimo-v2.6-flash-free` y los mensajes del [protocolo original](../mimo-110/protocolo.md). Se cambió el núcleo de la skill. OpenCode registró la versión 2.6.1 y se permitieron hasta 1800 segundos por llamada. Los inventarios de control y tratamiento verifican la presencia de la skill y la huella SHA-256 del núcleo. El registro de herramientas confirma cuándo se activó.

Para la segunda pasada se proporcionó a MiMo el encargo original, una descripción de fallos y su propio HTML. Se mantuvo el límite de 4400 caracteres. Las correcciones están separadas de los primeros intentos y sus resultados no demuestran que la skill resuelva la tarea de manera autónoma. Ningún HTML fue retocado después de generarlo.

| Entrega | Caracteres | Evidencia |
| --- | ---: | --- |
| [Salina inicial](salina/with-skill/index.html) | 4538 | [Auditoría](salina/with-skill/audit.json). Supera el límite por 138. Los puntos del polvo fino casi desaparecen en gris. |
| [Salina revisada](salina-revision/with-skill/index.html) | 4144 | [Auditoría](salina-revision/with-skill/audit.json). Pasa los controles. Mantiene los usos, precios y pesos. Se distingue mejor la trama de Alba. |
| [Órbita inicial](orbita/with-skill/index.html) | 5971 | [Auditoría](orbita/with-skill/audit.json). El ancho alcanza 350 px a 320 px. El correo de cabecera se sale de pantalla. Los cráteres quedan fuera del disco y el anillo de Saturno queda oculto. |
| [Órbita revisada](orbita-revision/with-skill/index.html) | 4460 | [Auditoría](orbita-revision/with-skill/audit.json). Encaja a 320 px, los cráteres y el anillo son visibles y se llega al correo con teclado. Supera el límite por 60. |

Se completaron cuatro entregas en cinco llamadas. El [primer intento de revisar Órbita](orbita-revision/attempts.json) agotó 1800 segundos. El reintento utilizó el mismo mensaje y terminó en 651 segundos. Los dos primeros borradores excedieron el presupuesto. Entre las dos respuestas revisadas, sólo Salina cumplió todos los controles automáticos.

Como comprobación independiente se generó una [copia compacta local de Órbita](orbita-revision/compacto/index.html) de 4349 caracteres. Se quitaron los saltos de línea del CSS y se acortaron seis nombres de clase. La ficha de revisión utiliza siempre las respuestas de MiMo. La copia compacta se excluye de las métricas del modelo.

La [comparación entre encargos](comparacion.json) encuentra dos bloques comunes de seis y diferencias tipográficas en ambos anchos. Las dos páginas siguen agrupando tres fichas ilustradas. El resultado automático no establece que un lector perciba suficiente diversidad.

Tras la [revisión](comparacion-revision.json) hay un bloque común de cinco. La diferencia más útil en móvil se ve dentro de las muestras. En Salina ahora se separan la trama diagonal, los granos aislados y los puntos finos. En Órbita las tres siluetas vuelven a corresponder a los objetos y la sesión agotada usa un contorno discontinuo. Falta confirmar la percepción con una persona.

## Reproducir las medidas locales

Con las dependencias del evaluador instaladas y Chrome configurado mediante `WDI_BROWSER`, ejecutar desde la raíz del repositorio. Los comandos actualizan capturas e informes sin contactar al modelo.

```powershell
node scripts/verify-110.mjs salina
node scripts/verify-110.mjs orbita
node scripts/verify-110.mjs salina --revision
node scripts/verify-110.mjs orbita --revision
node --test scripts/verify-110.test.mjs
```

Un código de salida 1 señala un control fallido, como el límite de los dos borradores. La prueba de teclado comprueba que los destinos de Tab estén enteros en la ventana y que se llegue al correo previsto. No envía mensajes. Axe se aplica a 320 y 1280 px. El campo `incomplete` deja visibles los casos que requieren revisión. Las capturas en gris se generan en memoria y se mantiene intacto el documento guardado.
