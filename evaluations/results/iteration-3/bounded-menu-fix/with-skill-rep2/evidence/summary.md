# Evidencia — corrección del menú móvil

Fecha: 2026-12-12
Alcance: solo `index.html` (modo Ajuste). Sin cambios de colores, tipografía, textos ni estructura.

## Cambio exacto

En el `<script>` de `index.html`, se sustituyó el comentario del fixture por listeners sobre los enlaces del nav:

```js
navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.hidden = true;
    button.setAttribute('aria-expanded', 'false');
  });
});
```

No se llama a `preventDefault()`: la navegación por ancla sigue ocurriendo.

## Comprobaciones

| Check | Ruta y estado | Método / entorno | Estado | Evidencia | Límite |
|---|---|---|---|---|---|
| Abrir menú actualiza `aria-expanded` | `/` móvil 390×844, menú cerrado → abierto | Chrome headless vía CDP (sin Playwright instalado), click programático en `#menu-button` | aprobado | `verification.json` (`afterOpenClick`: hidden=false, ariaExpanded=true), `menu-open.png` revisada | Solo viewport 390×844 |
| Click en «Proyectos» cierra y pone `aria-expanded="false"` | `/` móvil, `#proyectos` | Id., click en el enlace | aprobado | `verification.json` (`afterProyectosLink`: hidden=true, ariaExpanded=false, hash=#proyectos), `menu-closed-after-proyectos.png` revisada | Click programático, no gesto táctil real |
| Click en «Contacto» cierra y pone `aria-expanded="false"` tras reabrir | `/` móvil, `#contacto` | Id., reapertura con el botón y click en el enlace | aprobado | `verification.json` (`afterContactoLink`: hidden=true, ariaExpanded=false, hash=#contacto), `menu-closed-after-contacto.png` | Id. |
| Conservación visual/estructural | `/` móvil 390×844 | Comparación de capturas abierto/cerrado con el `index.html` original leído antes del cambio | aprobado | Capturas: mismos colores (`#f4eee2`/`#20352d`), Georgia, textos y orden; único cambio en el código: líneas del script indicadas | Sin captura «antes» independiente; la comparación es contra el contenido leído antes de editar |

Comando ejecutado: `node evidence/verify-menu.mjs` → `allPassed: true` (ver `verification.json`).

## Pendientes

- Recorrido real con teclado/táctil y lector de pantalla: no ejecutado (verificación por CDP con clicks programáticos).
- Otros viewports (p. ej. ≥48rem, donde el CSS muestra el nav siempre): no ejecutados; fuera del alcance móvil pedido.
