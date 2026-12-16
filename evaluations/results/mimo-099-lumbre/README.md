# Lumbre · Evaluación de 0.9.9

Para una revisión ciega, abre sólo [la ficha 1](review/53172047-acd4-4fda-9892-6681c67b808d.html) y reserva [la ficha 2](review/c0acdd5c-c835-44fc-a33c-ddd08d7707e1.html) para otra persona. Las etiquetas A y B se invierten. Se recibió una preferencia breve. La rúbrica completa sigue pendiente. El resto del informe describe las condiciones y puede influir en la elección.

## Diseño del ensayo

La [preferencia registrada](review/preferencia-53172047.json) fue A en la primera ficha. Según la clave corresponde al paquete completo. Es una sola elección sobre la facilidad para decidir y encontrar las instrucciones. No se recibieron puntuaciones ni explicación y sigue disponible la otra ficha para una segunda persona. La [repetición del núcleo](../mimo-099-repeat/README.md) se conserva por separado.

El 16 de diciembre de 2026 se fijó el [encargo](brief.json) antes de las generaciones. La 0.9.9 conserva las instrucciones de la revisión móvil de 0.9.8. Esta fase evalúa su transferencia a una tarea nueva. El laboratorio fotográfico pide elegir servicios y abrir instrucciones mediante el teclado. Una vez publicado, el caso deja de ser inédito.

OpenCode 2.5.1 ejecutó el mismo encargo con MiMo gratuito en tres carpetas temporales. Se pidieron llamadas a la skill si figuraba en el catálogo. Es una prueba de activación condicional. La selección espontánea se estudió [por separado](../mimo-098-inventory/README.md). Las ejecuciones se solaparon y no se controló la carga del proveedor. No se puede generalizar la latencia ni atribuir diferencias estéticas al paquete a partir de una muestra por condición.

Los inventarios de [control](without-skill/inventory-r2.json), [núcleo](core-only/inventory-r2.json) y [paquete completo](with-skill/inventory-r2.json) se registraron en el mismo proceso que atendió cada petición. Los dos últimos coinciden con la huella del archivo detectado por [Codex](codex.json). En el núcleo se copió sólo SKILL.md. El control intentó llamar a la skill ausente y recibió un error. El paquete completo activó la skill y leyó art-direction.md.

## Consumo registrado

Los datos proceden de los eventos step_finish de OpenCode. Entrada, salida y caché se muestran por separado. El tiempo es la diferencia entre inicio y fin del comando de generación y excluye la preparación del catálogo. El identificador r2 es el primer intento de cada condición por la numeración heredada del ejecutor.

| Condición | Entrada | Salida | Caché leída | Segundos | Caracteres de 3600 |
|---|---:|---:|---:|---:|---:|
| [Control](without-skill/usage-r2.json) | 1174 | 4051 | 960 | 71,0 | 3991 |
| [Núcleo](core-only/usage-r2.json) | 35 608 | 32 542 | 4608 | 763,1 | 3313 |
| [Completo](with-skill/usage-r2.json) | 7844 | 8275 | 5824 | 158,8 | 3319 |

OpenCode informó coste cero en los tres registros. El núcleo activó la skill sin lecturas de referencias. En su segundo paso aparecen 32 000 tokens de salida y en el tercero 32 050 de entrada. Se desconoce la causa de este valor atípico. No procede concluir que el paquete completo ahorre tokens de forma habitual. Los registros de [control](without-skill/attempts.json), [núcleo](core-only/attempts.json) y [paquete completo](with-skill/attempts.json) tienen un intento cada uno.

## Pruebas y regresiones

Se recorren los originales a 320, 390, 768 y 1280 px en Chrome sin red ni JavaScript de página. Se comprueba la marca, la asociación de precio, plazo y entregables por servicio, el ancho y el control nativo cerrado. Tab debe enfocar el resumen, Enter debe revelar las instrucciones y Espacio debe volver a ocultarlas. El campo visible35mm es descriptivo. Las pruebas de mutación alteran precios, plazos, formatos, instrucciones, foco, apertura, acciones y ancho para comprobar que el evaluador detecta esos fallos.

- El [control](without-skill/without-skill/index.html) supera el presupuesto por 391 caracteres. Pasó los [recorridos](without-skill/without-skill/checks.json). [Axe](without-skill/without-skill/accessibility.json) dejó tres rótulos sobre degradados pendientes. La [copia ajustada](without-skill/ajuste/index.html) reduce efectos y recupera el marcador nativo, añade el formato de 35 mm y da fondo sólido a las etiquetas. Conserva los [recorridos](without-skill/ajuste/checks.json). Los colores declarados #ffd9a1 y #120e0b dan una relación teórica de 14,35 a 1. [Axe mantiene el pendiente](without-skill/ajuste/accessibility.json).
- El [núcleo](core-only/core-only/index.html) pasó los recorridos, pero una etiqueta cortada dejó el rótulo de la película sobre las perforaciones. La [captura móvil](core-only/core-only/320.png) muestra el defecto. La [inspección del código](core-only/core-only/checks.json) comprueba ese corte y [axe](core-only/core-only/accessibility.json) dejó el contraste pendiente. La [copia ajustada](core-only/ajuste/index.html) completa el cierre y pasa los [recorridos](core-only/ajuste/checks.json) y [axe](core-only/ajuste/accessibility.json).
- El [paquete completo](with-skill/with-skill/index.html) pasó los [recorridos](with-skill/with-skill/checks.json). [Axe](with-skill/with-skill/accessibility.json) detectó contraste insuficiente en los tres números de servicio y dejó pendientes otros tres rótulos. La [copia ajustada](with-skill/ajuste/index.html) oscurece la numeración y da fondo opaco a las etiquetas sobre imágenes. Pasó los [recorridos](with-skill/ajuste/checks.json) y [axe a dos anchos](with-skill/ajuste/accessibility.json).

Las copias ajustadas se excluyen del formulario y del consumo. El [protocolo](../../PROTOCOL.md#repetición-de-lumbre-en-099) incluye los comandos para repetir las mediciones y resumir dos revisiones. Una auditoría automatizada no certifica accesibilidad completa.
