# Producción en Blender

## R36 · Conserva escala, pivotes, materiales y una fuente editable

## Crear y entregar

Si usas un conector de Blender, comprueba la conexión y la escena activa antes de editar. Mantén el servicio limitado al entorno local de desarrollo, usa solo clientes de confianza y desconecta la sesión al terminar. La web publicada debe cargar los recursos exportados sin depender de una sesión abierta del editor.

1. Revisa las fuentes y permisos de modelos, texturas y tipografías. Usa el MCP de Blender si está conectado o ejecuta Blender en segundo plano con un script reproducible de confianza. Trabaja en una escena nueva o en una copia. Respeta la escena abierta y los archivos previos. Si falta Blender, indica qué parte queda pendiente y conserva la interfaz utilizable.
2. Define unidades, cámara, eje de giro, encuadre móvil y de escritorio. Modela silueta, uniones y biseles antes de añadir detalle. Usa geometría real para las partes que cambian de perspectiva. Conserva objetos y materiales con nombres estables cuando la interfaz los controle. Comprueba normales, pivotes y escala al exportar.
3. Guarda el original editable y exporta una copia GLB con los elementos necesarios. Revisa en el navegador las diferencias de ejes, color, iluminación y materiales. Hornea texturas procedurales si el formato no las conserva o recrea el efecto en el visor. Verifica que la versión entregada se abre desde su destino real.
4. Muestra primero una imagen estática del mismo encuadre con espacio reservado. Conserva títulos, valores, enlaces, descripciones y botones en HTML. Marca el lienzo decorativo como tal y comunica cualquier información esencial también con texto. Si el visor falla, se pierde el contexto o se desactiva JavaScript, la tarea debe seguir disponible.

En escenas de producto verifica [materiales e iluminación](photorealism.md).
