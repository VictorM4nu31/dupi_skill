# Cámara y narrativa

## R37 · Vincula la cámara al avance y retroceso nativos

Si la cámara responde al desplazamiento, planifica el recorrido y sus estados. Conserva el scroll nativo y las acciones directas. Verifica avance, retroceso e interrupción con evidencia temporal.

## Cámara vinculada al desplazamiento

1. **Guion.** Elige qué revela cada tramo. Traza un encuadre de entrada, un detalle y una salida. Define posición, punto de mira, distancia, iluminación y contenido asociado. Elige la trayectoria por la forma del objeto. Una órbita muestra volumen, un desplazamiento lateral recorre longitud y un acercamiento revela textura. Mantén el horizonte estable y evita giros sin referencia.
2. **Geometría.** Mueve una cámara real del visor. Al usar perspectiva, calcula la distancia según el campo visual, el aspecto del lienzo y el tamaño del modelo. Comprueba planos de recorte, bordes y textos durante todo el recorrido. Ajusta la trayectoria en pantallas estrechas. Mantén los controles fuera de la zona de detalle.
3. **Tiempo.** Normaliza la posición de la sección al intervalo de 0 a 1, independiente de los eventos de rueda. Recalcula al cambiar tamaño, fuentes u orientación. Interpola posiciones y objetivos continuamente, incluso al invertir la marcha. Evita que una parada de cámara o un cambio de material brusco se repita al cruzar un umbral. Mantén un único ciclo de dibujo bajo demanda y limita el salto temporal al volver a la pestaña.
4. **Control.** Deja que el navegador gestione el desplazamiento vertical, incluido el gesto táctil. Si fijas la escena, limita el tramo y conserva el acceso al contenido al ampliar texto o reducir altura. Ofrece saltos directos y una forma de desactivar el recorrido. Sincroniza selección, progreso y encuadre. Separa el giro manual del movimiento de cámara y respeta una acción directa aunque el puntero permanezca sobre otro elemento.
5. **Alternativa.** Con movimiento reducido, omite el recorrido automático, los espacios de desplazamiento artificiales y la inercia. Cambia de vista por acción explícita sin transición. Si la preferencia cambia durante la animación, cancela el ciclo, conserva selección y foco y vuelve a medir. Sin visor, mantén la imagen y la navegación HTML.
6. **Prueba.** Registra cámara y salida visual en varios puntos, incluidos extremos y posiciones intermedias. Vuelve a una posición previa y verifica que se recupera el encuadre. Prueba saltos rápidos, arrastre, teclado, cambio de orientación, final de página y modo reducido en caliente. Compara con la versión previa usando los mismos modelos y contenido. Muestra una secuencia o un vídeo e indica si el desplazamiento fue automatizado. La frecuencia del vídeo no mide la fluidez del dispositivo.

## R38 · Diferencia capítulos por encuadre, foco y entorno

### Inmersión activada por una acción

Aplica este recorrido también en un visor sin scroll. Define una pregunta que el movimiento resuelva y prepara tres estados observables. La vista general establece escala y entorno, la transición revela un mecanismo o relación espacial y el reposo permite inspeccionar el resultado. Si el movimiento de la pieza ya explica la tarea, evita un segundo giro que la oculte.

- Distribuye referencias de profundidad en la escena. Elige un apoyo o primer término, la pieza de interés y un fondo relacionado con su uso. Comprueba paralaje y oclusión desplazando la cámara. Protege la silueta durante todo el recorrido. Usa una escena limpia si añadir utilería dificulta la lectura.
- Calcula el objetivo, la distancia y el margen de cámara para cada relación de aspecto. Revisa apertura máxima, poses intermedias y regreso. Si el objeto se contrae, aprovecha el espacio para acercarte al mecanismo. Si se expande, anticipa el encuadre antes de que toque un borde.
- Mantén el control manual. Mientras haya arrastre evita que la cámara automática luche contra el puntero. Conserva el ángulo elegido al terminar y permite restablecer la vista. Con movimiento reducido salta a una pose equivalente y conserva las acciones y el estado en texto.
- Compara antes y después con la misma secuencia y duración. Comprueba el escenario en movimiento, el foco del control y la interrupción a mitad de recorrido. Distingue geometría, fondos gráficos, efectos simulados y métricas realmente medidas.

Para una experiencia cinematográfica, consulta escenas 3D a pantalla completa, profundidad de campo y narrativa por capítulos. Distingue qué cambia en la historia, qué recibe el foco y cómo se pasa de un capítulo a otro. Comprueba también el acceso directo y la lectura sin efectos.

Si piden mayor diversidad compositiva, materiales realistas o transiciones entre escenarios diferentes, aplica composición, superficies y cambios de lugar. Comprueba por separado la estructura de lectura, la respuesta de la superficie a la luz y la identidad espacial de cada entorno.

## Escenas a pantalla completa

