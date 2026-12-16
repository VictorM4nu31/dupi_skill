# Piloto 1.1 · Salina y Órbita

Para evaluar sin conocer las versiones, abre primero la [ficha de revisión](revision.html). Revisa ambas anchuras y descarga las respuestas antes de leer este informe. El orden de las opciones queda fijado en la ficha. Es una ocultación visual, las rutas de los archivos sí contienen la versión.

## Resultados del 16 de diciembre de 2026

Se usó el [protocolo previo](protocolo.md) con OpenCode 2.5.1 y MiMo gratuito. Las cuatro respuestas registran activación solicitada y completada. Salina 1.1 sólo activó la skill. Las otras tres también leyeron las referencias de composición y dirección artística. Los resultados describen el uso asistido, sin medir el descubrimiento espontáneo.

| Entrega original | Caracteres de HTML | Tiempo de respuesta | Comprobación con axe a 320 y 1280 px |
| --- | ---: | ---: | --- |
| [Salina 1.0](salina/1.0.0/with-skill/index.html) | 4469 | 593 s | Contraste insuficiente en «Pedidos» |
| [Salina 1.1](salina/1.1.0/with-skill/index.html) | 4394 | 813 s | Sin infracciones ni pendientes |
| [Órbita 1.0](orbita/1.0.0/with-skill/index.html) | 4253 | 751 s | Sin infracciones ni pendientes |
| [Órbita 1.1](orbita/1.1.0/with-skill/index.html) | 7631 | 199 s en el reintento | Sin infracciones detectadas. Revisión de «Agotada» |

Hubo cinco llamadas. El [primer intento de Órbita 1.1](orbita/1.1.0/attempts.json) alcanzó el límite de 900 s después de activar la skill. Se completó Órbita 1.0 y se repitió la 1.1 con el mismo mensaje y límite. En ese reintento se conservó la [respuesta con delimitadores Markdown](orbita/1.1.0/with-skill/response.md) además del HTML extraído. El exceso de 3231 caracteres se calcula sin los delimitadores.

## Lectura y tareas

- **Salina.** Las dos páginas enlazan desde «Pan» hacia Alba, 150 g y 85 pesos. La 1.1 coloca el precio junto al nombre y distingue los granos por su forma, aunque las escamas blancas se pierden sobre el fondo claro. La 1.0 usa una trama diagonal más visible. Ambas conservan un índice por uso seguido de tres fichas.
- **Órbita.** Las dos permiten reservar Gemelas a las 22:30, con cuatro plazas y 30 minutos. Saturno carece de enlace de reserva. La 1.0 aplica el mismo verde a disponibilidad y agotamiento. La 1.1 diferencia Saturno con una trama, texto y una ilustración desaturada. El resumen inicial aporta la duración, aunque retrasa la primera reserva en móvil.
- **Diversidad.** La [1.0](1.0.0-comparison.json) comparte dos de tres bloques entre sectores y la [1.1](1.1.0-comparison.json) uno de cinco según la subsecuencia común. Ninguna activa el aviso de repetición sostenida. En ambas, la relación tipográfica medida difiere entre sectores en los dos anchos. Aun así, las dos páginas de la 1.1 comparten fondo crema, cabecera con serifas espaciadas, resumen y tres fichas ilustradas. El recuento de bloques depende del marcado y no demuestra mayor originalidad.

## Verificación y límites

Se midió el ancho del documento a 320, 390, 768 y 1280 px. Ninguna entrega tuvo desplazamiento horizontal. Se recorrieron los enlaces con Tab a 320 y 1280 px, sin enviar correos. Las cuatro páginas permiten llegar al correo correcto. En Salina 1.1 el último enlace del pie termina en 800,48 px en una ventana de 800 px de alto. Las tres acciones de pedido quedan enteras al recibir el foco.

En Órbita 1.1 axe dejó pendiente la trama de «Agotada». El texto #1a1916 tiene contraste de 14,40 a 1 sobre #efe8d8 y de 11,91 a 1 sobre #ddd4bd. Esta comprobación cubre los dos fondos de la trama. No certifica la accesibilidad integral.

Durante el análisis se corrigió el evaluador para buscar el título en la cabecera global cuando falta en main. Antes de la corrección, la comparación de la 1.0 quedaba sin datos suficientes. Las cuatro páginas se midieron con el mismo evaluador corregido. Los HTML originales se conservaron. En cada carpeta se incluyen inventario, intentos, consumo y, bajo `with-skill`, capturas, `audit.json` y `keyboard.json`.

**Decisión provisional.** Mantener la 1.1 en desarrollo. Priorizar el cumplimiento del presupuesto de salida y verificar que los elementos que identifican cada textura se vean en gris. Una sola entrega por versión y sector, con un reintento, no permite concluir que la 1.1 sea más creativa o fiable.
