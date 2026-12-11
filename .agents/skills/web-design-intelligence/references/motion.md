# Movimiento con propósito

Lee este archivo sólo si añades o modificas movimiento. No introduzcas animación para cumplir una lista estética.

Define para cada comportamiento: propósito, disparador, elemento afectado, estado final, interrupción y alternativa con movimiento reducido. Usa CSS o capacidades existentes; incorpora otra dependencia cuando una necesidad concreta lo justifique.

| Propósito | Comportamiento posible | Alternativa reducida |
|---|---|---|
| Mostrar cambio de estado | Transición breve del control afectado | Cambio inmediato conservando feedback |
| Abrir navegación | Aparición coordinada con el estado del menú | Menú inmediatamente utilizable |
| Explicar una relación | Transición entre dos estados reconocibles | Ambos estados o cambio directo con contexto |
| Presentar una imagen | Revelado único si ayuda a la narrativa | Imagen visible desde el inicio |

Mantén el contenido visible si el inicializador de animación falla. Evita depender de `opacity: 0` permanente en el estado base. No bloquees acciones hasta terminar una secuencia ni sustituyas el scroll normal sin una necesidad explícita.

Respeta [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion). Si la animación usa JavaScript, adapta también ese comportamiento, no sólo sus estilos. Las callbacks necesarias para completar un estado deben funcionar aunque se elimine la transición.

Comprueba interacción rápida, cancelación y cambio de tamaño. Evalúa el estado final y la operabilidad con movimiento reducido; una captura estática no verifica la secuencia completa. No prometas rendimiento basándote únicamente en usar transform u opacity.
