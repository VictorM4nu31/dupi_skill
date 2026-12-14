Listo. Cambios en `existing-page/`:

**`talleres.html`** (nueva)
- Mismo esqueleto que Inicio: cabecera, nav `aria-label="Principal"`, `styles.css`, sin JavaScript.
- Índice de talleres con el primero publicado y el resto "en preparación".
- **Teñido con plantas** documentado: ficha (duración, fibras, mordiente, tintes), objetivo, materiales, proceso de 6 pasos (lavado → mordentado → extracción → tintura a 70-80 °C → reposo → lavado/ascado), resultados por planta y notas de archivo.

**`index.html`**
- Enlace a Talleres en la nav y una frase en el cuerpo que lo enlaza e indica que el primer taller documenta el teñido con plantas.
- Se conserva la nota editorial en inglés tal cual (`<p lang="en">English summaries are in preparation.</p>`), con su `lang="en"`.

**Registro** mantenido en todas las páginas: primera persona del plural, español neutro sin voseo ni tono coloquial ("Documentamos…", "Trabajamos…", "Registramos…").

**`styles.css`** ampliado con reglas mínimas (espaciado del nav, índice/proceso, ficha con borde de acento, separación del `article`) usando las mismas variables `--papel/--tinta/--acento`.

**`DESIGN.md`** anota las decisiones nuevas: Talleres también sin JavaScript y con tipografía/colores de `styles.css`, y el registro en primera persona del plural en todo el sitio.
