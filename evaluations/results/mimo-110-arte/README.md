# Dirección artística · Cuarta evaluación de la 1.1

El [comparador](revision.html) permite ver los dos estudios locales, los borradores de MiMo, cada revisión frente a su borrador y cada revisión frente al estudio local. Usa «En gris» para revisar las siluetas. «Tamaño real» mantiene los píxeles de la captura y permite desplazarse dentro de cada marco. Los títulos identifican el origen de cada propuesta.

## Preguntas de revisión

1. Al ocultar los nombres y el color, ¿dónde se mira primero en cada proyecto?
2. En Salina, ¿se diferencian las escamas del grano grueso y del polvo? ¿Cuánto cuesta la sal para pan?
3. En Órbita, ¿qué objeto corresponde a la sesión agotada? ¿A qué hora empieza la última sesión con plazas?
4. Para cada encargo, anota qué entrega te ayudó más, o indica empate o ninguna. Separa preferencia, identificación del dibujo y posibilidad de completar la tarea.

## Resultados sin edición manual

Se utilizaron OpenCode 2.6.1 y `opencode/mimo-v2.6-flash-free`, con un máximo de 1800 segundos por llamada. Los primeros intentos usaron los [mensajes originales](../mimo-110/protocolo.md). Se confirmó la activación de la skill en los dos. En Salina se leyeron además las referencias de composición y dirección artística. En Órbita se usó sólo el núcleo. Los estudios locales se guardaron fuera de las sesiones y no se incluyeron en los mensajes.

| Documento | Caracteres | Motivos completos a 320 × 800 | A 1280 × 800 |
| --- | ---: | ---: | ---: |
| [Salina de MiMo](salina/with-skill/index.html) | 4622 | 1/3 | 3/3 |
| [Órbita de MiMo](orbita/with-skill/index.html) | 5732 | 1/3 | 3/3 |
| [Salina local](salina/estudio/index.html) | 3211 | 3/3 | 3/3 |
| [Órbita local](orbita/estudio/index.html) | 3517 | 3/3 | 3/3 |

Cada archivo `motivos.json` registra el selector y las coordenadas de los tres elementos gráficos. Se cuenta un elemento cuando su caja tiene superficie y cabe verticalmente en la ventana inicial. El dato mide visibilidad geométrica, sin valorar el reconocimiento ni el gusto. Los adornos de pseudoelementos pueden superar esa caja.

- [Salina de MiMo](salina/with-skill/audit.json) separa las muestras con texto y repite los usos en un índice. La lámina indica una ampliación que el encargo no especificaba. La página excede el límite en 222 caracteres. Pasó las pruebas de ancho, teclado y axe.
- [Órbita de MiMo](orbita/with-skill/audit.json) conserva los cráteres y el anillo, pero las ilustraciones siguen dentro de tarjetas separadas. Repite las reservas y supera el límite en 1332 caracteres. El enlace del párrafo de reservas falla el contraste en los dos anchos. Pasó las pruebas de ancho y teclado.
- En los estudios locales se ensayaron dos relaciones. [Salina](salina/estudio/audit.json) coloca las texturas contiguas y separa los precios en una lista numerada. [Órbita](orbita/estudio/audit.json) usa una línea continua de astros con cifras horarias de mayor tamaño. Axe dejó el contraste de Órbita pendiente. Los pares de texto, títulos, estado y botones sobre sus fondos sólidos dieron 17,62, 11,75, 13,60 y 15,10 a 1 respectivamente. Las dos páginas son ejemplos de diseño y se excluyen del rendimiento de MiMo.

## Revisiones dirigidas

Los mensajes de revisión contienen el encargo, el HTML del modelo y observaciones concretas. Sirven para comprobar la respuesta a la crítica. Las composiciones sugeridas durante esta fase no son descubrimientos espontáneos del modelo.

- [Salina](salina-revision/attempts.json) recibió HTTP 429 por límite del servicio gratuito. Se registró una espera de 4236 segundos, hasta el 17 de diciembre de 2026 a las 12:43:02 de Ciudad de México. No se obtuvo HTML de esa llamada.
- [Órbita](orbita-revision/attempts.json) agotó 1800 segundos después de activar la skill. El segundo intento recibió HTTP 429 y una espera de 3971 segundos. Ninguna de esas dos llamadas produjo HTML.

### Reintentos del 18 de diciembre de 2026

Las dos llamadas con MiMo gratuito terminaron después de la espera indicada por el proveedor. Se mantuvieron los mensajes de revisión anteriores, el núcleo instalado y el máximo de 1800 segundos. El verificador contrastó el inventario de cada intento con la huella del núcleo. En Órbita hubo una llamada fallida a la herramienta de activación y después una activación correcta. Los HTML se conservaron tal como los entregó el modelo.

| Revisión dirigida | Tiempo | Caracteres | Motivos a 320 × 800 | A 1280 × 800 |
| --- | ---: | ---: | ---: | ---: |
| [Salina](salina-revision/with-skill/index.html) | 882 s | 3928 | 3/3 | 3/3 |
| [Órbita](orbita-revision/with-skill/index.html) | 941 s | 5684 | 2/3 | 3/3 |

- **Salina.** Las [tres muestras](salina-revision/with-skill/motivos.json) se alinean en una franja de 105 px de alto en móvil. Los textos de uso y peso se reducen a 11 px y persiste el índice de usos. Superó los [controles automáticos](salina-revision/with-skill/audit.json). Conviene valorar si la ganancia de espacio compensa el tamaño de lectura.
- **Órbita.** Una línea guía el recorrido entre las horas. La [tercera caja gráfica](orbita-revision/with-skill/motivos.json) termina a 809,69 px, aunque los dos puntos de la estrella doble ya se ven en la captura. La revisión supera el límite en 1284 caracteres. El [control de teclado y ancho](orbita-revision/with-skill/audit.json) pasó. Axe no detectó infracciones, pero dejó el contraste sin resolver a 320 y 1280 px. Las estrellas blancas del fondo fijo pueden coincidir con texto al desplazar la página.

Las revisiones cambian la distribución en la dirección solicitada. No prueban una mejora espontánea ni una preferencia humana. La revisión de Órbita sigue fuera del presupuesto.

## Repetir las comprobaciones sin consumir cuota

Con el navegador del evaluador configurado, ejecutar desde la raíz. Los originales de MiMo devuelven código 1 por los fallos registrados. Los comandos actualizan capturas y auditorías y dejan el HTML intacto.

```powershell
node scripts/verify-110.mjs salina --arte
node scripts/verify-110.mjs orbita --arte
node scripts/verify-110.mjs salina --arte --revision
node scripts/verify-110.mjs orbita --arte --revision
node scripts/verify-110.mjs salina --estudio
node scripts/verify-110.mjs orbita --estudio
node --test scripts/art-110.test.mjs
```
