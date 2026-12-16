# Web Design Intelligence 1.0.0 · Distribución local

La versión cubre sitios de marca, páginas de presentación, portafolios y ajustes visuales. Se distribuyen por separado la skill y el evaluador opcional para HTML local. Los programas de experimentación con OpenCode permanecen en el repositorio.

## Instalación comprobada

Se extrajeron ambos ZIP en una carpeta temporal con espacios fuera del repositorio. Se cotejaron los 14 archivos de la skill con el origen y los 21 archivos del evaluador con el manifiesto. [Huellas de los ZIP](SHA256SUMS) y [registro de instalación](install.json). Los hashes corresponden a estas copias concretas. Una recompresión puede cambiar el hash del archivo ZIP.

La instalación exclusivamente desde caché no encontró playwright-core. Se usó npm ci con versiones fijadas, preferencia por caché y scripts de instalación desactivados. Se utilizó Chrome local. El evaluador extraído aprobó [seis comprobaciones](validate.json) a 320 y 1440 px y recuperó una observación mediante detail. La skill pasó la validación de referencia. Los dos paquetes incluyen su licencia MIT. Las dependencias del evaluador se instalan aparte y conservan sus propias licencias.

Se comprobó la copia extraída en [Codex CLI](codex.json) y [OpenCode](opencode.json). En cada cliente se observó una sola skill en tratamiento y ninguna en el control. La huella SHA-256 del núcleo coincide. Codex sólo se usó para inventario.

## Umbría · Caso nuevo de diversidad visual

El [encargo asistido](attempts.json) pide dos propuestas sobre tres plantas de papel. MiMo completó la activación y la lectura de la guía después de una primera lectura fallida. El [original](with-skill/index.html) ocupa 4240 de 4400 caracteres. [Consumo informado](usage.json).

La propuesta A recorre cada pieza y la compara con la altura de la repisa. La B coloca juntas Nube y Faro, que caben bajo 30 cm, y separa Junco. La [captura móvil](with-skill/320.png) y la [de escritorio](with-skill/1280.png) muestran el cambio. Las [pruebas de escala](../../../scripts/umbria.test.mjs) verifican la proporción de las seis siluetas respecto a la línea, el orden y la agrupación en [cuatro anchos](with-skill/layout.json). [Axe](with-skill/accessibility.json) no detectó fallos ni controles pendientes a 320 y 1280 px. No se ha evaluado todo el recorrido con tecnologías de asistencia.

Este ensayo demuestra una solución posible bajo activación asistida. No demuestra selección espontánea ni resultados independientes del modelo. No se publicó la versión ni se modificó una instalación global.
