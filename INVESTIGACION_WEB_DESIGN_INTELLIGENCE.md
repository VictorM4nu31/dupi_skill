# Web Design Intelligence: investigación y propuesta de planeación v0.2

Fecha de consulta: 11 de diciembre de 2026.

Documento base: `PLANEACION_WEB_DESIGN_INTELLIGENCE.md` (versión 0.1, conservado fuera de este repositorio). Se conserva sin cambios.

Prioridades confirmadas por el usuario: sitios de marca, landing pages y portafolios; clientes objetivo: OpenCode y Codex. Modelos concretos y stack de las primeras pruebas: pendientes.

Este informe distingue hechos documentados, recomendaciones de arquitectura e hipótesis que necesitan experimentos. Es una investigación para planear: no se ha implementado ni instalado la skill, ejecutado benchmarks ni verificado el descubrimiento en los clientes locales.

## 1. Decisión central

Recomiendo empezar con **una skill de dirección y ejecución de diseño web**, referencias condicionales y una evaluación pequeña desde el primer prototipo. Mantener Business UI y 3D en el horizonte, sin convertirlos en dependencias del MVP.

La hipótesis de producto sería: «Con el mismo brief, contenido, modelo y herramientas, la skill ayuda a producir sitios más adecuados a la marca y mejor compuestos, sin deteriorar la funcionalidad ni disparar el trabajo necesario».

Esto es más comprobable que prometer páginas “no genéricas” o una puntuación universal de 90/100. La investigación documental no demuestra todavía que nuestra skill vaya a cumplir esa hipótesis.

## 2. Hallazgos que cambian la planeación

### 2.1. Un núcleo compartido para OpenCode y Codex

