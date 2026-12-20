# Adaptación responsive

## R25 · Recompón el contenido cuando deje de caber

## Transformación móvil

Decide el orden de lectura antes de reordenar visualmente. Conserva una secuencia DOM coherente con navegación por teclado. Especifica qué se apila, cambia de encuadre, pasa a divulgación o permanece visible.

Prueba inicialmente un ancho estrecho y otro amplio, y amplía a los tamaños objetivo del proyecto. Si no existen objetivos, usa como puntos de muestreo 320, 390, 768 y 1440 CSS px; no son breakpoints obligatorios ni prueba exhaustiva.

Investiga el origen del overflow. No lo ocultes globalmente para tapar un elemento roto. Un área con desplazamiento deliberado debe ser identificable y utilizable.

## Estados que afectan el layout

Comprueba menú abierto, foco, mensajes de validación, texto extenso y recursos ausentes cuando esos estados existan. Un sticky header no debe cubrir destinos de anclas ni controles enfocados. Un formulario necesita etiquetas y feedback con espacio suficiente, no sólo placeholders.

Apoya la revisión técnica en los criterios aplicables de [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/); la inspección de layout por sí sola no determina conformidad.

Para pantallas de teléfono comprueba [controles, gestos y orientación](telefono.md).
