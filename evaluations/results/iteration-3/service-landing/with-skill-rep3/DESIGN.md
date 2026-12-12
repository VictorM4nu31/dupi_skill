# Registro de diseño — Trazo (demo)

## Contexto

- Fecha y alcance: 2026-12-12 · Landing nueva de una sola página (`index.html`), modo «Diseño» de la skill.
- Oferta o tema: Trazo (negocio **ficticio**, rotulado como demo) ordena la información de profesionales antes de crear su web.
- Público y tarea principal: consultores y pequeños estudios con contenido disperso; entender la oferta y llegar a la sección de contacto desde móvil.
- Restricciones y supuestos: español; HTML/CSS/JS sin framework; sin fotos ni fuentes externas (tipografía del sistema); sin precios, testimonios, logos ni estadísticas; sin desarrollo ni promesas de conversión; sin formulario que finja enviar — el contacto es `hola@trazo.example`, rotulado como dirección de demostración; debe funcionar desde 320 CSS px. Ningún envío externo.

## Dirección

- Rasgo → decisión → efecto: el contenido es un **método de ordenación** (mapa, documento, prioridades) → lenguaje visual de esquema (paneles «información dispersa → mapa con prioridad», lista numerada de proceso) → el visitante ve qué se entrega sin necesidad de promesas.
- Concepto elegido: documento-editorial sobrio — papel cálido, tinta, terracota para la acción y azul «lápiz» para el mapa ordenado; Georgia del sistema para titulares y sans del sistema para el cuerpo. Tono claro, cercano y metódico.
- Referencias consultadas: solo las referencias internas de la skill (dirección artística, composición responsive y validación). Sin referencias externas de sitios.

## Composición e implementación

- Orden narrativo (preguntas del visitante): hero con la oferta en una frase → para quién → oferta/entregables y límites honestos → proceso → contacto.
- Acción principal: «Ir a contacto» (hero y cabecera) hasta `#contacto` con el correo demo, `mailto:` y botón «Copiar dirección» con estado `aria-live`. Sin formulario.
- Retícula y móvil: contenedor fluido `min(1120px, 100% - 2rem)`; hero y entregables se apilan en móvil; proceso en línea con nodos pasa a 4 columnas ≥760 px; botones a todo ancho <640 px; menú colapsable en móvil (con JS; sin JS la navegación queda visible).
- Jerarquía: un `h1`, `h2` por sección, `h3` en tarjetas/pasos; etiquetas de sección en versalita.
- Fuente de verdad: tokens en `:root` de `styles.css`. Sin componentes compartidos (página única).
- Estados y movimiento: `scroll-margin-top` para anclas bajo el header fijo; foco visible con contorno; `prefers-reduced-motion` desactiva scroll suave y animaciones; skip-link visible al recibir foco (Tab real).

## Contenido y recursos

| Recurso | Procedencia | Uso / autorización | Pendientes |
|---|---|---|---|
| Textos | Brief ficticio `service-brief.md` | Demo rotulada en cabecera, hero y pie | Ninguno |
| Gráfico «de esto a esto» | HTML/CSS propio en `index.html` | Ejemplo ilustrativo rotulado | Ninguno |
| Tipografías | Sistema (Georgia / system-ui) | Sin descarga externa | Ninguno |

## Evidencia

Método: `node evidence/verify.mjs` — Chrome headless por CDP (sin dependencias), fecha 2026-12-12. Resultados en `evidence/results.json`; capturas en `evidence/screenshot-{320,390,768,1440}.png` y `evidence/screenshot-390-contacto.png`; salidas en `evidence/run.log`.

| Check | Ruta y estado | Método / entorno | Resultado | Evidencia | Límite |
|---|---|---|---|---|---|
| Sin overflow horizontal a 320/390/768/1440 | `/` completa | CDP, métricas DOM | aprobado | `results.json`, capturas | Muestreo, no prueba exhaustiva |
| Revisión visual de capturas | `/` en 4 anchos + contacto 390 | Lectura de PNG | aprobado | `screenshot-*.png` | No demuestra teclado ni envío |
| Menú móvil abre/cierra | Botón «Menú» a 390 px | Clic vía CDP, `aria-expanded` | aprobado | `results.json` (`mobileMenu*`) | — |
| Ancla a contacto desde móvil | `#contacto` | Clic en `.nav-cta` | aprobado (`top≈92`, en viewport) | `results.json` (`contactAnchor`), `screenshot-390-contacto.png` | — |
| Copiar dirección | Botón «Copiar dirección» | Servido por HTTP en 127.0.0.1 con permiso | aprobado (portapapeles = `hola@trazo.example`) | `results.json` (`copyOverHttp`) | Por `file://` Chrome deniega el portapapeles y el botón muestra el aviso manual (`copyButton`) |
| Sin formulario falso | Todo el documento | Consulta DOM | aprobado (`formPresent:false`) | `results.json` | — |
| Foco por teclado (skip-link) | Primer Tab | Tab real vía CDP | aprobado (`matches(':focus')`, `top:0`) | `results.json` (`keyboardFirst`) | El foco programático sin ventana no aplica `:focus` en headless |
| Contraste / conformidad WCAG | — | No ejecutado con analizador | no ejecutado | — | Sin axe; paleta elegida con contraste alto, sin afirmarla |
| Rendimiento (Lighthouse) | — | No ejecutado | no aplicable | — | Página estática sin recursos externos; no se midió |

## Continuidad

- Decisiones que deben preservarse: rotulación «demo ficticia» visible; correo `.example` como acción de contacto, sin formulario; cero afirmaciones comerciales inventadas; móvil primero desde 320 px.
- Bloqueos y pendientes: ninguno funcional. Queda pendiente una revisión humana de contraste/accesibilidad con herramientas dedicadas si se publica fuera de demo.
- Próxima comprobación útil: re-ejecutar `node evidence/verify.mjs` tras cualquier cambio de `index.html`, `styles.css` o `script.js`.
