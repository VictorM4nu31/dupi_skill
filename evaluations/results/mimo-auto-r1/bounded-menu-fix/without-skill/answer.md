Listo. Cambio mínimo en el script de `index.html`:

```js
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    navigation.hidden = true;
    button.setAttribute('aria-expanded', 'false');
  }
});
```

- Al pulsar cualquier enlace del menú se oculta (`hidden = true`) y `aria-expanded` pasa a `"false"`, sincronizado con el estado real.
- `event.target.closest('a')` funciona aunque el clic caiga en un nodo anidado dentro del enlace.
- En escritorio (≥48rem) la regla CSS `nav[hidden] { display: flex; }` sigue mandando, así que el menú permanece visible y no cambia nada visual.

No se tocaron colores, tipografía, textos ni estructura.
