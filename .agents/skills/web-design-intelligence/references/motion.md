# Movimiento con propósito

Consulta esta guía al analizar, añadir o modificar movimiento. No introduzcas animación para cumplir una lista estética.

## R31 · Conserva el estado y la operabilidad al interrumpir

## Interacción

Evalúa cada movimiento por su función. En una transición de interfaz debe entenderse el cambio de estado. En una animación expresiva identifica qué ritmo o deformación pertenece a la identidad y verifica que siga legible la acción principal. En una escena mixta evalúa por separado el mecanismo físico, el efecto gráfico y los controles.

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

Para objetos físicos consulta [movimiento natural](motion-realism.md). Para flujos o agentes consulta [movimiento orgánico](organic-motion.md).
