No hay referencias adjuntas en la skill, así que trabajo con el registro y el CSS existentes.
Hecho. Cambios en `existing-page/`:

**`talleres.html`** (nuevo)
- Misma estructura que Inicio: `lang="es"`, sin JavaScript, `styles.css` existente.
- `Taller 01 · Teñido con plantas`: fibras y materiales, proceso en seis pasos (lavado, mordentado, baño de color, teñido, reposo, enjuagado) y registro de la sesión.
- Sin datos de negocio inventados: no hay fechas, precios ni plazas; la línea de fechas próximas queda como pendiente de confirmación.

**`index.html`**
- Añadido `Talleres` al menú (`aria-current="page"` en Inicio) y un párrafo de entrada que enlaza al taller de teñido con plantas.
- Conservada la nota `<p lang="en">English summaries are in preparation.</p>`, que sigue siendo el último elemento de portada.

**`styles.css`**
- Solo reglas añadidas; `:root`, `body`, `a` y `:focus-visible` intactos. Nueva cabecera flex, estado de página activo y estilos de la ficha de taller, todos con los tokens existentes.

**`DESIGN.md`**
- Líneas 1–4 sin tocar (tipografía/colores en CSS, sin JS, nota en inglés = revisión editorial). Añadida la sección `## Talleres` describiendo la nueva página.

**Comprobado:** los dos enlaces apuntan a archivos existentes, no hay `<script>`, la nota en inglés aparece solo en Inicio, todas las clases usadas están definidas en el CSS, y el contraste de `--acento`/`--tinta` sobre `--papel` es ~7:1 y ~11:1. **Pendiente:** no tengo navegador ni visión en este entorno, así que no he revisado el render visual ni el comportamiento de foco en pantalla; conviene abrir las dos páginas para confirmarlo.