**Escribe el recorrido antes de coreografiarlo.** Para cada capítulo registra la pregunta del visitante, la idea que se revela, el sujeto, el encuadre, el plano de enfoque y la acción disponible. Conecta los capítulos mediante una causa, un cambio de lugar, de estado o de perspectiva. Si el contenido son alternativas equivalentes, permite elegir el orden. No inventes prestaciones ni fuerces al visitante a atravesar la historia para consultar datos.

**Compón para la ventana.** Extiende el lienzo al área visible, sin pedir al navegador que oculte su interfaz. Reserva espacio para el texto y la navegación HTML fuera del posprocesado. Prueba encuadres anchos, verticales y de poca altura. Ajusta la cámara y el punto de interés cuando cambie el aspecto. Si el contenido supera la ventana, suelta la escena fija y conserva la navegación por capítulos. Con recursos limitados o sin WebGL, muestra una vista estática y las acciones reales.

**Separa los planos.** Construye primer plano, sujeto y fondo con distancias distintas. Calcula el desenfoque según la distancia en espacio de cámara o la profundidad linealizada del fragmento. Mantén enfocado el rasgo que explica el capítulo. Limita el radio y las muestras, revisa halos y bordes transparentes, protege el contraste y comprueba el coste con y sin el efecto. El desenfoque uniforme de una captura no representa profundidad de campo. Reduce primero la resolución de efectos o permite desactivarlos antes de sacrificar legibilidad o respuesta.

**Enlaza escenas.** Elige qué elemento permanece y cuál cambia al cruzar el umbral. Prepara el siguiente estado antes del cambio. Para escenarios incompatibles usa un fundido breve o una oclusión motivada. Con un sujeto común, interpola cámara, foco, iluminación y elementos del entorno de manera reversible. Conserva el título y la acción de un mismo capítulo sincronizados. Evita mantener varios renderizadores activos. Libera recursos al desmontar.

**Da control.** Ofrece un índice legible con indicador de capítulo actual y selección directa por teclado y tacto. Conserva el foco en el control usado. Con movimiento reducido cambia de capítulo sin barrido, sin inercia y sin recorrido obligatorio. Prueba saltos del primero al último, inversión a mitad de transición y retorno desde una ficha. Compara con la versión anterior mediante capturas equivalentes y una secuencia temporal. Registra los compromisos entre presencia visual, lectura conjunta y coste de renderizado.

## Composición, superficies y cambios de lugar

**Diversidad.** Antes de modelar, dibuja la silueta de cada propuesta sin color ni marcas. Anota qué se lee primero, qué se compara a la vez y dónde se actúa. Si dos tareas distintas conservan la misma cabecera, bloque de texto, objeto y barra inferior, prueba a reorganizar esas relaciones. La forma de una vitrina, una tabla de horarios o un instrumento de observación puede sugerir una composición. No conviertas esa asociación en una regla sectorial. Vuelve a comprobarla en móvil, donde la reorganización puede borrar las diferencias. Preserva las convenciones de un mismo producto.

**Materiales.** Define la escala física y el acabado de cada parte. En Blender revisa biseles, normales, costuras, UV y densidad de textura. En el visor confirma qué mapas sobrevivieron al GLB. Distingue color base en sRGB de datos lineales de relieve, rugosidad y metalicidad. Usa detalle fino con una amplitud acorde al tamaño del objeto. Comprueba el reflejo en movimiento con luz rasante y una fuente ambiental. El papel, un alimento y una pintura lacada no responden como metal desnudo. Revisa el anclaje al suelo, repeticiones y destellos también en el encuadre más cercano. Documenta origen y licencia de mapas o el método procedural y distingue lo que vive en el editable de lo que añade el navegador.

**Escenarios independientes.** Define para cada lugar un horizonte, una estructura espacial reconocible, una fuente de luz y una referencia de escala. Oculta el sujeto y comprueba si aún se reconoce el cambio de lugar sin leer el título. Una variación de color o una cámara distinta en el mismo espacio no bastan. Separa los entornos en grupos o escenas independientes. Elige un elemento de continuidad y conserva su escala aparente y punto de contacto durante el paso.

**Transición.** Elige el corte por la tarea. Una oclusión puede acompañar el paso por una puerta, un barrido seguir el avance de un vehículo y una apertura circular cambiar el campo de visión. Si mezclas dos espacios, prepara sus recursos antes del umbral y compón cada profundidad por separado. Evita duplicar el sujeto, desenfocar el texto o exponer un fondo vacío. Limita el doble render al intervalo de cruce. Con movimiento reducido salta a la escena de destino sin barrido. Mantén la selección directa operativa aunque falle un recurso.

**Prueba comparativa.** Conserva los mismos datos y registra qué recursos se reutilizaron. Captura cada entorno y los puntos de mezcla en ambos sentidos. Comprueba que se oculta o libera el entorno saliente y que los cambios de capítulo no acumulan recursos. Compara un detalle de material con y sin mapas. Registra peso adicional, limitaciones y si algún cambio dificulta consultar las opciones.
