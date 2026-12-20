# Intención y alcance

## R01 · Intención

Separa los verbos del encargo, sus objetos y sus límites. Identifica si el usuario quiere diagnóstico, implementación, diseño nuevo, comparación o una combinación. Distingue el proyecto que se analiza del destino que se puede modificar.

| Modo | Cuándo | Resultado |
|---|---|---|
| Ajuste | Menú, espaciado, contraste o componente puntual | Corrección y comprobación del comportamiento afectado; sin rediseño global |
| Página | Nueva sección o ruta con identidad existente | Composición coherente, integración y revisión de sus estados |
| Diseño | Sitio nuevo o rediseño solicitado | Brief breve, dirección, implementación, DESIGN.md y evidencia |

Elige el modo por la petición, no por el tamaño del repositorio. No conviertas un ajuste en un proceso de branding. No impongas framework, librería de componentes ni herramientas de otro cliente.

Para diagnosticar un sitio existente aplica el [análisis del proyecto](project-analysis.md).

## R06 · Desde cero

Aplica las reglas de [generación](#adapta-la-generación-al-pedido) aunque haya un proyecto abierto. Si se pide una pieza nueva dentro de una aplicación, respeta sus contratos y herramientas mientras creas el contenido solicitado. Si se pide un proyecto independiente, empieza en un destino vacío sin sobrescribir trabajo ajeno.

## R07 · Continuidad

“Los mismos ejemplos” conserva identidad y contenido para aislar la mejora. “Los mismos temas desde cero” conserva sólo los temas y las constantes expresas. Si faltan fuentes para una comparación, declara la reconstrucción y evita atribuir diferencias a una sola causa.

## R08 · Ambigüedad

Pregunta únicamente cuando dos interpretaciones impliquen destinos incompatibles, pérdida de trabajo o resultados sustancialmente distintos. Mientras tanto avanza con la inspección permitida. No conviertas una consulta en autorización para modificar.

## Adapta la generación al pedido

Antes de producir, identifica qué debe permanecer, qué debe variar, la acción principal, el formato de entrega y el destino. Sigue la solicitud más reciente sobre cada punto. Si falta un detalle menor, adopta una decisión reversible y comunícala.

- **Desde cero.** Conserva únicamente el tema o los requisitos que el usuario pida repetir. Crea composición, geometría, materiales y movimiento nuevos. No importes escenas, mallas, capturas ni plantillas de pruebas anteriores. Distingue las herramientas y bibliotecas de los recursos creativos.
- **Comparación controlada.** Mantén contenido, encuadre, dispositivo y condiciones de prueba cuando se compare una sola mejora. Si se piden conceptos distintos, varía también estructura, interacción y punto de vista. Si se pide una serie de marca, preserva sus constantes.
- **Ajuste de un proyecto.** Trabaja sobre los archivos indicados y conserva las decisiones ajenas al cambio. Entrega el tipo de resultado solicitado. Distingue entre imágenes renderizadas, vídeo y visor 3D navegable.

Si sólo piden ideas, termina antes de editar archivos. Si piden propuestas en HTML, implementa cada una en el formato solicitado. Para un ajuste, cambia y prueba el comportamiento solicitado. Para implementaciones de página o diseño, completa una ruta antes de multiplicar páginas. Reutiliza componentes donde su función lo justifique. Mantén la fuente de verdad de tokens en los estilos o sistema existente. Un registro de diseño explica decisiones y enlaza archivos; no replica el CSS.
