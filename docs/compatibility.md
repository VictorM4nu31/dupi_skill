# Compatibilidad y estado de verificación

Fecha: 2026-12-11. Paquete: 0.1.0.

## Contrato compartido

Carpeta `web-design-intelligence` con `SKILL.md`, `name` y `description`; recursos relativos dentro de la carpeta. Sin rutas absolutas de la máquina en la skill. No hay dependencia de nombres de herramientas MCP, delegación automática ni invocación de otras skills.

Se utiliza `.agents/skills/` como fuente única de este proyecto según la documentación de [OpenCode](https://opencode.ai/docs/skills/) y [Codex](https://learn.chatgpt.com/docs/build-skills), consultada durante la investigación del 11 de diciembre de 2026. Las versiones instaladas pueden diferir; no confundir soporte documentado con una ejecución comprobada.

| Comprobación | Estado |
|---|---|
| Codex CLI accesible | Detectado: 0.177.0-alpha.2.1 |
| OpenCode accesible mediante PATH | No encontrado en esta sesión; no prueba ausencia en otras ubicaciones |
| Python utilizable | No disponible; el alias remite a Microsoft Store |
| Integridad del paquete y enlaces internos | Aprobado: `node scripts/check-package.mjs`, salida 0 |
| Copia aislada bajo ruta con espacios y detección de fallos | Aprobado: `node --test scripts/check-package.test.mjs`, 1 prueba, 0 fallos |
| Descubrimiento real en Codex | Pendiente |
| Descubrimiento real en OpenCode | Pendiente |
| Activación correcta y calidad de resultados | Pendiente; catálogo preparado |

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
