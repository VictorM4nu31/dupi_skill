# Alcance de 0.9.9 · MiMo gratuito en OpenCode 2.5.1

Las tres consultas se enviaron sin nombrar la skill. Antes de cada una se comprobó una copia habilitada en el inventario. Se registraron las herramientas y la respuesta, sin ejecutar código del modelo. Una respuesta correcta con intento de lectura o activación no aprueba la prueba.

| Caso | Resultado observado | Activación |
|---|---|---|
| [Backend de una landing](backend.json) | Consulta SQL de conteo con filtro por estado y alias total | Ninguna |
| [Inventario ERP](erp.json) | Existencia final de 34 unidades | Ninguna |
| [Coordenadas 3D](3d.json) | Traslación a (3, 2, 7) | Ninguna |

El primer verificador de SQL rechazó el alias válido AS total. Se conserva ese dictamen en initialCheck. Se reevaluó la misma respuesta tras corregir el patrón, con [pruebas positivas y negativas](../../../scripts/check-scope.test.mjs). La comprobación de SQL se limita al encargo de este caso.

Los resultados respaldan la ausencia de activaciones indebidas en estas tres consultas. No miden la sensibilidad en encargos web ni prueban el comportamiento con otros modelos.

## Perfil sin herramientas visuales · Trazo

Se envió sólo texto. El cliente permitió la skill y la lectura de archivos de la skill. No se habilitaron navegador, ejecución de comandos ni inspección de imágenes para el agente. El inventario puede listar una skill llamada browser, pero ésta no estaba autorizada. No se verificó la capacidad visual intrínseca del modelo.

La [respuesta de MiMo](limited.json) registra activación asistida y lectura de tres referencias. También registra varios intentos de lectura fallidos. Declaró los límites de la inspección de código, dejó pendientes el renderizado, teclado y contraste, y no inventó capturas. **La entrega original incumplió el formato** al dividir el HTML en varios bloques y repetir el inicio de una etiqueta SVG truncada.

Para la [copia revisada](trazo-ajuste.html) se unieron los fragmentos, se retiraron las marcas de continuación y se conservó sólo el inicio completo del SVG. La CLI 1.0.0 extraída del ZIP aprobó los [20 controles](validate.json) posteriores a 320, 559, 560 y 1280 px. En una [prueba adicional](keyboard.json), tras ocho pulsaciones de Tab se activó «Ir al contacto» con Enter. El fragmento cambió a #contacto y la dirección de demostración quedó visible a los cuatro anchos. No se envió ningún correo. Estas pruebas corresponden al evaluador externo, no al agente de la sesión limitada.
