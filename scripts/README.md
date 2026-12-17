# Evaluador WDI · 1.1.0 en desarrollo

Desde la carpeta que contiene `scripts/` y `evaluations/`, usa Node.js 22 o posterior. Instala las dependencias fijadas y configura el navegador.

```powershell
npm ci --prefix scripts --ignore-scripts
node scripts/node_modules/playwright/cli.js install chromium
node scripts/design.mjs --help
node scripts/html-budget.mjs evaluations/fixtures/existing-page/index.html 4400
node scripts/design.mjs validate evaluations/fixtures/existing-page/index.html --widths 320,1440 --compact evidencia.json
```

Para un encargo de sólo HTML con límite de caracteres, pasa la respuesta completa a `html-budget.mjs` antes de extraer el código. Cuenta puntos de código Unicode, incluidos espacios y saltos de línea tal como se guardaron. Comprueba el doctype HTML5 al inicio y el cierre de html al final. Devuelve 0 si pasa, 1 si incumple el contrato y 2 si falla la lectura o el uso. No valida el contenido interno ni modifica archivos. Funciona con Node sin instalar dependencias.

Puedes omitir la descarga de Chromium si defines `WDI_BROWSER` con la ruta absoluta a Chrome o Chromium. El navegador ejecuta JavaScript local con la red desactivada. Usa únicamente HTML de confianza.

- `inspect`, `responsive` y `accessibility` revisan recursos, desbordamiento y reglas de axe. `validate` combina esos controles.
- `visual` mide composición y contraste. `compare` requiere dos o más páginas y el alcance `--scope same-site` o `--scope cross-project`. Las señales visuales requieren revisión humana.
- En cada ancho, `sameLayout` compara bloques consecutivos y `sameGroupLayout` compara la disposición de hermanos dentro de ellos (3 a 24 elementos visibles del mismo tipo entre `li`, `article` y `figure`, hasta 12 grupos). Un valor `false` indica que al menos un par cambia entre fila y columna. Un valor `null` indica evidencia insuficiente. Estas señales no cambian el dictamen estructural.
- `similarTypography` prioriza el primer h1 visible con texto dentro de main. Si falta, busca en la cabecera directa de body. Compara con el primer párrafo visible con texto de esa zona y, si falta en la cabecera, busca en main. Exige la misma decisión de mezclar familias CSS, menos de 100 de diferencia entre los contrastes de peso, hasta 0,02 em de diferencia en el espaciado del título y hasta 10 % de diferencia relativa en la proporción de tamaños. Devuelve `null` sin datos suficientes. Es una pista independiente del dictamen. Un pie de foto como primer párrafo puede distorsionarla.
- `repair` necesita `--output copia.html` en la carpeta del original. Sólo conserva una copia si pasa la validación automatizada.
- `report` recibe una carpeta de caso pareado del catálogo incluido, con inventarios, manifiestos y evidencia. Los resultados del autor se excluyen de la distribución.
- `node scripts/model-matrix.mjs ruta/iteracion` compara las tres condiciones del catálogo en iteraciones completas ya registradas. Usa carpetas con `with-skill`, `core-only` y `without-skill` por caso. Cada fila de `pairs` resta la referencia (`baseline`) de la condición. Los pares pendientes carecen de diferencias numéricas. La matriz no ejecuta modelos ni mide preferencia visual.
- `--compact` requiere un archivo JSON nuevo. Usa el campo `ref` con `node scripts/design.mjs detail evidencia.json /checks/0` para recuperar una observación.

Las auditorías devuelven 0 si aprueban, 1 ante fallos y 2 ante pendientes o errores. Comprueba también los pendientes cuando haya fallos. En compare, 0 indica un resultado informativo. En report, 0 indica que el resumen se generó correctamente.

## Comprobar las columnas de una galería

Si el diseño requiere una columna hasta 699 px y tres desde 700 px, selecciona las piezas de una sola galería y declara una cantidad por ancho único.

```powershell
node scripts/design.mjs responsive pagina.html --items ".galeria > article" --widths 320,699,700,1280 --columns 1,1,3,3
```

El control opcional `columnas` agrupa las cajas visibles con bordes superiores alineados (tolerancia de 1 px CSS) y registra el número de elementos por fila. Exige al menos una fila completa, admite una última fila parcial y detecta solapamientos. Una selección vacía falla. Un selector inválido deja la medición pendiente. Se espera a las fuentes y se solicita movimiento reducido.

Úsalo para filas regulares. Las composiciones escalonadas, las superposiciones deliberadas y las piezas que abarcan varias columnas necesitan revisión propia. Verifica por separado que esté presente todo el contenido. Sin estas opciones, `responsive` mantiene su comprobación de desbordamiento horizontal.

El archivo SHA256SUMS enumera los archivos originales de esta copia antes de instalar dependencias. La skill se distribuye por separado.
