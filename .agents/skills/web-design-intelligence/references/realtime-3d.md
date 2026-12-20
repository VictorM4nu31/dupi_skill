# Interacción 3D en tiempo real

Si se pide 3D en tiempo real, navegación libre, manipulación de piezas o animación interactiva, sigue las reglas de tiempo real junto con las de movimiento y realismo. Evalúa la experiencia en la página final.

## Reglas de tiempo real

Aplica las reglas pertinentes a la acción solicitada. Un vídeo o una secuencia de renders puede ilustrar la entrega. Para llamarla interactiva en 3D, el visor debe calcular nuevas vistas de la geometría durante el uso.

## R41 · Contrato de interacción

Anota por acción la entrada, la pieza o cámara afectada, el estado inicial, el límite físico, la respuesta visible, cómo volver y la alternativa accesible. Prioriza lo que el visitante necesita inspeccionar.

## R42 · Fuentes

Comprueba si hay escenas editables, mallas, materiales y permisos. Si sólo hay fotos, explica qué geometría se reconstruye y qué zonas son aproximadas. Para una creación nueva modela desde los requisitos.

## R43 · Preparación

Agrupa por material las partes inmóviles compatibles. Separa piezas articuladas y conserva orígenes, ejes locales, unidades, jerarquía y holguras. Comprueba poses extremas antes de exportar y después de importar.

## R44 · Carga

Usa un formato y un motor compatibles con el proyecto y con la forma de abrir la entrega. Comprueba rutas, decodificadores, texturas y permisos de origen. Si se pide abrir sin servidor, prueba el archivo descargado sin red.

## R45 · Materiales

Aplica la [revisión de realismo](photorealism.md#revisión-de-realismo). Conserva la escala de detalle al cambiar la cámara. Contrasta materiales claros, oscuros, transparentes y especulares según proceda. Registra las simplificaciones del motor frente al render de referencia.

## R46 · Iluminación

Mantén el entorno en coordenadas de escena al orbitar. Ajusta exposición y conversión de color una sola vez. Prueba reflejos desde ángulos intermedios. Actualiza sombras cuando cambien los emisores o receptores y revisa el contacto de piezas en movimiento.

## R47 · Cámara

Calcula el encuadre a partir de la caja del sujeto, las poses permitidas, el campo de visión y el rectángulo disponible tras colocar la interfaz. Recalcula al rotar o redimensionar sin reiniciar el estado. Limita el giro donde la cámara atraviese superficies.

## R48 · Control directo

Admite puntero, tacto y teclado. Separa toque de arrastre, libera captura al cancelar y respeta el desplazamiento de la página. Ofrece una manera visible de recuperar la vista. Conserva foco, nombres y estados en HTML.

## R49 · Animación

Integra por tiempo transcurrido. Usa pivotes mecánicos, límites, aceleración y frenado coherentes. Responde a una segunda orden desde la pose actual. Evita saltos al invertir, cambiar de pestaña o terminar el arrastre.

## R50 · Accesibilidad

Con movimiento reducido aplica directamente el destino y permite inspección manual. Da control de pausa para movimiento continuo. Una animación breve de respuesta puede terminar en reposo. Evita depender sólo de color, movimiento o gestos ocultos.

## R51 · Presupuesto

Ajusta resolución y coste según las condiciones observadas. Reduce primero pases invisibles y trabajo en reposo. Protege la legibilidad de etiquetas, siluetas y materiales. Comprueba la variante ligera antes de presentarla como equivalente.

## R52 · Ciclo de vida

Dibuja a demanda. Suspende al ocultar, reanuda sin acumular tiempo y cancela cargas obsoletas. Al desmontar elimina escuchas, bucles y recursos propios. Comprueba que volver a la vista no duplique el trabajo.

## R53 · Fallos

Prueba sin WebGL y ante pérdida de contexto. Mantén contenido y vistas de respaldo identificables. Desactiva o sustituye las acciones que requieran el motor. No informes una prueba de respaldo como éxito de aceleración.

## R54 · Prueba funcional

Comprueba carga de mallas y dibujo real. Con la cámara fija, activa cada mecanismo y verifica la transformación de la pieza prevista. Con el mecanismo fijo, arrastra a una posición arbitraria y comprueba perspectiva, oclusión o paralaje. Dos capturas diferentes por sí solas no demuestran 3D.

## R55 · Prueba temporal

Observa inicio, punto intermedio, interrupción, inversión y reposo. Comprueba que el resultado final corresponde al estado anunciado. Repite con movimiento reducido y en las orientaciones solicitadas. Registra por separado interacción real y grabación programada.

## R56 · Entrega

Enlaza el visor operativo y distingue fuentes editables, capturas y vídeo. Documenta los tamaños revisados, modo de renderizado, controles y limitaciones concretas. No extrapoles rendimiento de emulación a hardware físico.
