# Web Design Intelligence

Skill en español para diseñar, implementar y revisar páginas web. Incluye dirección artística, interfaces responsive, accesibilidad, movimiento y experiencias 3D con Blender y WebGL.

**Versión 1.1.0** · [Instrucciones de la skill](.agents/skills/web-design-intelligence/SKILL.md) · [Licencia MIT](LICENSE)

## Instalación

Copia la carpeta completa [web-design-intelligence](.agents/skills/web-design-intelligence/) en `.agents/skills/` del proyecto de destino. Conserva el nombre de la carpeta y su estructura interna. El archivo de entrada debe quedar en `.agents/skills/web-design-intelligence/SKILL.md`.

Abre el proyecto en un cliente compatible con skills y comprueba que reconozca `web-design-intelligence`. Si quieres usarla explícitamente, indica su nombre en el encargo junto con el objetivo, el contenido y las restricciones del sitio.

La skill funciona sin instalar paquetes de este repositorio. Las comprobaciones en navegador requieren un navegador disponible. Para crear o modificar escenas de Blender necesitas acceso a Blender.

## Contenido

| Área | Referencias |
| --- | --- |
| Identidad visual y composición | [Dirección artística](.agents/skills/web-design-intelligence/references/art-direction.md) · [Diseño responsive](.agents/skills/web-design-intelligence/references/composition-responsive.md) |
| Interfaz de teléfono | [Visibilidad de controles, orientación y gestos](.agents/skills/web-design-intelligence/references/telefono.md) |
| Texto, imágenes y tipografía | [Contenido y recursos](.agents/skills/web-design-intelligence/references/content-and-assets.md) |
| Animación y rendimiento | [Movimiento](.agents/skills/web-design-intelligence/references/motion.md) · [Escenas 3D](.agents/skills/web-design-intelligence/references/immersive-3d.md) |
| Entrega | [Validación](.agents/skills/web-design-intelligence/references/validation.md) · [Plantilla de decisiones](.agents/skills/web-design-intelligence/assets/DESIGN.template.md) · [Confirmación de copia](.agents/skills/web-design-intelligence/assets/copy-feedback.mjs) |

## Validación

La guía incluye dos funciones autónomas. `revisarHTML` comprueba el documento y el presupuesto de caracteres. `revisarVista` se ejecuta en la página renderizada para localizar desbordamientos, enlaces internos rotos, imágenes fallidas, controles fuera de pantalla y problemas de distribución. Completa los resultados con revisión visual, teclado, tacto y movimiento reducido.

El repositorio contiene la skill y sus archivos de distribución. Guarda los sitios generados, las capturas y los informes de prueba en el proyecto de destino. El evaluador histórico y los resultados anteriores se conservan en la [revisión previa a la limpieza](https://github.com/VictorM4nu31/dupi_skill/tree/7cd5c6df894db57a9ca84a0fed9c3208cafb3516).
