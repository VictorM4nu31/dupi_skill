# Fotorrealismo y materiales PBR

## R39 · Revisa proporciones, uniones y respuesta a la luz

### Decide qué detalle merece modelarse

- Elige una superficie dominante y una de contraste. Registra qué distingue cada acabado a la distancia de uso, la dirección del proceso de fabricación y una medida observable del detalle. Inspecciona una referencia autorizada si está disponible. Declara si sólo se aproxima el acabado.
- Trabaja en tres escalas. Modela las discontinuidades que recortan la silueta, añade relieve a juntas y poros, y controla con rugosidad las marcas que se leen al mover la luz. Orienta las vetas y el cepillado según la pieza. Limita desgaste y huellas a zonas plausibles de contacto. Si el objeto debe parecer nuevo, conserva ese estado.
- Examina una franja de reflejo durante el giro. Si el patrón se desliza, comprueba UV y coordenadas locales. Si parpadea en móvil, revisa filtrado, niveles de textura y frecuencia antes de aumentar el coste. Una veta debe conservar su dirección y escala al cambiar de cámara.
- Separa penumbra, contacto y rebote. Comprueba que la sombra nace en cada apoyo y se despega al elevarlo. Desactiva temporalmente la oclusión añadida para descubrir halos, manchas duplicadas y sombras pintadas que permanecen cuando el objeto cambia de posición.

## Revisión de realismo

1. Decide qué rasgo debe poder juzgarse en la entrega. Define una medida de referencia y comprueba proporciones, espesor, radios de canto, juntas y apoyos desde una segunda cámara. Modela las piezas que cambian la silueta o proyectan sombras. Reserva los mapas para detalle superficial.
2. Ajusta la respuesta física por material. En vidrio verifica volumen cerrado, paredes interior y exterior, índice de refracción, nivel del líquido y absorción según espesor. En metal distingue acabado y recubrimiento, orienta el cepillado. En tejidos y piel comprueba escala del grano, compresión en los apoyos y tensión de las costuras. Aplica sólo los criterios pertinentes.
3. Examina un plano general y un detalle a luz rasante. Mueve una fuente alargada y sigue su reflejo sobre los bordes. Corrige normales, reflejos discontinuos, intersecciones, repetición de texturas y sombras separadas. Mantén el sujeto enfocado y conserva detalle en brillos y negros. Evita añadir ruido o desenfoque general para disimular defectos.
4. Compara el render de referencia y la entrega final al tamaño real de teléfono y escritorio. Verifica textura tras compresión, contacto y separación del fondo. Si una mejora desaparece, modifica encuadre o iluminación antes de subir polígonos y resolución. Declara materiales procedurales, recursos externos, aproximaciones y límites del visor. Para una petición de 3D interactivo comprueba el cambio de perspectiva real con el modelo cargado.

## R40 · Contrasta el resultado con la referencia fotográfica

En una mejora, conserva una toma de control con la cámara, exposición y pose originales. Activa por separado material, iluminación y entorno cuando necesites atribuir el cambio. Revisa a tamaño de entrega y en detalle. Si también cambia la composición final, presenta la comparación global como resultado combinado. Registra qué se percibe, qué se pierde al reducir y qué sigue siendo una aproximación.

Para entornos completos de Blender, materiales PBR fotográficos, iluminación HDRI o sombras de contacto dinámicas, sigue el flujo de producción y validación. Demuestra qué contiene el archivo editable y qué resuelve el visor. Verifica procedencia, escala, contacto y coste antes de publicar una comparación.

## Producción fotográfica en Blender

1. **Adquisición.** Elige recursos fotográficos o escaneados según el acabado, la escala y la distancia de cámara. Guarda autor o proveedor, URL, licencia, tamaño y transformaciones por recurso. Verifica el permiso de redistribución antes de empaquetar. Identifica cualquier sustituto visual. Una textura de roca terrestre no acredita precisión lunar. Si no hay mapas fotográficos disponibles, explica el límite de los sustitutos.
2. **Escena editable.** Modela en Blender también el fondo, los apoyos, las estructuras y la geometría que recibe sombras. Separa el sujeto y cada escenario en colecciones o jerarquías identificables. Fija una escala coherente, cámara de revisión y luces. Guarda una vista inicial sin superposiciones. Empaqueta recursos o usa rutas relativas comprobadas. Reabre el archivo en una sesión limpia y comprueba cada escenario sin depender del código del visor.
3. **Superficies físicas.** Prepara UV a escala, separa islas y comprueba costuras con luz rasante. Conecta al Principled BSDF el color base en sRGB y los mapas de rugosidad, metalicidad y normales en datos lineales. Para normales tangentes usa la convención OpenGL y comprueba el canal verde. Verifica orientación, repetición, amplitud y reflejos. Distingue pintura dieléctrica de metal expuesto. Compara mapas activados y desactivados con la misma cámara y luz.
4. **Luz ambiental.** Usa un panorama de rango dinámico real, conserva valores lineales y alinea las fuentes principales con la orientación del entorno. Ajusta exposición, rebote y reflejos según la materia. En web prefiltra el mapa para reflejos de distinta rugosidad. Exporta la iluminación ambiental aparte si el formato no la incorpora. No sustituyas un HDRI por una imagen plana de fondo.
5. **Contacto.** Alinea la superficie de apoyo con el objeto antes de activar sombras. Define emisores y receptores. Ajusta volumen, resolución, sesgo y suavizado con vistas cercanas y lejanas. Comprueba que al mover objeto o luz se actualiza la sombra, sin separación, parpadeo ni manchas. Distingue la proyección direccional de la oclusión de corto alcance. No añadas sombra de suelo a objetos suspendidos sin receptor. Limita actualizaciones a cambios visibles.
6. **Entrega.** Inspecciona GLB, UV, mapas y jerarquías. No recrees los decorados en el navegador si el encargo exige que se modelen íntegramente en Blender. Mide bytes del archivo web real, incluidos los datos incrustados, y compara tiempos bajo las mismas condiciones. Comprueba pantalla pequeña, límites de memoria, transición y alternativa sin aceleración. Separa estimaciones, mediciones de laboratorio y rendimiento físico.
