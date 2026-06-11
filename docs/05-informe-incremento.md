# 05 - Informe del incremento aplicado

Una entrega incremental debe demostrar avance. No basta con cambiar colores: debes explicar que mejoraste, que archivos modificaste y como probaste el resultado.

## Nombre del incremento

Correccion de validaciones criticas y mejora de la experiencia de usuario en operaciones destructivas.

## Problema o necesidad que mejora

El sistema aceptaba numeros de telefono con menos de 10 digitos, lo que permitia guardar datos invalidos en la base de datos. Ademas, el mensaje de confirmacion al eliminar visitantes era demasiado generico y no comunicaba claramente la irreversibilidad de la accion, lo que podia llevar a eliminaciones accidentales.

## Descripcion del incremento

Se realizaron dos correcciones funcionales en el codigo JavaScript:

1. **Validacion estricta de telefono**: Se reemplazo la validacion que aceptaba cualquier numero con 7 o mas digitos por una expresion regular `/^\d{10}$/` que exige exactamente 10 digitos numericos, alineando la validacion con el formato de telefono colombiano estandar.

2. **Mensaje de confirmacion mejorado**: Se reemplazo el mensaje generico "Estas seguro de eliminar este visitante?" por un mensaje explicito que informa al usuario que la accion es permanente e irreversible, siguiendo buenas practicas de UX en operaciones destructivas.

## Archivos modificados

| Archivo | Cambio realizado | Por que fue necesario |
|---|---|---|
| `src/js/validaciones.js` | Se cambio la condicion `telefono.length < 7` por `/^\d{10}$/.test(telefono)` y se actualizo el mensaje de error | La validacion anterior permitia guardar telefonos invalidos como "123" o "12345678" |
| `src/js/visitantes.js` | Se mejoro el texto del `confirmarAccion()` para indicar que la eliminacion es permanente e irreversible | El mensaje anterior no comunicaba la gravedad de la accion, generando riesgo de perdida de datos |

## Pruebas realizadas

| Prueba | Resultado esperado | Resultado obtenido | Evidencia |
|---|---|---|---|
| Ingresar telefono "123" en el formulario | Error: "Escribe exactamente 10 digitos numericos" | Error mostrado correctamente con campo marcado en rojo | evidencias/pruebas/telefono-invalido-corto.png |
| Ingresar telefono "12345678901" (11 digitos) en el formulario | Error: "Escribe exactamente 10 digitos numericos" | Error mostrado correctamente | evidencias/pruebas/telefono-invalido-largo.png |
| Ingresar telefono "3001234567" (10 digitos exactos) | Sin error, formulario avanza | Validacion exitosa, dato guardado | evidencias/pruebas/telefono-valido.png |
| Hacer clic en eliminar visitante | Aparece confirmacion con mensaje explicito sobre permanencia | Mensaje mejorado mostrado correctamente | evidencias/pruebas/confirmacion-eliminar.png |
| Confirmar eliminacion en el dialogo | Visitante eliminado de la tabla y de db.json | Eliminacion exitosa con alerta de exito | evidencias/pruebas/eliminacion-exitosa.png |
| Cancelar en el dialogo de confirmacion | Visitante permanece en la tabla | No se realizo ninguna eliminacion | evidencias/pruebas/cancelar-eliminar.png |

## Decision tecnica relacionada

Se decidio usar expresiones regulares (`/^\d{10}$/`) en lugar de validar solo la longitud del string porque las expresiones regulares son mas precisas: validan simultaneamente que el valor tenga exactamente 10 caracteres Y que todos sean digitos numericos. La validacion anterior con `.length >= 7` habria aceptado cadenas como "abc12345" despues de limpiar caracteres no numericos, lo que no es un comportamiento correcto.

La confirmacion mejorada sigue el principio de diseno "las acciones destructivas deben ser dificiles de hacer accidentalmente", documentado en las guias de UX de Nielsen Norman Group y aplicado en productos como GitHub, donde la eliminacion de repositorios requiere escribir el nombre completo del repositorio para confirmar.

## Resultado final

El incremento funciona correctamente: el formulario rechaza telefonos con un numero diferente a 10 digitos, muestra un mensaje claro con un ejemplo del formato esperado, y la confirmacion de eliminacion comunica explicitamente la irreversibilidad de la accion. Los datos guardados en db.json son ahora confiables en cuanto al formato del campo telefono.
