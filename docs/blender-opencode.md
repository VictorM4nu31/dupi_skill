# Blender y OpenCode para proyectos interactivos

Configuración local comprobada el 19 de diciembre de 2026 con Blender 5.3 y OpenCode 2.6.1. La skill 1.1 funciona sin Blender. Esta conexión sirve para preparar recursos 3D cuando el encargo los requiere.

## Al comenzar una sesión

1. El asistente comprueba `opencode mcp list`. Si Blender aún no responde, pide al usuario que abra Blender y elija una escena nueva o una copia guardada del proyecto.
2. Si falta el panel, en **Editar → Preferencias → Complementos** busca **MCP for Blender** y activa la casilla. El complemento quedó instalado en la carpeta de usuario de Blender 5.3.
3. Cierra Preferencias. Con el puntero en la vista 3D pulsa **N** y abre la pestaña lateral **MCP for Blender**. Si ves **Disconnect**, la conexión ya está activa. Si ves **Not connected**, selecciona **Connect to MCP server**. Mantén `localhost` y el puerto `9876`.
4. El asistente comprueba la escena con `get_scene_info` antes de editar. La primera comprobación devolvió una cámara, una luz y una malla. No se modificó la escena.
5. Desconecta el panel al terminar. El puerto del complemento admite ejecución de código sin autenticación. Mantén el acceso local y úsalo sólo con clientes de confianza. El filtro de OpenCode se aplica a solicitudes a través del MCP, no a otros procesos locales.

## Del modelo a la página

Antes de modelar, elegir qué podrá hacer el visitante, por ejemplo girar una pieza para ver su encuadernación. Reservar una imagen fija y texto con los datos principales. Para la entrega web, exportar una copia GLB con sólo los objetos necesarios, verificar materiales y escala, medir el peso y probar controles de teclado y táctiles. Respetar movimiento reducido y conservar la alternativa estática si falla WebGL. El servidor MCP se emplea en desarrollo. La web publicada no debe conectarse al puerto de Blender.

## Instalación de este equipo

El [MCP comunitario](https://github.com/ahujasid/mcp-for-blender) está instalado en un entorno Python aislado en `%LOCALAPPDATA%\OpenCode\blender-mcp-2.6.7`. Se utilizó el complemento incluido en esa misma versión. La [configuración local de OpenCode](https://opencode.ai/docs/mcp-servers/) conserva KiCad y añade `blender` con `DISABLE_TELEMETRY=true` y `BLENDER_MCP_SAFE_MODE=1`. La copia previa está en `~/.config/opencode/opencode.json.before-blender.bak`. Para deshabilitar sólo esta integración, cambiar `mcp.blender.enabled` a `false` y recargar OpenCode.
