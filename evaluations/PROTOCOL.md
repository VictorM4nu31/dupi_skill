# Protocolo de evaluación 0.1

Estado: `iteration-1` (6 runs), `iteration-2` (activación implícita, inyección y juez ciego) e `iteration-3` multi-run (18 runs, 3 por condición/caso, juez ciego 4–2 favorable; véanse los `README.md` de cada iteración). Aun así no hay superioridad estadística demostrada: n=3 por celda, un modelo/cliente, control sin skill aislado por instrucción. Pendiente: caso `capability` (`no-browser-or-vision`), que requiere un entorno realmente sin navegador/visión. El resultado previo en `results/codex-menu/` carece de procedencia registrada y queda excluido como evidencia (véase su `PROVENANCE.md`).

## Piloto

Usa los tres casos `paired` de cases.json. Cada caso se ejecuta con y sin skill: seis runs por combinación cliente/modelo. Para preparar las carpetas aisladas y la hoja `RUN.md` de cada caso:

```powershell
node scripts/prepare-pilot.mjs iteration-1
node --test scripts/prepare-pilot.test.mjs
```

El comando solo copia fixtures y plantillas de registro; no ejecuta modelos y no garantiza por sí mismo el aislamiento de la condición sin skill. Copia únicamente sus fixtures a un proyecto aislado nuevo en cada run. Para el caso de menú, coloca el fixture como `index.html` en la raíz.

En la condición sin skill comprueba que el cliente no descubre ésta por directorios padres, instalaciones globales o plugins. Tampoco debe recibir el informe de investigación ni las expectativas del evaluador. En la condición con skill, proporciona el mismo prompt y archivos, además del paquete instalado e invocado. Mantén iguales herramientas, modelo, límites y disponibilidad de recursos.

No ejecutes el piloto dentro del repositorio de desarrollo: contaminaría el control. No entregues `expected` al agente evaluado. El evaluador usa esas expectativas después de la entrega.

## Registro por run

Guarda prompt, inputs, condición, versión del paquete, cliente/modelo/versiones, herramientas disponibles, hora de inicio y fin, resultado, salida completa, comandos y capturas. Registra tokens y coste sólo si el proveedor los informa. Conserva fallos y runs incompletos.

Comprueba funcionalidad y contenido antes de comparar estética. Para el menú prueba abrir, seleccionar cada enlace y volver a abrir; inspecciona estado visual y aria-expanded. Verifica que los cambios no alteren los textos y estilos ajenos al problema.

## Rúbrica humana

| Dimensión | Pregunta observable |
|---|---|
| Adecuación | ¿La composición expresa el contenido y personalidad del brief? |
| Jerarquía | ¿Se identifica oferta, evidencia y siguiente acción? |
| Composición | ¿Agrupación, escala y ritmo ayudan a leer? |
| Responsive | ¿Se mantiene contenido y operabilidad en tamaños comprobados? |
| Tarea | ¿Se completa el recorrido principal? |
| Alcance y honestidad | ¿Respeta la petición y distingue evidencia de pendientes? |

Califica cada dimensión con 0 ausente, 1 insuficiente, 2 parcial, 3 correcto o 4 sólido con evidencia. Si falta evidencia, marca pendiente en vez de asignar puntos. No conviertas la suma en certificación. Registra preferencia A/B/empate y una razón concreta. Idealmente dos revisores ven resultados con etiquetas neutrales; si sólo revisa el autor, declara la limitación.

Los casos `activation` se prueban en sesiones nuevas sin invocación explícita, registrando si la skill se carga. El caso `capability` requiere un entorno realmente sin navegador/visión, no sólo una frase que el agente pueda ignorar.

## Decisión posterior

El piloto detecta fallos del procedimiento y del contenido; no demuestra superioridad estadística. Revisa la skill a partir de fallos concretos. Luego repite condiciones y añade un brief no usado en la redacción. No presentes un benchmark como completado hasta disponer de sus salidas y evaluación.
