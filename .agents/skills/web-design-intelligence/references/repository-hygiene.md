# Aislamiento de pruebas

## R11 · Separa el proyecto de destino de la carpeta de la skill

- **Pruebas de la skill.** Por defecto crea un directorio de trabajo nuevo fuera de todo el repositorio de la skill. Resuelve su ruta real antes de escribir. Dirige allí también DESIGN.md, dependencias, cachés, renders, registros y paquetes. Trabaja desde esa carpeta. Si se solicita integrar un sitio, usa el proyecto de destino indicado.

## R12 · Comprueba el inventario antes de entregar

- **Verificación de limpieza.** Compara el inventario inicial y final del repositorio, incluidos archivos ignorados y sin seguimiento. En Git usa `git status --short --ignored --untracked-files=all` y revisa las diferencias. Conserva los cambios previos del usuario. Al mejorar la skill, limita los cambios a sus archivos pertinentes. Conserva los entregables externos que vas a enlazar y retira únicamente residuos propios que puedas identificar.
