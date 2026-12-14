He revisado el sitio: `index.html`, `styles.css` y `DESIGN.md`. Es una página mínima con tres tokens (papel, tinta, acento), tipografía Georgia y lectura sin JavaScript. Añado la ruta `talleres.html` reutilizando esos tokens.
He completado la ampliación en modo «Página»: una ruta nueva dentro de la identidad existente, sin tocar las decisiones previas.

**Qué cambió**

| Archivo | Cambio |
|---|---|
| `existing-page/talleres.html` | Nuevo. Página Talleres con el **Taller 01 · Teñido con plantas**: ficha del proceso (origen del color, fibras, fijación, variables), secuencia de 5 pasos, material de trabajo y lectura de resultados. |
| `existing-page/index.html` | Nav ampliada con enlace a Talleres y una sección que enlaza el teñido con plantas. Se conserva tal cual `<p lang="en">English summaries are in preparation.</p>`. |
| `existing-page/styles.css` | Reglas nuevas reutilizando `--papel`, `--tinta` y `--acento`: estado de nav activa con `aria-current`, ficha en `dl` en rejilla que colapsa a una columna bajo 34rem, ritmo de la lista de pasos. |
| `existing-page/DESIGN.md` | Integro las líneas existentes (tipografía y colores en `styles.css`, lectura sin JavaScript, nota inglesa = revisión editorial en curso) y añado la nota de las dos rutas. |

**Decisiones del registro conservadas**: la fuente de verdad de tokens sigue siendo `styles.css`, cero JavaScript y cero dependencias externas, y la nota editorial en inglés permanece en la portada.

**Qué comprobé** (revisión estática, leyendo los archivos): los cuatro destinos de enlace existen (`index.html`, `talleres.html`, `styles.css`), cada `aria-labelledby` apunta a un id real (`taller-01`, `talleres-h`), la nav marca la página activa en ambos sentidos, los encabezados siguen `h1 → h2 → h3`, y el contraste del acento `#843d24` sobre `#f8f3e8` es ≈7:1.

**Pendiente**: no hay shell, navegador ni el evaluador WDI (`scripts/design.mjs` no está distribuido en esta carpeta), así que no ejecuté build ni recorrido de navegación y no revisé capturas. Queda pendiente de verificación visual el reflow real de la ficha entre 544px y 600px y el foco de teclado en los enlaces de la nav.
