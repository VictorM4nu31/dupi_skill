# Dirección de diseño · Portafolio de demostración de Mara Vidal

Registro de decisiones del sitio. Explica el porqué de la composición y enlaza los
archivos; no duplica el CSS.

## 1. Qué ofrece, a quién y qué debe facilitar

| | |
|---|---|
| Ofrece | Portafolio de demostración de una diseñadora editorial. |
| A quién | Editoriales pequeñas y organizaciones culturales. |
| Acción principal | Elegir uno de dos casos, entender el rol de Mara y llegar al contacto. |
| Restricciones | Persona y proyectos ficticios; sin publicar ni enviar mensajes. Sin fuentes remotas. Sin imágenes de entregas reales. Sin premios ni métricas comerciales. |

**Fuente de verdad:** `portfolio-brief.md`. Todo el contenido en español.

## 2. Dirección elegida

**Rasgo del contenido:** el valor de Mara está en separar capas que se confunden
(narración / citas / notas; identificación / notas de ficha) y en declarar los límites
de su intervención.

**Decisión de composición:** una **prueba de imprenta** — retícula con columna de
margen para etiquetas y folios, filetes finos en lugar de tarjetas apiladas, y la
ficha de cada caso (`Encargo · Mi rol · Fuera de mi rol · Problema · Decisión ·
Resultado`) tratada como una tabla de datos, no como prosa de marketing.

**Efecto esperado:** la contribución se lee en un vistazo y se puede comparar entre
los dos casos; la sobriedad viene del orden, no del vacío.

Se descartó una retícula *bento* de tarjetas: habría puesto los proyectos a la misma
altura que el texto de presentación y habría diluido la separación entre rol y límites.

## 3. Estructura de la visita

| Orden | Sección | Pregunta que responde |
|---|---|---|
| 00 | `#inicio` | ¿Quién es y qué tipo de encargos acepta? |
| 01 | `#proyectos` | ¿Qué casos existen y cuál abro? |
| 01·1 | `#cuaderno-de-barrio` | ¿Qué hizo Mara, qué no hizo y qué quedó documentado? |
| 01·2 | `#archivo-de-semillas` | Ídem, con un problema de contenido distinto. |
| 02 | `#metodo` | ¿Cómo trabaja de forma consistente? |
| 03 | `#contacto` | ¿Cómo escribo? (sólo `mailto:`, sin formulario) |

Los dos casos viven **dentro** de `#proyectos` para que la navegación principal siga
siendo de cuatro puntos y el estado activo no se fragmente.

## 4. Decisiones de interfaz

- **Identidad de demo visible** en tres puntos: barra superior, insignia del encabezado
  y pie. El correo se declara explícitamente como dirección de demostración.
- **Sin formulario de contacto.** No hay backend: un formulario presentaría envíos
  falsos. Sólo enlace `mailto:` y un botón de copiar con salida real (`aria-live`).
- **Imágenes:** no hay. Los dos esquemas SVG (`index.html`) son composiciones propias
  identificadas en su `figcaption` como *representación del proceso*, con `<title>` y
  `<desc>` para lectura no visual. No simulan fotografías de entregas.
- **Sin métricas.** Los resultados son *documentados* («32 páginas», «seis tipos de
  ficha»), y cada caso declara que no hay cifras de venta ni porcentajes.
- **Tipografía del sistema:** serif (Georgia / Iowan) para titulares y texto editorial,
  sans del sistema para interfaz, mono para folios, códigos y atajos. Cero peticiones
  de red.

## 5. Navegación por teclado

| Mecanismo | Archivo |
|---|---|
| Enlace de salto a `#contenido` | `index.html` |
| Foco visible de 3px con `:focus-visible`, nunca eliminado | `styles.css` |
| Secciones con `tabindex="-1"`: el foco viaja al destino tras cada salto | `script.js` |
| Estado activo con `aria-current="location"` por IntersectionObserver | `script.js` |
| Atajos `0` `1` `2` `M` `C` (inactivos dentro de campos de texto) | `script.js` |
| `prefers-reduced-motion` desactiva desplazamiento suave | `styles.css` |

## 6. Verificación

`verificar.js` comprueba balance de etiquetas, ids y anclas, orden de encabezados,
ausencia de recursos remotos, sintaxis de JS/CSS, presencia de los contenidos del
brief y de los recursos de teclado.

**No se pudo comprobar:** no hay navegador en este entorno, por lo que la navegación
real por teclado, el reflujo a 360px y el contraste efectivo quedan **pendientes de
revisión visual**. Tampoco hay visión disponible, así que no se declara ninguna
crítica visual realizada.
