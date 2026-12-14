Listo. Cambio mínimo en el script de `index.html` (líneas 44-50):

- **`navigation.addEventListener('click', ...)`**: al hacer clic en cualquier enlace del menú (`event.target.closest('a')`) se llama a `closeMenu()`, que pone `navigation.hidden = true` y actualiza `button.setAttribute('aria-expanded', 'false')`.
- El menú queda cerrado y el atributo `aria-expanded` refleja el estado real en ambos sentidos (abrir y cerrar).

No se tocaron estilos, colores, tipografía, textos ni la estructura del documento; el comportamiento en escritorio (`min-width: 48rem`) sigue intacto.
