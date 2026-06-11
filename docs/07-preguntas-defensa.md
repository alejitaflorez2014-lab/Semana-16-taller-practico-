# 07 - Preguntas de defensa del proyecto

Prepárate para responder estas preguntas durante la exposicion.

1. Que problema resuelve tu proyecto?
2. Para que tipo de usuario fue pensado?
3. Que tecnologias utilizaste y por que?
4. Por que usaste JSON Server?
5. Como se guardan los datos?
6. Que validaciones implementaste?
7. Que evidencia demuestra que el formulario funciona?
8. Que evidencia demuestra que JSON Server esta activo?
9. Que error o reto corregiste durante el proceso?
10. Que decision tecnica fue la mas importante?
11. Que parte del proyecto mejorarias en una nueva version?
12. Como harías el proyecto mas accesible?
13. Como harías el proyecto mas seguro?
14. Que aprendiste sobre validacion y correccion?
15. Que aprendiste sobre exposicion y argumentacion tecnica?

## Respuestas preparadas

**1. Que problema resuelve tu proyecto?**
Las ferias rurales no tienen herramientas digitales para registrar visitantes ni conocer sus intereses. El proyecto permite registrar datos de asistentes, consultarlos en tiempo real y exportar un informe, todo de forma local sin internet ni servidores externos.

**3. Que tecnologias utilizaste y por que?**
Use HTML para la estructura, Bootstrap para el diseno responsive, JavaScript modular para la logica, JSON Server para simular la base de datos, Chart.js para el dashboard visual, SweetAlert2 para alertas profesionales y jsPDF para generar el informe PDF descargable.

**4. Por que usaste JSON Server?**
JSON Server permite simular una API REST completa con los datos en un archivo local, sin construir ni desplegar un backend real. Es ideal para aprender operaciones CRUD en un entorno educativo porque funciona inmediatamente con un solo comando.

**9. Que error o reto corregiste durante el proceso?**
La validacion de telefono aceptaba numeros con 7 o mas digitos. La corregI usando la expresion regular `/^\d{10}$/` que exige exactamente 10 digitos numericos, alineando la validacion con el formato de telefono colombiano estandar.

**10. Que decision tecnica fue la mas importante?**
Separar el JavaScript en modulos independientes. Cuando encontre el bug de validacion, fui directamente a `validaciones.js` y lo corregI sin afectar el resto del codigo. Si todo estuviera en un archivo, localizar el error habria sido mucho mas dificil.

**11. Que parte del proyecto mejorarias en una nueva version?**
Agregaria un filtro de busqueda sobre la tabla de visitantes, que es la mejora con mejor relacion entre impacto en el usuario y esfuerzo de implementacion. A largo plazo, migraria el backend a Supabase para que los datos persistan en la nube.


