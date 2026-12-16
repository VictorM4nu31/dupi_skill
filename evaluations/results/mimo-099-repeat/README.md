# Lumbre · Segunda ejecución del núcleo

Se repitió sólo el núcleo de 0.9.9 en otra carpeta temporal con el [mismo encargo](core-only/attempts.json), OpenCode 2.5.1 y MiMo gratuito. Los [inventarios inicial](../mimo-099-lumbre/core-only/inventory-r2.json) y [nuevo](core-only/inventory-r2.json) coinciden en la huella de SKILL.md. Se registró una activación completada y ninguna lectura adicional. El identificador r2 es local a cada carpeta.

| Ejecución | Entrada | Salida | Caché leída | Segundos | Caracteres |
|---|---:|---:|---:|---:|---:|
| [Inicial](../mimo-099-lumbre/core-only/usage-r2.json) | 35 608 | 32 542 | 4608 | 763,1 | 3313 |
| [Repetición](core-only/usage-r2.json) | 3345 | 19 647 | 1344 | 411,7 | 3443 |

El paso más largo de la repetición registró 19 597 tokens de salida frente a 32 000 en la primera. La demanda sigue siendo variable. Los dos ensayos informaron coste cero. No se estima un ahorro estable con dos observaciones.

La [respuesta original](core-only/core-only/index.html) cumple el presupuesto de 3600 caracteres y pasa el [recorrido a cuatro anchos](core-only/core-only/checks.json). No se repitió el cierre HTML truncado. [Axe](core-only/core-only/accessibility.json) dejó pendiente el contraste sobre patrones. La [variante diagnóstica](core-only/ajuste/index.html) elimina dos degradados y separa las perforaciones decorativas de las cajas de texto. Pasó [axe](core-only/ajuste/accessibility.json) a 320 y 1280 px y las [pruebas de interacción](core-only/ajuste/checks.json). La variante no participa en el ensayo ciego.
