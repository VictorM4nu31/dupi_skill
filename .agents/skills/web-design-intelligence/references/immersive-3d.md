# Diseño web minimalista inmersivo con Blender

Cuando el encargo incluya una experiencia web 3D, aplica diseño inmersivo con Blender y movimiento. Define qué explica el volumen, conserva una vista estática y comprueba el recorrido con y sin aceleración gráfica. Mantén el 3D opcional para los demás proyectos.

## R34 · Justifica el volumen por lo que permite observar

## Elegir la escena

Describe qué podrá entender o manipular el visitante y qué acción HTML debe poder completar de inmediato. Si el volumen sólo aporta identidad, trátalo como decorativo. Compara la composición plana con una escena que use profundidad para mostrar escala, forma o cambio de estado. Mantén una jerarquía clara, una luz dominante y espacio libre para leer. No impongas fondos oscuros, una esfera flotante, movimientos perpetuos ni un lienzo a pantalla completa.

En varios proyectos cambia la relación entre objeto y tarea. Prueba una pieza de producto junto al catálogo, una vista longitudinal que acompañe una ruta o una secuencia que explique la iluminación. Son posibilidades. Conserva los hechos y evita presentar una recreación como un producto exacto o una simulación a escala.

## R35 · Verifica la experiencia activa y la alternativa

## Interacción y coste

Vincula la respuesta visual a una acción comprensible. Ofrece una alternativa al arrastre, al puntero y al gesto táctil cuando sean necesarios para operar. Evita capturar el desplazamiento vertical. Mantén foco y contraste en todos los estados. Aplica [movimiento reducido](motion.md), detén el dibujo en reposo y fuera de pantalla, limita la densidad de píxeles y libera recursos al desmontar.

Reutiliza el visor existente si lo hay. Carga sólo lo visible, comparte mallas y materiales y mide por separado escena, visor, vista previa y total transferido o tamaño local. Distingue bytes en disco, caché y tráfico real. Ajusta el detalle según el dispositivo y el beneficio visible. Si el coste domina, ofrece activación voluntaria o una vista estática.

## Evidencia

En el registro de diseño enlaza fuentes, licencias, modelo, exportación y capturas. Compara a 320 y 1280 px con los mismos datos y controles. Comprueba el primer encuadre, los extremos de interacción, teclado, tacto, cambio de tamaño y movimiento reducido. Fuerza un fallo de carga o desactiva WebGL y repite la acción principal. Comprueba que realmente cambia el modelo en la versión activa. Distingue emulación y hardware real. Anota pérdidas de legibilidad, espacio y coste, además de los aciertos.

Para modelar consulta [Blender](blender.md). Para manipular geometría en el navegador aplica [tiempo real](realtime-3d.md).
