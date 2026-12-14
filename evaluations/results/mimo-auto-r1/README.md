# MiMo con activación espontánea · 14 de diciembre de 2026

OpenCode 2.5.1 ejecutó `opencode/mimo-v2.6-flash-free` con los prompts del catálogo sin mencionar la skill. Se usaron sesiones nuevas, carpetas temporales separadas y servidores locales privados. Antes de cada encargo se consultó `GET /api/skill` en el servidor de la misma sesión. Cada inventory.json conserva los identificadores de su respuesta. La skill 0.7.0 se copió completa, sólo con SKILL.md, o se omitió. Los tres inventarios incluyen las herramientas internas de OpenCode. El permiso de skill sólo admitía web-design-intelligence.

La configuración permitió lectura, búsqueda por patrón y edición de los archivos del sitio, sin acceso al navegador, terminal o directorios externos. Las operaciones write y edit usan el permiso de edición. El evaluador independiente ejecutó Chrome después de la generación. El verificador de Talleres ahora prioriza el enlace dentro del landmark de navegación. El control repetía el mismo destino también en el contenido y se conserva su primer resultado en browser-original.json. Se volvió a comprobar con teclado en las tres variantes.

## Resultados

La [matriz](matrix.json) se regenera desde la raíz con `node scripts/model-matrix.mjs evaluations/results/mimo-auto-r1`. Las 48 aserciones del catálogo se distribuyen en 46 aprobadas y dos pendientes por ausencia del informe final de la landing. En cuatro sesiones se agotó el tiempo. La matriz mantiene esas tareas pendientes aunque los archivos satisfagan las aserciones comprobables.

| Caso | Completa | Núcleo | Control | Llamada a skill en completa y núcleo |
|---|---|---|---|---|
| Menú | Aprobado | Aprobado | Aprobado | No |
| Talleres | Aprobado | Aprobado | Aprobado | Sí |
| Landing | Tiempo agotado | Tiempo agotado | Aprobado | Sí |
| Portafolio | Aprobado | Tiempo agotado | Tiempo agotado | Sí |

En los dos portafolios interrumpidos, answer.md sólo contiene mensajes intermedios. Se excluyen los totales parciales de tokens y coste. El control del portafolio presenta 326 px de contenido a 320 px. Este fallo adicional de reflow queda en [browser.json](professional-portfolio/without-skill/browser.json). El catálogo de portafolio comprueba proyectos, contacto, enlaces y atribuciones.

### Contraste adicional

Se ejecutó accessibility a 320 y 1440 px. Se repitió la regla color-contrast de axe 4.10.3 dos segundos después de cargar cada página, sin desplazamiento y sin forzar movimiento reducido. Los archivos settled.json separan infracciones de elementos que necesitan revisión manual. El [portafolio con núcleo](professional-portfolio/core-only/settled.json) registró 18 infracciones por ancho. Una de ellas afecta al texto de la marca con razón 4,03 frente al mínimo 4,5. En la landing completa el pie de la ilustración dio un fallo inicial a 1440 px que no se reprodujo tras la espera ni con movimiento reducido. Los demás resultados incompletos requieren revisión manual.

## Cómo interpretar los archivos

- run.json conserva el encargo, las aserciones y sus evidencias. Las rutas inputs y output separan los materiales originales de los artefactos. Las respuestas finales disponibles están en answer.md.
- trace.json resume las herramientas y la telemetría de la CLI. Un evento skill completado acredita una llamada explícita a la herramienta. Una lectura genérica no identifica necesariamente qué recurso se abrió. Por ello las referencias leídas quedan sin cuantificar.
- Los tokens se calculan sumando input y output de los pasos registrados. Los contadores de caché quedan separados. La duración mide la sesión, incluye latencia del proveedor y puede verse afectada por la ejecución simultánea de hasta tres sesiones. Un importe informado de cero corresponde al perfil gratuito.
- En la landing se interrumpieron dos intentos preliminares de núcleo y paquete completo a los cinco minutos. En sus reintentos se alcanzó el límite ampliado de 900 segundos sin respuesta final. Se preservaron los archivos y la llamada skill observada en terminal. El tiempo de estas sesiones se estima desde la escritura del inventario. Las trazas parciales no se usan para calcular tokens.
- Las hojas RUN.md son plantillas del preparador. La valoración artística ciega sigue pendiente. Hay una sola muestra por combinación de tarea y condición. Los resultados describen estos casos, sin establecer causalidad ni una clasificación general de modelos.
