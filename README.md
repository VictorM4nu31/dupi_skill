# Web Design Intelligence

Versión inicial 0.1.0 para diseñar e implementar sitios de marca, landing pages y portafolios. Instrucciones en español, independientes del framework y del proveedor de modelo.

La fuente distribuible está en [`.agents/skills/web-design-intelligence/`](.agents/skills/web-design-intelligence/SKILL.md). Incluye un núcleo, cinco referencias condicionales y una plantilla de registro. No requiere dependencias de runtime, Python ni MCP propio.

## Uso

Abre este proyecto en tu cliente y verifica que la skill aparezca en su selector o inventario. Puedes solicitarla por nombre:

> Usa la skill web-design-intelligence de .agents/skills/web-design-intelligence/SKILL.md para crear una landing de mi servicio. Conserva el stack del proyecto y utiliza el contenido de brief.md.

Para ajustes:

> Usa web-design-intelligence para corregir el menú móvil. Conserva la identidad y limita los cambios al comportamiento del menú.

Para planear sin implementar:

> Usa web-design-intelligence para proponer la dirección y estructura de mi portafolio. Por ahora entrega sólo la propuesta.

En otros repositorios, copia la carpeta completa `web-design-intelligence` dentro de `.agents/skills/`, incluidas `references/` y `assets/`. Evita copias con el mismo nombre en varias rutas de descubrimiento. No se instaló globalmente ni se modificó configuración personal.

La ruta compartida está respaldada por la documentación consultada; el descubrimiento real y la activación siguen pendientes de pruebas en ambos clientes. Consulta [compatibilidad](docs/compatibility.md).

## Validación del paquete

Desde la raíz, con Node.js disponible:

```powershell
node scripts/check-package.mjs
node --test scripts/check-package.test.mjs
```

El comprobador valida el subconjunto de metadatos utilizado por este paquete, rutas relativas autocontenidas y la integridad del catálogo de evaluación. No es un parser YAML general, un validador completo de Agent Skills ni una prueba de calidad visual.

El validador oficial (`skills-ref validate`) se ejecutó por primera vez el 2026-12-12 en una sesión de auditoría con Python 3.14.11: resultado «Valid skill». Esa instalación es del entorno de auditoría, no una dependencia del paquete; el comprobador Node propio sigue siendo suficiente para la validación rutinaria. Consulta [evaluations/VALIDATION.md](evaluations/VALIDATION.md).

## Evaluar su utilidad

El [protocolo](evaluations/PROTOCOL.md) y [catálogo de casos](evaluations/cases.json) preparan comparación con/sin skill, activación y degradación de capacidades. Sus resultados están pendientes: los casos incluidos no son benchmarks ya ejecutados.

Esta versión no implementa la CLI `design`, auditoría automática completa, un generador de sitios ni soporte especializado 3D. La skill guía al agente que dispone del código y las herramientas de cada proyecto.

## Desarrollo

La [investigación](INVESTIGACION_WEB_DESIGN_INTELLIGENCE.md) registra las fuentes y el razonamiento de alcance. La implementación incluye únicamente los módulos que sirven al MVP. La próxima iteración debe partir de fallos observados en los casos, no de ampliar instrucciones por anticipación.

Licencia MIT (véase `LICENSE` en la raíz y dentro de la carpeta de la skill, para que las copias distribuidas sean autocontenidas).
