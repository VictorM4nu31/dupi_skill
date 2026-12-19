# Sexta ronda · DeepSeek gratuito y límite de longitud

18 y 19 de diciembre de 2026 · OpenCode 2.6.1 · `opencode/deepseek-v4.1-flash-free` · skill 1.1 en desarrollo.

## Generaciones

| Encargo | Configuración | Resultado |
| --- | --- | --- |
| [Órbita](orbita-default/attempts.json) | Predeterminada | `output-limit` |
| [Órbita](orbita-low/attempts.json) | `#low` | `output-limit` |
| [Nudo](nudo/attempts.json) | `#low` con indicación de recuento externo | `output-limit` |
| [Salina](salina/attempts.json) | `#low` con indicación de recuento externo | `output-limit` |

En la última prueba, el 19 de diciembre, [OpenCode registró](salina/usage.json) 96 033 tokens de razonamiento acumulados y coste cero. Ninguno de los cuatro intentos produjo HTML evaluable. La tasa de cumplimiento de longitud queda sin determinar.

OpenCode registró un límite interno de generación. Sin documento final no se puede medir el cumplimiento de los 4400 caracteres, verificar la activación con el registro disponible ni solicitar una revisión del HTML. El identificador `r2` en la primera carpeta proviene del contador heredado de Ronda. Se corrigió para iniciar los nuevos ensayos de DeepSeek en `r1`.

La [ficha de lectura](revision.html) muestra exclusivamente estudios locales. Permite revisar tres encargos en color y gris a 320 y 1280 px y abrir cada HTML para comprobar los enlaces con teclado.

## Método

Los tres encargos proceden de los pilotos de MiMo. Cambiaron tanto el modelo como las instrucciones de la skill. Esta ronda permite comprobar el cumplimiento en estos casos concretos. No aísla el efecto de la nueva instrucción.

Cada sesión guarda el encargo, la huella del núcleo y las herramientas utilizadas en `attempts.json`. El inventario de OpenCode permite comprobar la instalación. La activación exige además una llamada completada a la skill.

El recuento de `budget.json` usa los puntos de código de `with-skill/response.txt`, con espacios, saltos de línea y posibles delimitadores. Se unen los eventos de texto con un salto de línea. Se comprueban por separado la longitud máxima de 4400 y los extremos del documento HTML. El auditor compara el archivo de vista previa con el HTML extraído antes de abrirlo.

Si falla el contrato de salida, se permite una revisión en una sesión independiente. Ante un exceso se solicita un objetivo de 3740 caracteres, el 85 % del máximo. La revisión conserva el encargo e incorpora la respuesta completa y el recorte calculado. Ninguna revisión sustituye la primera medición.

## Reproducción

Desde la raíz, en una copia sin registros previos, con OpenCode configurado y acceso al modelo gratuito, usar `node scripts/deepseek-110.mjs --run orbita nudo salina`. El script actual selecciona `#low` y añade una regla de proyecto para estimar por bloques sin contar a mano. Se detiene ante una generación bloqueada. Para revisar un caso con HTML fuera de contrato, usar por ejemplo `node scripts/deepseek-110.mjs --review salina`. Los dos comandos pueden consumir cuota.

Cuando exista un documento, se podrá comprobar sin llamar al modelo con `node scripts/html-budget.mjs evaluations/results/deepseek-110/orbita/with-skill/response.txt 4400` y `node scripts/verify-110.mjs orbita --deepseek`. Sustituir el nombre según el encargo y añadir `--revision` al segundo comando para una revisión existente. La auditoría requiere Playwright y Chromium o la ruta de Chrome en `WDI_BROWSER`.

## Distribución preliminar

Archivos locales generados en `dist/` el 19 de diciembre. Se comprobó el CRC de los ZIP y la igualdad byte por byte con los archivos del directorio de origen. El sufijo identifica esta compilación de prueba. La versión interna sigue siendo 1.1.0 en desarrollo.

| Archivo | Archivos incluidos | SHA-256 |
| --- | ---: | --- |
| `web-design-intelligence-1.1.0-preview.2.zip` | 15 | `a36aab66844beccc10868d20fa5170350b2a198d415e72cdf57f2b2370a9c8f5` |
| `wdi-evaluator-1.1.0-preview.2.zip` | 23 | `266975fd8bf56bbbb33e45d460e1cb6d539c96835edab4c0132c9834a1872493` |
