# Análisis del proyecto

Sigue las instrucciones del proyecto reconocidas por el cliente. Empieza por las rutas, estilos, componentes y pruebas del área afectada. Amplía la inspección cuando una dependencia o decisión lo requiera. Conserva las convenciones útiles. Revisa los recursos aportados antes de proponer otros. Preserva los cambios no relacionados con el encargo; si existe un `DESIGN.md` o registro previo, intégralo en vez de sobrescribirlo, y no des por bueno su contenido sin contrastarlo con el código actual.

## R02 · Sólo análisis

Si pide revisar, auditar o recomendar, inspecciona en lectura y entrega hallazgos. No cambies el proyecto, instales paquetes ni publiques. Ante una revisión general empieza por la entrada, la acción principal y un recorrido representativo por tipo de pantalla. Explica la cobertura.

## R03 · Análisis del proyecto

Identifica instrucciones, manifiestos, rutas, componentes compartidos, tokens visuales, fuentes, recursos, estados y pruebas disponibles. Sigue las importaciones desde la vista afectada. En 3D localiza también el origen del modelo, la cámara, los eventos, el bucle de dibujo y el desmontaje. Amplía el análisis si una dependencia compartida implica otras rutas.

## R04 · Evidencia

Contrasta lo leído con la página ejecutada cuando sea posible. Para cada hallazgo indica prioridad por impacto, ruta o archivo, pasos, resultado observado, consecuencia y corrección verificable. Separa errores reproducidos, riesgos inferidos y preferencias. Si falta acceso, identifica exactamente qué quedó sin verificar.

## R05 · Analiza y mejora

Si se piden ambas cosas, registra primero la referencia, implementa dentro del alcance y repite el recorrido en las mismas condiciones. Informa lo corregido y lo pendiente. No te detengas en la propuesta.

Registra las condiciones según la [guía de validación](validation.md).
