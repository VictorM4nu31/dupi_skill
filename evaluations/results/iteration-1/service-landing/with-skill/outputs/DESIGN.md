# Trazo (demo) — Registro de diseño

Landing de una página en español, sin framework, para un servicio ficticio de
ordenación de contenido. Todo el negocio y el contacto son de demostración.

## Dirección (rasgo → decisión → efecto)

- **Contenido disperso que hay que ordenar** → el recorrido se dibuja como una
  ruta con paradas (materiales → pregunta principal → mapa → estructura) que
  reaparece como índice de las secciones → el visitante entiende el servicio
  siguiendo el orden de lectura, también en móvil.
- **Personalidad clara, cercana y metódica; nada grandilocuente** → frases
  cortas, listas concretas, qué sí / qué no incluye el servicio, sin cifras,
  testimonios, precios ni promesas de conversión (no existen datos reales).
- **Sin fotos ni fuentes externas** → tipografía del sistema y un único SVG
  propio (la ruta). Cero dependencias externas.

## Orden de secciones (preguntas del visitante)

1. Hero: qué es + a quién ayuda + autoetiquetado como demo + acceso al contacto.
2. Para quién sirve / qué no es (incluye «no hay desarrollo»).
3. El servicio: diagnóstico, mapa de contenido, propuesta de estructura.
4. Entregables: el documento con secciones y prioridades.
5. Proceso: primera conversación → revisión → pregunta principal → entrega.
6. Contacto: `hola@trazo.example`, rotulado como dirección de demostración.
   Sin formulario: no se finge ningún envío.

## Tokens (en `styles.css`, `:root`)

- Papel `#f8f5ee`, superficie `#ffffff`, tinta `#1e2a28`, suave `#3d4c47`.
- Acento verde azulado `#0f5c55` (botón principal, texto sobre papel/claro),
  ámbar cálido `#b7791f` solo decorativo/acento gráfico.
- Fondo de contacto `#123f3a` con texto claro.
- Tipografía del sistema; radios 14px; botones pill de ≥48px de alto.

## Responsive y acceso al contacto

- Retícula de 1040px; a ≤760px todo pasa a una columna y los botones del
  héroe ocupan el ancho completo. Diseñado desde 320 CSS px, sin desbordes
  horizontales previstos (las listas de navegación envuelven).
- Cabecera fija con enlace «Contacto» y, solo en móvil, barra fija inferior
  con acceso directo a `#contacto` (44–48px, `safe-area-inset-bottom`).
- `scroll-margin-top` para que las anclas no queden bajo la cabecera fija.

## Accesibilidad (decisiones, no certificación)

- Enlace «saltar al contenido», focos visibles, SVG ilustrativo con etiqueta
  accesible y marca decorativa `aria-hidden`.
- Movimiento reducido: se desactiva el desplazamiento suave.
- Sin JavaScript la página sigue funcionando: el JS solo añade el año y
  marca la sección actual en la navegación (`aria-current`).

## Archivos

- `index.html` — contenido y estructura.
- `styles.css` — tokens y estilos.
- `script.js` — mejoras progresivas mínimas.

## Pendientes conocidos

- Verificado con Edge headless: captura a 500px y emulación CDP de 320 CSS px
  (`scrollWidth` = 320, sin desborde horizontal; barra móvil visible).
  No se ha probado en un dispositivo físico ni se certifica conformidad WCAG.
- El correo es `.example`: ningún mensaje puede llegar a un buzón real.
