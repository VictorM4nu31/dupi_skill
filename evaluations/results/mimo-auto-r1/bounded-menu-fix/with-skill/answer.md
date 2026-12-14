Listo. Cambio mínimo, sólo en el script de `index.html`:

- Al hacer clic en cualquier enlace de `#navigation` se ejecuta `closeMenu()`, que pone `navigation.hidden = true` (el menú se cierra) y fija `aria-expanded="false"` en el botón, reflejando el estado real.
- El listener se registra sobre los enlaces existentes al cargar la página, así que funciona tanto con `Proyectos` como con `Contacto`.

No se tocó nada más: colores, tipografía (`Georgia`, `#20352d`, `#f4eee2`), textos, HTML y el resto de la lógica del botón siguen iguales.
