# Taller Tinta · Flujo breve de 0.9.1

Se repitió el [encargo de 0.9.0](../mimo-090-tintas/README.md) tras el [primer intento de 0.9.1](../mimo-091-tintas/README.md). Se usó OpenCode 2.5.1 con `opencode/mimo-v2.6-flash-free`, un límite de 900 s y sin acceso del modelo a navegador ni terminal. Una ejecución interrumpida externamente dejó sólo el [inventario](with-skill/inventory.json) y se excluye de los tiempos.

## Instrucción probada

> Para una página nueva autocontenida con contenido definido, usa este flujo breve en lugar de la tabla. Revisa el destino y los materiales aportados. Guarda primero el HTML semántico con el contenido y estilos esenciales, utilizable sin JavaScript. Añade la interacción en una segunda edición sobre ese archivo. Conserva los identificadores al reordenar, el foco de teclado y una alternativa sin movimiento. Aplaza las referencias y ejemplos hasta que surja un bloqueo concreto. Si lo hay, lee sólo la sección pertinente. Verifica y entrega según el apartado 5.

## Resultados

La [traza](retry/run.json) registra la activación espontánea de la skill. MiMo leyó motion.md, validation.md y seed-archive.html antes de escribir. La primera escritura ocurrió a los 305,8 s frente a 814,1 s con 0.9.0. Se denegó la escritura auxiliar de check.mjs. Tras seis ediciones entregó el [HTML](retry/index.html) y el [informe](retry/answer.md) en 585 s. No se conservó una instantánea de la primera escritura para comprobar si ya era útil sin JavaScript. Una ejecución completa no basta para atribuir la diferencia de tiempo a la instrucción.

Las [mediciones en Chrome](retry/layout.json) no muestran desbordamiento horizontal. A [320 px](retry/tinta-320.png) el primer dibujo empieza a 536 px del borde superior frente a 766 px en 0.9.0. A [1280 px](retry/tinta-1280.png) empieza a 491 px.

Al ordenar por tinta, la vista mostraba 01, 03, 02, 04 y el DOM conservaba 01, 02, 03, 04. Al activar movimiento reducido durante el cambio aún había dos animaciones en curso después de 100 ms. La [adaptación incluida en la skill](../../../.agents/skills/web-design-intelligence/assets/ink-order.html) mueve los nodos y cancela las animaciones al cambiar la preferencia. Se precisaron ambas instrucciones en la skill después del ensayo. La generación original permanece intacta. La [prueba de regresión](../../../scripts/ink-trial.test.mjs) exige las dos correcciones a la adaptación.
