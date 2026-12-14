He construido el portafolio con HTML, CSS y JavaScript puros, a partir de `portfolio-brief.md`.

## Qué hay en la carpeta

| Archivo | Contenido |
|---|---|
| `index.html` | Página única en español: aviso de demostración, cabecera fija con navegación, portada, presentación, dos casos, método y contacto |
| `styles.css` | Fuente de verdad de tokens (color, tipografía del sistema, medida) y todos los estilos |
| `script.js` | Dos comportamientos sin framework: indicador de sección (`aria-current`) y aislamiento de capas del diagrama |
| `DESIGN.md` | Registro de dirección, composición, recursos y tabla de evidencia |

## Cómo se entiende tu contribución

Cada caso sigue el mismo orden, con la contribución antes del contacto:

- **Caso 01 · Cuaderno de barrio** — encargo → Problema → Decisión → Resultado documentado (sistema de páginas y maqueta de 32 páginas, sin datos de ventas), más una ficha lateral: *Rol: arquitectura editorial y maquetación · No incluido: entrevistas ni fotografías*.
- **Caso 02 · Archivo de semillas** — encargo → Problema (longitudes muy distintas) → Decisión (posiciones estables + espacio flexible) → Resultado (seis tipos de ficha, sin mejoras porcentuales), con ficha lateral de rol y evidencia.
- Los gráficos son **propios y declarados como representación del proceso**: un SVG de las tres capas (narración, citas, notas) y una composición HTML/CSS de las seis fichas, cada uno con su `figcaption` aclarando que no es el entregable final. Sin fotos fingidas, sin fuentes remotas, sin métricas inventadas.

## Navegación por teclado

- Enlace «Saltar al contenido» que lleva al `<main tabindex="-1">`.
- Foco visible de 3 px en todo elemento interactivo (enlaces, botones, área del diagrama).
- Navegación por anclas nativas + `aria-current` según la sección visible; `scroll-margin-top` para que la cabecera fija no tape los destinos.
- Los controles del diagrama son `<button>` nativos con `aria-pressed`; el área desplazable del diagrama sólo es fococable cuando de verdad desborda, y está etiquetada.
- `prefers-reduced-motion` desactiva el desplazamiento suave y las transiciones.

## Qué comprobé y qué queda pendiente

Revisé estáticamente el HTML completo (un `h1`, orden de encabezados h1→h4, anclas con destino, etiquetas y pies de figura) y calculé a mano los pares de color de los tokens (texto principal y secundario ≥ 4.5:1). **No hay shell ni navegador en este entorno**, así que quedan como pendientes, documentados en `DESIGN.md`: el recorrido real por teclado, la prueba de los botones de capas, la revisión a 320/390/768/1440 px y cualquier analizador automático de accesibilidad (el evaluador WDI no está instalado aquí).
