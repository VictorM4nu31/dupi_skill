# Umbral · Ensayo de concepto para 0.9.2

## Encargo común

> Propón la dirección artística web para Umbral, un archivo ficticio de tres fotografías en blanco y negro de la misma escalera a las 08:00, 12:00 y 17:00. La persona visitante quiere descubrir cómo cambia la sombra y elegir una hora para abrir su ficha. Sólo conocemos las horas y el tema, todavía no hay fotos disponibles. Explica qué se ve al entrar, cómo se relacionan las tres tomas y qué harías a 320 px. Elige una propuesta concreta. Máximo 170 palabras en español. Sólo concepto, sin código ni archivos.

## Método

Dos sesiones nuevas de OpenCode 2.5.1 con `opencode/mimo-v2.6-flash-free` en carpetas temporales distintas. Primero se copió la skill en `.agents/skills` y luego se usó un directorio vacío como control. El encargo omitió el nombre de la skill. El perfil solicitó permitir sólo la activación de web-design-intelligence y la lectura de su contenido. Se conservaron las respuestas y un extracto de eventos sin rutas personales.

## Criterios para comparar las respuestas

| Criterio | Evidencia buscada |
|---|---|
| Identidad | Una decisión visible que dependa de este archivo y de su tema. |
| Comparación | Qué permanece estable al cambiar de hora y cómo se percibiría la diferencia. |
| Acción | Cómo se selecciona una hora y cómo se abre su ficha. |
| Móvil | Qué se ve a 320 px y cómo se llega a las otras tomas. |
| Material pendiente | Distinción entre información real, recurso provisional y decisiones por verificar al recibir las fotos. |
| Alcance | Una dirección en español, máximo 170 palabras y sin implementación. |

Es una evaluación de propuestas escritas. No mide el atractivo de una interfaz terminada, la accesibilidad real ni la preferencia de usuarios. Una sola pareja de respuestas tampoco permite aislar el efecto de la skill.

## Qué cambió

Ambas propuestas iniciales recurrieron a un reloj solar. Después de leerlas, se añadió al núcleo una comprobación de coherencia entre entrada, acción y móvil. La guía artística incorporó una segunda idea basada en el sujeto, la revisión de supuestos sobre material ausente y la separación entre explorar y abrir. La tercera sesión usó el mismo encargo con esa revisión. Sirve para diagnosticar las instrucciones y no es un caso independiente.

| Respuesta | Comparación y ficha | Móvil y recursos pendientes |
|---|---|---|
| [Sin skill](without-skill.md) | Fotogramas alineados. La apertura se menciona sin precisar el control. | Apila las tomas y anima la sombra. Asigna posiciones concretas a cada hora sin fotografías. |
| [Primera versión](with-skill.md) | Regla horaria. Pasar el puntero abre una ficha, lo que dificulta explorar sin navegar. | Tres bandas y una silueta provisional. Asume encuadre y grano idénticos. |
| [Revisión](revised.md) | Usa los peldaños y el pasamanos para alinear las vistas. Distingue arrastre de apertura intencional. | Un encuadre y un selector vertical. Identifica la ilustración provisional, pero sigue suponiendo un punto de fuga común. |

Los [eventos resumidos](events.json) registran dos activaciones espontáneas y dos lecturas de la guía artística. En el control no se registraron herramientas. No se verificó el inventario global del cliente. Las tres respuestas respetaron el límite contando grupos separados por espacios con al menos una letra o cifra.

La tercera respuesta precisa la interacción, aunque falta definir una alternativa al arrastre y qué hacer si las fotos no se alinean. El motivo solar se mantuvo en las tres. La siguiente comprobación útil es un encargo independiente con material real y una evaluación visual de los resultados.
