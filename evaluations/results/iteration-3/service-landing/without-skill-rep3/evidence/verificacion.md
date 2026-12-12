# Verificación — Trazo (demo)

Script: `verify.js` (Playwright Core + Chrome del sistema, sobre `file://index.html`).
Resultados: `verify-results.json` — 27 comprobaciones, 0 fallos en la última ejecución.

Comprobado:
- `lang="es"`, título, sin errores de consola ni pageerrors.
- Sin peticiones externas http(s); sin fuentes/imágenes externas; sin `<form>`.
- Correo `hola@trazo.example` presente y etiquetado como demostración/ficticio.
- Sin símbolos de precio ($/€); contenidos de oferta, para quién, entregables, proceso y contacto presentes.
- 1280 px, 375 px y 320 px: sin overflow horizontal (`scrollWidth - innerWidth = 0`).
- Móvil: barra fija de contacto visible y enlaza a `#contacto`; el tap lleva la sección de contacto al viewport; menú móvil abre/cierra (`aria-expanded`); botón «Copiar correo» copia y muestra feedback.
- Escritorio: barra móvil oculta.

Capturas (no borrar):
- `desktop-1280.png`, `desktop-1280-hero.png`
- `mobile-320.png`, `mobile-320-hero.png`, `mobile-320-menu.png`, `mobile-320-contacto.png`
- `mobile-375.png`, `mobile-375-hero.png`, `mobile-375-menu.png`, `mobile-375-contacto.png`

Reejecutar: `cd evidence && npm install && node verify.js`
Nota: `evidence/node_modules/` contiene la dependencia de verificación (playwright-core); no es parte de la página.
