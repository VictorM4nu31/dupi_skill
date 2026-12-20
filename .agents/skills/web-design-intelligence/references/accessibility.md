# Accesibilidad visual y operativa

## R29 · Asegura el contraste en cada estado del fondo

En fondos CSS con varias capas, separa el color base en `background-color` y los degradados en `background-image`. Verifica que el navegador dibuje cada muestra y que su imagen calculada no sea `none`. Comprueba en gris la diferencia entre el motivo y su fondo. Para marcas claras usa una base más oscura. Si una figura depende de ::before y ::after, comprueba que ambos generen contenido visible tras compactar el CSS. Una ilustración puede cruzar zonas del diseño si deja una reserva limpia para el texto. Para texto, enlaces y estados usa superficies de color uniforme con contraste comprobable en todo el recorrido, incluso al desplazar la página. Expresa el estado también con palabras. En fondos oscuros, define el color de los enlaces comunes además del botón principal. Recorre cada acción con Tab y con el puntero. Si cambia el fondo, comprueba de nuevo el contraste del texto y la visibilidad del foco.

### Composición, tipografía y contraste

Compara título, primer párrafo representativo, agrupaciones, alineaciones y separaciones con el contenido real. Registra tamaño, peso, interlineado, longitud de la última línea, alturas y recortes. Una línea adicional puede ser una adaptación válida. Contrasta con capturas y con la tarea del visitante.

Mide los pares de color efectivos con la [referencia de contraste de WCAG](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Para texto normal comprueba 4,5 a 1 y para texto grande 3 a 1 cuando corresponda. Revisa los fondos reales tras aplicar transparencia, degradados, imágenes y capas. Si el fondo cambia, repite en inicio, transición, reposo, foco, interacción y movimiento reducido. Marca como pendiente cualquier combinación que el analizador no pueda resolver.

Antes de modificar un color compartido, identifica la variable o regla que controla cada uso. Ensaya el cambio en una copia y verifica todos sus pares, incluidos los que ya pasaban. Conserva la identidad visual y evita sustituir colores globalmente por coincidencia de valor.

## R30 · Recorre las acciones con teclado y puntero

- **Acción principal.** Confirma el rol, el nombre accesible, el destino y el estado esperado. Recorre la interfaz con Tab y Mayús+Tab, activa con teclado y comprueba la recepción del puntero sin lanzar operaciones externas. Para un fragmento verifica el elemento visible tras navegar. Para correo revisa destinatario y parámetros decodificados. Simula los envíos y distingue la recepción del clic de la finalización de la tarea.
- **Accesibilidad.** Revisa orden de lectura, etiquetas, texto alternativo, avisos de error, trampas de teclado y retorno del foco. Si se utiliza axe, conserva por separado infracciones y resultados incompletos con regla, nodo y versión. Completa la revisión manualmente.

Resuelve destinos de enlaces y estados de interacción. No presentes formularios sin backend como envíos exitosos. Para prototipos, identifica la simulación y conserva una salida clara hacia la acción real cuando exista.