Agent Skills define una carpeta con `SKILL.md`, metadatos `name` y `description`, y recursos opcionales. Para portabilidad conviene usar un identificador en minúsculas con guiones, coincidente con la carpeta. [Especificación Agent Skills](https://agentskills.io/specification).

La documentación actual de OpenCode reconoce tanto `.opencode/skills` como `.agents/skills`, carga el cuerpo mediante su herramienta de skills y deja la lectura de referencias para cuando se necesiten. También documenta diferencias de su runtime V2 respecto al formato portable. [Skills en OpenCode](https://opencode.ai/docs/skills/).

La documentación de Codex describe descubrimiento en `.agents/skills` dentro del repositorio, carga progresiva y metadatos opcionales en `agents/openai.yaml`. La invocación explícita varía por superficie; CLI e IDE admiten `$` o `/skills`. [Construir skills para Codex](https://learn.chatgpt.com/docs/build-skills).

**Propuesta:** probar una única copia en `.agents/skills/web-design-intelligence/` como primera instalación de proyecto compartida. No duplicarla simultáneamente en varias rutas. Mantener adaptaciones del cliente fuera de las reglas de diseño. La documentación respalda esta opción; una prueba en las versiones instaladas debe confirmar su funcionamiento real.

### 2.2. Seis skills son una hipótesis de organización, no un requisito

La guía de Agent Skills recomienda unidades coherentes, información que aporte conocimiento útil y referencias que se carguen por condición. Tanto la fragmentación excesiva como una skill demasiado amplia tienen costes. [Buenas prácticas de creación](https://agentskills.io/skill-creation/best-practices).

**Propuesta:** comenzar con un núcleo y referencias para dirección artística, composición responsive, contenido, movimiento y validación. Separar una especialidad cuando tenga una petición independiente frecuente, entradas/salidas propias y evidencia de que su separación mejora el uso. “Minimalista” debe ser una dirección posible, no la identidad obligatoria del producto.

### 2.3. Ya existen skills públicas de dirección visual

La skill `frontend-design` de Anthropic trabaja identidad visual, contenido del tema, tipografía, composición y crítica de resultados. Su existencia constituye un antecedente útil; no acredita superioridad ni ofrece resultados comparativos sobre nuestra propuesta. [Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md).

**Propuesta de diferenciación:** trazabilidad desde el brief hasta las decisiones, adaptación a proyectos existentes, tratamiento explícito de recursos faltantes y evidencia de validación. Evitar competir únicamente con una lista más larga de prohibiciones estéticas. Si más adelante se reutiliza código o texto externo, revisar la licencia específica del archivo antes de incorporarlo.

### 2.4. Conviene evaluar un formato de tokens existente

DTCG 2025.10 define un formato de intercambio con tipos, valores y referencias. Es un informe del Community Group, no una recomendación W3C. [Design Tokens Format Module](https://www.designtokens.org/tr/2025.10/format/).

**Propuesta:** usar un subconjunto documentado si necesitamos intercambio entre herramientas. En un proyecto sencillo pueden bastar variables CSS semánticas. No introducir dos fuentes editables de verdad: DESIGN.md registra intención y apunta a los tokens implementados; no duplica todos sus valores. Validar compatibilidad del compilador elegido antes de afirmar soporte DTCG completo.

### 2.5. La apariencia debe evaluarse aparte del éxito de las tareas

NN/g describe cómo el atractivo visual puede influir en la percepción de usabilidad y ocultar dificultades durante una evaluación. [Aesthetic–Usability Effect](https://www.nngroup.com/articles/aesthetic-usability-effect/).

**Propuesta:** separar tres preguntas: ¿el sitio representa bien la marca?, ¿se entiende la información?, ¿se puede completar la acción principal? Una buena captura no basta para aprobar las tres.

## 3. Alcance del MVP confirmado

| Incluido | Evidencia de salida |
|---|---|
| Landing de producto o servicio | Propuesta comprensible y acción principal funcional |
| Sitio de marca | Dirección visual vinculada al contenido y al público |
| Portafolio | Proyectos y casos legibles; navegación y contacto utilizables |
| Ajustes sobre una web existente | Conservación de identidad y alcance solicitado |
| Movimiento sencillo cuando aporte valor | Contenido disponible con movimiento reducido |
| Adaptación responsive | Revisión de rutas y estados en tamaños acordados |
| Registro de decisiones y QA | DESIGN.md breve y evidencia verificable |

Se posponen: configuradores 3D, ERP/CRM, shaders, runtime creativo compartido, MCP propio y detector automático de originalidad. Son decisiones de alcance propuestas para esta versión, no restricciones permanentes.

El stack del sitio se conserva si ya existe. La skill no debe imponer React, Tailwind o Vite como condición de diseño. En proyectos nuevos, elegir un stack de prueba y registrarlo antes del benchmark para evitar comparaciones injustas.

## 4. Flujo recomendado según el tamaño del trabajo

La secuencia de diez pasos del documento base es útil como mapa, pero no conviene ejecutarla completa para cada petición.

| Modo | Ejemplo | Trabajo recomendado |
|---|---|---|
| Ajuste | Corregir el menú móvil | Inspeccionar, preservar decisiones, corregir y verificar |
| Página o sección | Añadir un caso de estudio | Leer identidad, definir jerarquía y estados, integrar y revisar |
| Diseño nuevo | Crear un portafolio | Brief, dirección, composición, implementación y evaluación |

Para diseño nuevo:

1. Inventariar contenido y recursos disponibles; distinguir datos reales y provisionales.
2. Definir público, tarea principal, personalidad y restricciones.
3. Si existe ambigüedad estética, comparar dos direcciones por su relación con el brief. Si la marca ya está definida, aplicarla.
4. Especificar orden narrativo, jerarquía, navegación y comportamiento móvil.
5. Implementar la primera ruta completa y funcional.
6. Revisar captura e interacción; corregir problemas observados.
7. Registrar decisiones finales, pruebas ejecutadas y pendientes.

**Criterio editorial propuesto:** cada sección debe responder una pregunta del visitante. No añadir testimonios, clientes, cifras, certificaciones o proyectos ficticios como si fueran hechos del negocio. El contenido provisional debe quedar identificado.

## 5. Cómo investigar referencias sin convertirlas en plantillas

Construir fichas breves basadas en problemas de diseño. Esta es una propuesta de método, pendiente de validación con los primeros proyectos.

| Campo | Ejemplo propio de ficha |
|---|---|
| Problema | El portafolio muestra imágenes, pero no explica la contribución del autor |
| Principio | Relacionar evidencia visual con contexto, responsabilidad y resultado |
| Decisión | Abrir cada caso con rol y problema; acompañar imágenes con explicación |
| Condición | Portafolios donde el visitante evalúa experiencia profesional |
| Límite | No inventar métricas para hacer el caso convincente |
| Evidencia esperada | Un lector identifica qué hizo la persona y cómo contactar |
| Fuente y procedencia | URL, fecha, observación concreta y recursos reutilizados, si los hay |

Separar tres bibliotecas: referencias de composición, patrones de interacción y recursos utilizables. Una galería visual puede inspirar una composición; no demuestra que una interacción sea accesible o eficaz.

Para futuras aplicaciones de negocio, GOV.UK aporta patrones organizados por tareas y Carbon documenta tablas, búsqueda, selección y acciones. Se pueden estudiar sus criterios sin adoptar toda su estética. [Patrones GOV.UK](https://design-system.service.gov.uk/patterns/), [Tablas Carbon](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines).

Para el MVP propongo empezar con 6–10 fichas propias, cubriendo jerarquía, ritmo, imágenes, narrativa de producto, casos de estudio y navegación. Esta cantidad es una propuesta de trabajo, no una cifra respaldada por un estudio. Evitar construir una enciclopedia antes de observar los primeros fallos.

## 6. Herramientas: reutilizar primero, empaquetar después

| Necesidad | Decisión propuesta | Motivo |
|---|---|---|
| Capturas e interacción | Playwright o navegador disponible en el cliente | Evidencia sobre el sitio realmente renderizado |
| Regresión visual | Comparaciones de Playwright | Ya ofrece `toHaveScreenshot`; Pixelmatch separado no es necesario inicialmente |
| Accesibilidad automatizada | axe mediante integración de Playwright | Complementar con recorridos manuales |
| Color | Culori si se necesita cálculo repetible | Dispone de utilidades de luminancia y contraste |
| Tokens | CSS del proyecto; DTCG cuando aporte intercambio | Evitar infraestructura sin consumidor |
| Movimiento | CSS como primera opción | Añadir una librería sólo si la secuencia la justifica |
| Reporte | Markdown y JSON pequeño | Convertirlo en CLI después de estabilizar las entradas y salidas |

Playwright advierte que las capturas cambian con sistema operativo, navegador y otras condiciones; las comparaciones necesitan un entorno consistente. [Comparaciones visuales](https://playwright.dev/docs/test-snapshots). Culori documenta `wcagLuminance` y `wcagContrast`; una función de contraste entre colores no equivale por sí sola a auditar todo el renderizado. [API de Culori](https://culorijs.org/api/).

**Cambio de prioridad:** comenzar con un procedimiento reproducible de captura y un reporte; añadir scripts donde se observe repetición. No construir los ocho subcomandos propuestos antes de comprobar su necesidad.

## 7. Calidad con límites explícitos

La guía WCAG 2.2 permite revisar criterios y técnicas por nivel. Para el primer protocolo deben contemplarse teclado, foco, contraste, reflow, etiquetas, tamaño de objetivos y alternativas a interacciones de arrastre cuando apliquen. [Referencia WCAG](https://www.w3.org/WAI/WCAG22/quickref/).

La propia documentación de Playwright indica que las pruebas automatizadas no detectan todas las violaciones WCAG. El informe debe distinguir aprobado, fallido, no ejecutado y no aplicable; cero incidencias de axe no equivale a conformidad completa. [Pruebas de accesibilidad](https://playwright.dev/docs/accessibility-testing).

Los umbrales LCP 2.5 s, INP 200 ms y CLS 0.1 del documento base coinciden con los publicados por web.dev, evaluados en campo al percentil 75. Conservar la separación entre mediciones de laboratorio y producción. [Web Vitals](https://web.dev/articles/vitals).

`prefers-reduced-motion` permite detectar la preferencia de reducir movimiento no esencial. La propuesta de QA es comprobar que el contenido y las acciones sigan disponibles al activar esa preferencia. [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion).

Contrato mínimo propuesto para evidencia: `checkId`, estado, ruta/estado de interfaz, entorno, método, archivo de evidencia, fecha y limitación. Ejemplo: «menú móvil / teclado / aprobado» requiere un recorrido; una captura aislada no demuestra ese resultado.

## 8. Experimento inicial antes de ampliar la arquitectura

La guía de evaluación de Agent Skills propone casos realistas y comparación con/sin skill. [Evaluar resultados de skills](https://agentskills.io/skill-creation/evaluating-skills).

### Casos propios propuestos

| Caso | Qué comprueba |
|---|---|
| Estudio de arquitectura con fotografías y proyectos | Composición editorial y peso del contenido visual |
| Landing de un servicio con pocos recursos gráficos | Claridad, jerarquía y confianza sin decoración de relleno |
| Portafolio profesional con casos extensos | Narrativa, lectura y navegación |
| Cambio acotado de menú o formulario en web existente | Respeto al alcance y a la identidad |

Primer piloto: elegir dos casos nuevos y el cambio acotado; ejecutar cada uno con y sin skill en un solo cliente y modelo. Son **6 ejecuciones**, útiles para detectar problemas del método, no para demostrar superioridad estadística. Después repetir tres veces por condición: **18 ejecuciones por combinación cliente/modelo** para esos tres casos. Si el presupuesto lo permite, repetir en el segundo cliente; registrar por separado el efecto del cliente y del modelo.

Mantener iguales brief, contenido, recursos, snapshot inicial, herramientas accesibles y presupuesto de trabajo. Registrar modelo exacto, versión del cliente, revisión de la skill, ajustes disponibles, duración, tokens/coste si el proveedor los informa y correcciones humanas. Usar espacios y sesiones aislados.

Revisión propuesta: dos personas, si están disponibles, comparan resultados sin conocer la condición y justifican preferencia. Si sólo revisa el autor, declarar esa limitación. Evaluar adecuación de marca, jerarquía, responsive y tareas por separado; admitir empates. Contar fallos y runs incompletos, sin descartarlos para mejorar la media.

Probar además la activación: debería entrar en una petición de landing o portafolio; no debería rediseñar la interfaz por una corrección de backend. Incluir un caso sin visión o navegador y verificar que declara lo que no revisó.

**Criterio de avance propuesto:** ausencia de regresiones bloqueantes, mejora observable y explicada en más de un brief, y coste de ejecución aceptable para el usuario. Mantener 90/100 sólo como objetivo provisional hasta calibrar la rúbrica. Reservar casos nuevos para una evaluación posterior, evitando optimizar exclusivamente los ejemplos de desarrollo.

## 9. Arquitectura mínima propuesta

```text
web-design-intelligence/
  skills/web-design-intelligence/
    SKILL.md
    references/
      art-direction.md
      content-and-assets.md
      composition-responsive.md
      motion.md
      validation.md
    assets/
      DESIGN.template.md
    scripts/                   # Sólo al existir automatización validada
  evaluations/
    cases/
    rubrics/
    results/
  docs/
    compatibility.md
    decisions.md
```

Esto es una estructura futura, no archivos creados. Las pruebas de instalación copiarían la carpeta distribuible a `.agents/skills/` en un proyecto de prueba. Las referencias deben viajar dentro del paquete y funcionar sin el repositorio maestro.

Matriz de compatibilidad que debe completarse con ejecución real:

| Prueba | OpenCode | Codex |
|---|---|---|
| Descubrimiento en la ruta compartida | Pendiente | Pendiente |
| Invocación explícita y activación por descripción | Pendiente | Pendiente |
| Lectura condicional de referencias | Pendiente | Pendiente |
| Acceso a navegador y revisión de capturas | Depende del entorno | Depende del entorno |
| Scripts con rutas que contienen espacios en Windows | Pendiente | Pendiente |
| Reanudación desde DESIGN.md | Pendiente | Pendiente |

## 10. Hoja de ruta revisada

| Orden | Trabajo | Condición de salida |
|---|---|---|
| 0 | Seleccionar primer modelo, stack y dos briefs completos | Entradas reproducibles y recursos identificados |
| 1 | Redactar núcleo breve y referencias mínimas | Skill legible; límites y activación claros |
| 2 | Comprobar descubrimiento en ambos clientes | Evidencia de carga, sin duplicados ni rutas rotas |
| 3 | Ejecutar piloto de 6 runs y revisar | Fallos identificados y decisiones de revisión documentadas |
| 4 | Automatizar capturas, checks y reportes repetidos | Script probado sobre caso correcto y caso con fallo |
| 5 | Ampliar muestra y probar casos no usados al redactar | Beneficio y limitaciones mejor caracterizados |
| 6 | Ampliar movimiento y extraer módulos si procede | Necesidad respaldada por uso |
| 7 | Investigar Business UI y 3D como extensiones | Casos concretos y presupuesto propio |

El 3D tiene costes de ciclo de vida específicos: Three.js documenta liberación explícita de recursos mediante `dispose`. Esto refuerza reservarle una etapa con pruebas propias, sin hacerla depender obligatoriamente de una librería de animación. [Limpieza de recursos Three.js](https://threejs.org/manual/pages/cleanup.html).

## 11. Cambios concretos al documento base

| Sección original | Cambio recomendado |
|---|---|
| 1. Visión | Incorporar Codex y acotar el MVP a marca, landing y portafolio |
| 2. Arquitectura | Una skill inicial; ruta compartida candidata `.agents/skills` |
| 3. Protocolo | Tres modos proporcionales al tamaño de la petición |
| 4. Conocimiento | Fichas de decisiones y casos; ampliar según fallos observados |
| 5. Originalidad | Posponer detector; evaluar adecuación y diferencias justificadas |
| 6. Minimalismo | Convertirlo en opción artística, no especialidad obligatoria |
| 10. Herramientas | Reutilizar integraciones; CLI después de validar contratos |
| 11. Modelos | Sustituir “gratuitos” como supuesto por matriz real de capacidades |
| 12. Calidad | Separar estética, tareas, checks técnicos y evidencia pendiente |
| 13–14. Evaluación y fases | Mover comparación al primer prototipo |
| 16. Fuentes | Añadir DTCG, Codex y fuentes verificadas de este informe |

## 12. Lo que queda por investigar

1. **Modelos concretos:** herramientas, visión, contexto y disponibilidad en cada cliente. “OpenCode” no identifica el modelo y “gratuito” no garantiza una capacidad.
2. **Contenido y activos reales:** cuánto mejora el resultado por la skill y cuánto por mejores imágenes o textos. Controlar esta variable en el benchmark.
3. **Stack inicial:** elegir uno para el piloto y otro sólo cuando interese medir portabilidad; no mezclar ambos factores desde el inicio.
4. **Idioma:** probar instrucciones en español o inglés sólo si aparece una diferencia práctica; no asumir que traducir mejora el rendimiento.
5. **Referencias visuales:** realizar una segunda investigación sobre sitios concretos de los sectores elegidos, incluyendo revisión visual. Aquí se investigaron documentación, métodos y herramientas; no se realizó una auditoría visual de galerías.
6. **Distribución:** validar primero instalación local; investigar empaquetado público y licencias cuando exista una versión útil.

El siguiente entregable recomendado es una especificación del MVP que cierre entradas, salidas, casos y criterios de aceptación. Después, redactar y probar la primera skill sobre esos casos.
