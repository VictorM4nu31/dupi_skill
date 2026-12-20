# Movimiento con propósito

Lee este archivo sólo si añades o modificas movimiento. No introduzcas animación para cumplir una lista estética.

## Movimiento natural

- Describe qué causa el movimiento, dónde está el apoyo o pivote y cómo se detiene. Usa magnitudes reales si se conocen. Para una rotación a velocidad constante convierte revoluciones por minuto a radianes por segundo con ω = rpm × 2π / 60. Integra usando el tiempo transcurrido y conserva la fase al cambiar de velocidad.
- Distingue un mecanismo continuo de una pieza accionada a mano. Conserva el impulso cuando corresponda. Para un giro amortiguado conserva posición y velocidad al invertir el destino, limita el recorrido a la articulación y detén el cálculo al asentarse. Evita rebotes, flotación, balanceo constante y deformaciones elásticas sin causa física.
- Mantén escala y perspectiva estables. Usa una cámara fija para apreciar la mecánica. Si necesita moverse, elige un único gesto contenido, con entrada y salida suaves, horizonte estable y paralaje coherente. No animes simultáneamente cámara, producto y tipografía por defecto.
- Comprueba el contacto con la superficie, las sombras y reflejos durante la acción. Un objeto rígido conserva su volumen. La luz sigue a su emisor y las piezas unidas comparten la transformación del pivote. Reencuadra antes de cortar una silueta al girar el teléfono.
- Revisa inicio, trayecto, inversión y reposo en movimiento. Prueba pausa, retorno de pestaña y cambio de preferencia. Evita que el tiempo oculto provoque saltos. Con movimiento reducido muestra la pose elegida directamente y conserva los controles utilizables. No dejes un bucle activo cuando nada cambia.

## Mecánica y comprobación temporal

1. Define una referencia medible por pieza móvil. Especifica eje, unidades, velocidad nominal, margen de giro, punto de apoyo y condición de reposo. Para mecanismos acoplados establece qué elemento arrastra a los demás y en qué orden se libera cada contacto.
2. Integra la evolución a partir de tiempo real y conserva fase y velocidad al cambiar la orden. Usa un reloj absoluto si el objeto indica la hora. Para mecanismos con rozamiento separa arranque, régimen estable y frenado. Si hay una articulación manual, limita su recorrido y amortigua el final sin atravesar las piezas vecinas.
3. Revisa la escena desde una cámara quieta. Las sombras de contacto, reflejos y oclusiones deben responder al cambio de posición. Una fuente móvil modifica la dirección y extensión de la luz sobre el entorno. Evita que la iluminación pintada en la textura gire junto con el material.
4. Graba la interacción con los mismos cálculos de movimiento que el visor. Prueba inversión a mitad de recorrido, pausa, reanudación, giro de pantalla y preferencia de movimiento reducido. Comprueba la distancia recorrida en un intervalo conocido a dos frecuencias de actualización. Declara cualquier tiempo simulado usado para comparar vistas.

## Interacción

Define para cada comportamiento: propósito, disparador, elemento afectado, estado final, interrupción y alternativa con movimiento reducido. Usa CSS o capacidades existentes; incorpora otra dependencia cuando una necesidad concreta lo justifique.

| Propósito | Comportamiento posible | Alternativa reducida |
|---|---|---|
| Mostrar cambio de estado | Transición breve del control afectado | Cambio inmediato conservando feedback |
| Abrir navegación | Aparición coordinada con el estado del menú | Menú inmediatamente utilizable |
| Explicar una relación | Transición entre dos estados reconocibles | Ambos estados o cambio directo con contexto |
| Presentar una imagen | Revelado único si ayuda a la narrativa | Imagen visible desde el inicio |

Mantén el contenido visible si el inicializador de animación falla. Evita depender de `opacity: 0` permanente en el estado base. No bloquees acciones hasta terminar una secuencia ni sustituyas el scroll normal sin una necesidad explícita.

Respeta [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion). Si la animación usa JavaScript, adapta también ese comportamiento, no sólo sus estilos. Las callbacks necesarias para completar un estado deben funcionar aunque se elimine la transición.

En escenas generadas con JavaScript, acota velocidad y desplazamiento. Para un movimiento que sigue un objetivo, amortigua la llegada y define cuándo detenerlo. Libera partículas caducadas. Suspende el dibujo fuera de pantalla y al ocultarse la pestaña. Al regresar, reinicia la referencia temporal y verifica que sólo haya un ciclo activo. Al desmontar, cancela el ciclo y retira observadores.

Con movimiento reducido muestra directamente la composición informativa. Si esa preferencia cambia durante la escena, detén la simulación y conserva el contenido y el foco. Prueba entrada, interrupción, salida y regreso. Evita añadir un motor de física para una transición sencilla.

Comprueba interacción rápida, cancelación y cambio de tamaño. Evalúa el estado final y la operabilidad con movimiento reducido; una captura estática no verifica la secuencia completa. No prometas rendimiento basándote únicamente en usar transform u opacity.

Cuando se interrumpa una transición, continúa desde la posición visible. Conserva el foco y comprueba que el estado final coincide con el anunciado.

Si reorganizas una lista, conserva la identidad de los elementos y sincroniza el DOM con el orden visible. Deja los controles fuera del grupo que se mueve. Comprueba interrupción con Escape, teclado y movimiento reducido.
