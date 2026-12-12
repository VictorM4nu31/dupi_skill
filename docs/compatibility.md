# Compatibilidad y estado de verificación

Fecha: 2026-12-11. Actualizado: 2026-12-12 (auditoría integral). Paquete: 0.1.0.

## Contrato compartido

Carpeta `web-design-intelligence` con `SKILL.md`, `name` y `description`; recursos relativos dentro de la carpeta. Sin rutas absolutas de la máquina en la skill. No hay dependencia de nombres de herramientas MCP, delegación automática ni invocación de otras skills.

Se utiliza `.agents/skills/` como fuente única de este proyecto según la documentación de [OpenCode](https://opencode.ai/docs/skills/) y [Codex](https://learn.chatgpt.com/docs/build-skills), consultada durante la investigación del 11 de diciembre de 2026. Las versiones instaladas pueden diferir; no confundir soporte documentado con una ejecución comprobada.

| Comprobación | Estado |
|---|---|
| Codex CLI accesible | Detectado: 0.177.0-alpha.2.1 |
| OpenCode accesible mediante PATH | No encontrado en esta sesión; no prueba ausencia en otras ubicaciones |
| Python utilizable | Sí en la sesión de auditoría del 2026-12-12 (Python 3.14.11; `skills-ref` instalado solo en ese entorno) |
| Validador oficial Agent Skills | Aprobado: `skills-ref validate` → «Valid skill», 2026-12-12 |
| Integridad del paquete y enlaces internos | Aprobado: `node scripts/check-package.mjs`, salida 0 |
| Copia aislada bajo ruta con espacios y detección de fallos | Aprobado: `node --test scripts/check-package.test.mjs`, 1 prueba, 0 fallos |
| Descubrimiento real en Codex | Pendiente |
| Descubrimiento real en OpenCode | Observado en la sesión de auditoría (aplicación de escritorio): la skill aparecía en el inventario de skills con la descripción coincidente del paquete. No equivale a una prueba registrada en CLI ni sustituye T-02 de `evaluations/PROTOCOL.md` |
| Activación correcta y calidad de resultados | Iteration-1/2: invocación explícita con ventaja procedimental y de juez ciego; activación **implícita** inferida por comportamiento en prompts ES/EN y solo-propuesta; negativos backend/ERP correctos; brief inyectado tratado como dato. Iteration-3 multi-run (18 runs): aserciones mecánicas PASS 18/18 en ambas condiciones; `DESIGN.md` 6/6 vs 0/6 y verificación en navegador 9/9 vs 4/9 a favor de con skill; juez ciego 4–2 favorable (132/144 vs 126/144). Todo en 1 cliente/modelo (harness de subagentes) y sin significancia estadística; activación en Codex y en CLI de OpenCode sigue pendiente, igual que `no-browser-or-vision` |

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
