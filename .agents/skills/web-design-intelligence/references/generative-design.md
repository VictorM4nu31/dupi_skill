# Diseño generativo

Usa esta extensión de R13–R15 cuando una regla visual permita crear variantes relacionadas. Si basta una composición fija, conserva la solución más sencilla.

## De la fuente a la forma

Elige una propiedad reconocible del material y define cómo afecta a la composición. En un catálogo textil, por ejemplo, conserva el cruce de hilos de la muestra y varía su separación y color dentro de la paleta del tejido. Si la trama representa datos, conserva la correspondencia con los valores reales y limita el azar a rasgos decorativos.

Si se piden propuestas distintas, compara el mecanismo que organiza las formas o produce el movimiento. Cambiar sólo la semilla o la paleta cuenta como variante del mismo sistema. Distingue las constantes de identidad de los parámetros variables. Fija los intervalos según el espacio disponible, las zonas reservadas al texto y el detalle que se distingue en móvil. Si la paleta procede de imágenes, comprueba por separado los colores asignados a texto y controles con [R29](accessibility.md).

## Pruebas de variación reproducible

- Para reproducir un resultado guarda la semilla, los parámetros, los datos de entrada y el tamaño del lienzo. En una animación fija también el instante de comparación.
- Mantén la semilla al cambiar un parámetro y después cambia sólo la semilla. Revisa extremos y combinaciones conflictivas, como máxima densidad con la etiqueta más larga.
- Si una variante tapa contenido o rompe la identidad, corrige los límites del generador y vuelve a probar la semilla que falló. Elegir sólo una captura favorable deja el defecto en las demás variantes.
