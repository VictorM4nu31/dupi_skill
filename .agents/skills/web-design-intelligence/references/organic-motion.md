# Movimiento orgánico

Complementa [R31](motion.md) cuando la escena necesite variación continua o comportamiento colectivo. Usa las [pruebas reproducibles](generative-design.md#pruebas-de-variación-reproducible) para aislar cambios.

## Elige la variación según el efecto

- Para dispersar elementos independientes elige una distribución uniforme si todas las posiciones tienen el mismo peso, o una distribución concentrada si deben agruparse alrededor de un centro. Acota los valores extremos.
- Para una corriente, muestrea ruido coherente en posiciones próximas del espacio y del tiempo. La amplitud determina cuánto se desvía cada elemento y la frecuencia determina la rapidez del cambio. Avanza con tiempo transcurrido para evitar que la velocidad dependa de los fotogramas.
- Para un grupo que reacciona a su entorno, añade sólo las fuerzas necesarias. La separación evita aglomeraciones, la alineación coordina direcciones y la cohesión reúne al grupo. Calcula las respuestas desde el mismo estado inicial de cada paso antes de actualizar posiciones.

## Comprueba el comportamiento

Prueba agentes coincidentes, ausencia de vecinos y cambios bruscos del objetivo. Evita dividir por cero al normalizar distancias. Observa si el grupo se dispersa sin límite, vibra o queda atrapado en un borde. Si aumenta la población, mide el coste de buscar vecinos antes de introducir una partición espacial.
