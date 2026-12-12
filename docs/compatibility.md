# Compatibilidad y estado de verificación

Actualizado el 12 de diciembre de 2026. Paquete vigente 0.5.0. Los pilotos históricos corresponden a 0.1.0.

## Contrato compartido

Carpeta `web-design-intelligence` con `SKILL.md`, `name` y `description`; recursos relativos dentro de la carpeta. Sin rutas absolutas de la máquina en la skill. No hay dependencia de nombres de herramientas MCP, delegación automática ni invocación de otras skills.

Se utiliza `.agents/skills/` como fuente única de este proyecto según la documentación de [OpenCode](https://opencode.ai/docs/skills/) y [Codex](https://learn.chatgpt.com/docs/build-skills), consultada durante la investigación del 11 de diciembre de 2026. Las versiones instaladas pueden diferir; no confundir soporte documentado con una ejecución comprobada.

| Comprobación | Estado |
|---|---|
| Codex CLI accesible | Detectado: 0.177.0-alpha.2.1 |
| OpenCode CLI | Se localizó la CLI 2.5.1 incluida en la aplicación de escritorio. Su inventario de 0.1.1 queda pendiente. |
| Python utilizable | Sí en la sesión de auditoría del 2026-12-12 (Python 3.14.11; `skills-ref` instalado solo en ese entorno) |
| Validador de referencia Agent Skills | 0.5.0 aprobada con la biblioteca instalada skills_ref 0.1.1, comando agentskills validate, salida 0. |
| Evaluador opcional 0.5.0 | Probado en Windows con Node 26.15.0, Chrome 159.0.8154.59, Playwright 1.66.0 y axe-core 4.10.3. Repair requiere permiso para crear archivos junto al HTML. Visual y compare miden el DOM con movimiento reducido. |
| Integridad del paquete y enlaces internos | Aprobado: `node scripts/check-package.mjs`, salida 0 |
| Copia aislada y contrato del catálogo | La suite local cubre una ruta temporal con espacios, entradas inválidas y preparación recuperable. |
| Descubrimiento real en Codex | Codex CLI 0.177.0-alpha.2.1 anunció la versión 0.1.1 en tratamiento y la omitió en control usando dos repositorios y un perfil temporal. [Inventario observado](../evaluations/results/discovery-0.1.1.json). Activación por prompt pendiente. |
| Descubrimiento real en OpenCode | Observado en la sesión de auditoría (aplicación de escritorio): la skill aparecía en el inventario de skills con la descripción coincidente del paquete. No equivale a una prueba registrada en CLI ni sustituye T-02 de `evaluations/PROTOCOL.md` |
| Activación y resultados | La activación implícita histórica se infirió del comportamiento. El [historial](../evaluations/VALIDATION.md) reúne métodos y resultados. Siguen pendientes el control con aislamiento acreditado, la evaluación ciega de renders y el perfil limitado. |

## Prueba manual de descubrimiento

1. Abre un proyecto de prueba con una sola copia del paquete en `.agents/skills/`.
2. Consulta el inventario del cliente y confirma nombre y descripción.
3. Invoca explícitamente la skill según la superficie; comprueba en la traza que lee este SKILL.md y sus referencias desde su carpeta.
4. En una sesión independiente solicita una landing sin mencionar la skill y registra si se selecciona.
5. Prueba también una tarea exclusivamente de backend; no debe iniciar un rediseño.

Registra cliente, versión, modelo, fecha, ruta, prompt y evidencia observada. No uses el hecho de que un archivo existe como sustituto de estas pruebas.

## Capacidades opcionales

Con shell y navegador se pueden compilar y recorrer interfaces. Con visión se pueden criticar capturas. La ausencia de una capacidad debe producir un pendiente explícito, no impedir el trabajo independiente ni provocar una afirmación falsa de validación.

Esta versión omite `agents/openai.yaml`: no requiere apariencia especial ni dependencias de herramientas. La descripción conserva el descubrimiento implícito normal; no se añaden políticas de activación específicas de un proveedor.
