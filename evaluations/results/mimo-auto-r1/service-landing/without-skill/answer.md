Voy a revisar el proyecto para encontrar el brief adjunto.
El brief está claro. Voy a implementar la landing con tres archivos: `index.html`, `styles.css` y `script.js`.
Ahora corrijo el contraste en modo oscuro (blanco sobre verde claro):
No tengo terminal disponible, así que reviso el HTML con cuidado:
Corrijo un detalle de accesibilidad en el gráfico (el pie de figura quedaba oculto para lectores de pantalla):
Encontré dos problemas reales: dos elementos con doble clase `.contenedor` pisaban su propio padding (desalineando esas cajas con el resto), y `overflow-x: hidden` en `body` podía romper el `position: sticky` de la cabecera. Los corrijo:
He revisado todo el código y la implementación está completa. Resumen:

## Archivos creados

**`index.html`** — landing en español, ordenada según la prioridad del brief:

| Sección | Contenido |
|---|---|
| Portada | Titular claro + gráfico SVG propio (contenido disperso → estructura) + CTA a contacto |
| Aviso demo | "Todo el negocio y el contacto son ficticios… no se envían mensajes" |
| **Oferta** | Sesión de diagnóstico · Mapa de contenido · Propuesta de estructura |
| **Para quién** | Consultores y pequeños estudios, y qué *no* buscan |
| **Entregables** | "Se entrega" / "No se entrega" (sin precios, testimonios, ni métricas) |
| **Proceso** | 4 pasos: conversación → revisar materiales → pregunta principal → documento |
| **Contacto** | `hola@trazo.example` rotulada como dirección de demostración |

**`styles.css`** — móvil primero, sin fuentes ni recursos externos (todo SVG inline y `data:` URIs).

**`script.js`** — sin dependencias: menú móvil, sección activa, CTA fija.

## Cómo se cumple cada requisito

- **Contacto desde móvil**: botón "Ir al contacto" en portada, "Contacto" en el menú, y **barra fija inferior** que se oculta sola cuando la sección de contacto ya está a la vista (con `env(safe-area-inset-bottom)` para el iPhone).
- **Sin formulario falso**: solo un `mailto:` con aviso explícito de que la dirección no recibe mensajes.
- **320 px**: sin anchos fijos, grids de 1 columna, `word-break` en el correo, y comprobación de desbordamiento en consola.
- **Sin envíos externos**: cero peticiones de red (el favicon es un SVG embebido).
- **Contraste**: modo oscuro con texto oscuro sobre el verde claro, para no caer en blanco sobre verde.

## Dos fallos que detecté y corregí al revisar

1. **Desalineación de cajas**: el aviso demo y la caja de contacto tenían `class="contenedor …"`; su `padding` pisaba el del contenedor y las cajas sobresalían 32 px respecto al resto del contenido. Los he anidado en su propio `.contenedor`.
2. **`overflow-x: hidden` en `body`** habría convertido `body` en contenedor de scroll y roto el `position: sticky` de la cabecera. Lo he cambiado a `overflow-x: clip`, que recorta sin crear contenedor de scroll.

Nota: no dispongo de terminal en este entorno, así que no he podido abrir la página en un navegador; la verificación ha sido por lectura y revisión del código. Ábrela con doble clic en `index.html` para confirmar el resultado visual.
