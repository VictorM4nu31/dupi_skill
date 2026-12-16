# Telar · Diversidad visual en 0.9.7

En el [comparador local](comparacion.html), busca primero la trama de Delta y luego las dos piezas de lino. Alterna el ancho y desactiva el color. Comprueba si se distinguen las tareas por el orden y la proximidad de las muestras. Los enlaces a los originales permiten comprobar el tamaño de lectura real.

## Generaciones sin activación solicitada

El 16 de diciembre de 2026 se usó OpenCode 2.5.1 con `opencode/mimo-v2.6-flash-free`. Cada ejecución tuvo su propia carpeta temporal con una sola versión disponible. Se reutilizó `runRonda` con la condición `with-skill` y el mismo encargo de Telar. El identificador r2 corresponde a la primera ejecución del registro. Ambos registros tienen `tools: []`. No hay evidencia de que el modelo haya leído las instrucciones de ninguna de las dos versiones.

| Paquete disponible | Caracteres de 3800 permitidos | Composición observada |
|---|---:|---|
| [0.9.6](0.9.6/attempts.json) · [original](0.9.6/with-skill/index.html) | 4915 | A presenta tres columnas desde los anchos ensayados de 768 y 1280 px. B conserva bandas apiladas. A 320 y 390 px ambas se recorren verticalmente. El resumen del lino cierra cada propuesta. |
| [0.9.7](0.9.7/attempts.json) · [original](0.9.7/with-skill/index.html) | 4613 | A coloca la trama junto al texto. B la extiende encima. Las dos anuncian el lino al inicio y repiten Cala, Bruma y Delta en una columna a los cuatro anchos. La espiga dibujada parece una malla cruzada. |

Ambas entregas exceden el presupuesto. Las diferencias entre respuestas individuales no permiten atribuir una mejora al cambio de versión.

## Activación solicitada

En un [tercer intento](solicitada/attempts.json) se pidió explícitamente activar la 0.9.7 y consultar la guía de dirección artística antes del mismo encargo. OpenCode alcanzó el límite local de 900 segundos. Se anotó manualmente el error ETIMEDOUT porque el ejecutor terminó antes de escribir el resultado. Faltan tanto el HTML como una confirmación de lectura. Este intento queda fuera del comparador.

## Referencia manual

El [ejemplo independiente](referencia/index.html) conserva las tres piezas y sus tramas. A es un índice alfabético. En B, la cabecera de lino abarca Cala y Delta, junto a Bruma bajo algodón. A 320 px se pueden comparar las tres tramas sin desplazamiento lateral. La elección depende de si interesa localizar un nombre o comparar materiales.

## Verificación

Chrome sin red ni JavaScript de página, a 320, 390, 768 y 1280 píxeles CSS. Se guardaron capturas completas en los dos extremos y coordenadas de las piezas en orden de documento. El ancho del documento coincidió con el de la ventana para [0.9.6](0.9.6/with-skill/layout.json), [0.9.7](0.9.7/with-skill/layout.json) y la [referencia](referencia/layout.json). Las coordenadas permiten revisar agrupaciones incluso en una página con dos secciones. El evaluador general requiere al menos tres bloques para emitir una comparación estructural.
