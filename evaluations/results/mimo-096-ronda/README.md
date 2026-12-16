# Ronda · Diversidad visual en 0.9.6

## Qué se compara

Se repitió el [encargo original](../mimo-095-ronda/attempts.json) con el mismo modelo gratuito de OpenCode. El [registro nuevo](attempts.json) corresponde sólo al paquete completo. Se mantuvieron el límite de 2400 caracteres, los datos de las funciones y las restricciones de recursos. El control y el núcleo de 0.9.5 siguen disponibles en el [informe anterior](../mimo-095-ronda/README.md). No se ejecutaron de nuevo.

Se comparan el dato que atrae primero la atención, el orden de lectura, la agrupación y la presencia de la acción en móvil. El color y la tipografía se valoran por separado. Dos respuestas individuales permiten localizar diferencias y fallos, pero no estimar con qué frecuencia se repetirá una solución.

## Resultado del 16 de diciembre de 2026

MiMo activó el núcleo sin leer otras referencias. La [entrega de 0.9.6](with-skill/index.html) ocupó 2349 caracteres y tardó 428 segundos entre eventos. El identificador r2 proviene de la numeración del ejecutor. Hubo una sola generación de 0.9.6. La [entrega anterior](../mimo-095-ronda/with-skill/index.html) ocupó 2369 caracteres y tardó 92 segundos. El orden de ejecución y la carga del proveedor no se controlaron.

| Aspecto | 0.9.5 | 0.9.6 |
|---|---|---|
| Móvil | [Hora a la izquierda, título a la derecha](../mimo-095-ronda/with-skill/ronda-320.png) | [Hora dominante sobre el título](with-skill/ronda-320.png) |
| Escritorio | [Filas separadas por líneas y enlaces de texto](../mimo-095-ronda/with-skill/ronda-1280.png) | [Bloques con borde y enlaces de ancho completo](with-skill/ronda-1280.png) |
| Identidad | Fondo oscuro, acentos ámbar y cabecera serif | Fondo claro, cabecera de palo seco y rojo |
| Continuidad | Orden cronológico, franjas sobre la sesión agotada | Se mantienen el orden y las franjas |

Las [mediciones](with-skill/layout.json) confirman los datos, los enlaces y el acceso por teclado a cuatro anchos. La nueva jerarquía se distingue incluso sin color, aunque la agrupación sigue siendo cronológica. En escritorio los enlaces se estiran demasiado. La [prueba de contraste](with-skill/contrast.json) dejó cuatro elementos sobre un fondo rayado sin resolver en cada ancho. El rojo #c22e1f de «Agotada» ofrece 4,65 a 1 sobre #efe8db y sólo 4,13 a 1 sobre #e4dbcb.

### Adaptación posterior

La [copia corregida](adaptada/index.html) conserva el orden, usa tres columnas cuando hay espacio y limita los enlaces al tamaño de la etiqueta con relleno. El rojo #aa231a alcanza 5,81 y 5,16 a 1 sobre las dos franjas, por cálculo de luminancia relativa. El [informe de axe](adaptada/contrast.json) conserva los pendientes del fondo. La copia tiene 2375 caracteres y pasó las [comprobaciones funcionales](adaptada/layout.json). [Móvil](adaptada/ronda-320.png) y [escritorio](adaptada/ronda-1280.png). La recomendación sobre tramas y enlaces se incorporó a la guía después del ensayo.

## Ejercicio independiente

El [comparador de tres vistas](../../../.agents/skills/web-design-intelligence/assets/ronda.html) es un ejemplo local creado después de iniciar la prueba. No estaba en la copia de la skill que recibió MiMo. El enlace al ejercicio también se añadió después. La versión por hora da prioridad a cifras alineadas. La alfabética centra los títulos y separa las películas con una marca tipográfica. La vista por sala crea grupos y los apila en móvil. El interruptor de escala de grises permite inspeccionar cada composición sin depender de su matiz.

Se verificó el orden de los nodos y la conservación de títulos, horarios, salas y enlaces mediante teclado a 320, 390, 740, 741 y 1280 px. También se probó la presentación estática. La revisión con axe en las tres vistas a 320 y 1280 px no reportó infracciones automáticas. No se midió el tiempo que tardan lectores reales en resolver cada tarea.
