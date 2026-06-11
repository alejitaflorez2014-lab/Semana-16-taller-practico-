# README de entrega del estudiante

## 1. Datos generales

- Nombre del estudiante o equipo: [Tu nombre completo]
- Curso / grupo: [Tu curso y grupo]
- Fecha: Semana 16 - Entrega incremental final PRO
- Nombre del proyecto: Feria Rural Digital Pro

## 2. Descripcion del proyecto

Feria Rural Digital Pro es una aplicacion web que permite registrar visitantes de una feria rural, validar sus datos, guardarlos en una base de datos local simulada con JSON Server, y visualizar estadisticas en un dashboard con grafico interactivo. Incluye un modulo de entrega final con checklist interactivo, registro de decisiones tecnicas, plan de mejora continua y generacion de informe en PDF.

## 3. Problema o necesidad que resuelve

Las ferias rurales no cuentan con herramientas digitales para registrar y gestionar la informacion de sus visitantes. Sin un sistema de registro, es imposible conocer cuantas personas asistieron, cuales son sus intereses o hacer seguimiento posterior. Este proyecto resuelve ese problema con una aplicacion web local, sencilla y sin necesidad de internet ni servidores externos.

## 4. Tecnologias utilizadas

- [x] HTML: Estructura de todas las secciones de la pagina — formulario, tabla, dashboard, checklist, decisiones, mejoras, exposicion e informe.
- [x] CSS: Estilos personalizados con variables CSS, gradientes en el hero y las tarjetas de metricas, transiciones en el checklist y responsive para movil.
- [x] JavaScript: Logica completa separada en 9 modulos: api, app, config, dashboard, entregaFinal, exposicion, informePdf, mejoras, utils, validaciones y visitantes.
- [x] Vite: Servidor de desarrollo con soporte a modulos ES nativos, hot reload y build optimizado sin configuracion compleja.
- [x] JSON Server: API REST local que expone los endpoints visitantes, mejoras, checklist, decisiones, entregaFinal, bugs y preguntasDefensa desde db.json.
- [x] Bootstrap: Sistema de grilla de 12 columnas, componentes de formulario, tabla, badges, navbar y botones responsive.
- [x] SweetAlert2: Alertas personalizadas de exito, error y confirmacion con diseno profesional que reemplaza los dialogos nativos del navegador.
- [x] Chart.js: Grafico de barras interactivo que muestra la distribucion de visitantes por interes, actualizado automaticamente al agregar o eliminar registros.
- [x] jsPDF/html2canvas: Generacion del informe final en PDF capturando la seccion de resumen del DOM y exportandola como archivo descargable.

## 5. Instrucciones de instalacion

```bash
npm install
```

## 6. Instrucciones de ejecucion

```bash
npm run start
```

Abrir en el navegador: http://localhost:5173
Verificar la API en: http://localhost:3001/visitantes

## 7. Funcionalidades principales

1. Registro de visitantes con validacion completa (nombre, correo, telefono de 10 digitos, interes y comentario).
2. Tabla de visitantes con datos desde JSON Server y eliminacion con confirmacion explicita.
3. Dashboard con indicadores numericos y grafico de barras de intereses actualizado en tiempo real.
4. Modulo de entrega final: estado del proyecto, checklist interactivo guardado en db.json y decisiones tecnicas registradas.
5. Plan de mejora continua con titulo, problema, prioridad e implementacion de cada mejora.
6. Modo exposicion con guia de pasos y preguntas de defensa cargadas desde db.json.
7. Generacion de informe final en PDF con resumen del proyecto descargable.

## 8. Incremento aplicado

Se resolvieron los dos retos marcados con `TODO ESTUDIANTE` en el codigo:

**Reto 1 — Validacion de telefono**: Se mejoro la regla de validacion en `src/js/validaciones.js` para exigir exactamente 10 digitos usando la expresion regular `/^\d{10}$/`. Antes se aceptaban numeros de 7 o mas digitos, lo que permitia guardar telefonos invalidos. Ahora el mensaje de error incluye un ejemplo del formato correcto: "Escribe exactamente 10 digitos numericos. Ejemplo: 3001234567".

**Reto 2 — Confirmacion al eliminar**: Se mejoro el mensaje de confirmacion en `src/js/visitantes.js` para indicar explicitamente que la eliminacion es permanente e irreversible. Esto sigue buenas practicas de UX en operaciones destructivas y previene perdidas accidentales de datos.

## 9. Pruebas realizadas

| Prueba | Resultado esperado | Evidencia |
|---|---|---|
| Ejecutar npm run start | Vite inicia en :5173 y JSON Server en :3001 | evidencias/proyecto-funcionando/proyecto-ejecutando.png |
| Enviar formulario vacio | Errores visibles en todos los campos obligatorios | evidencias/pruebas/formulario-vacio.png |
| Ingresar telefono con menos de 10 digitos | Error: "Escribe exactamente 10 digitos numericos" | evidencias/pruebas/telefono-invalido.png |
| Guardar visitante con datos validos | Registro aparece en tabla y en db.json | evidencias/pruebas/registro-guardado.png |
| Eliminar visitante | Mensaje de confirmacion explicito antes de eliminar | evidencias/pruebas/confirmacion-eliminar.png |
| Abrir http://localhost:3001/visitantes | JSON con registros guardados | evidencias/json-server/json-server-activo.png |
| Revisar consola del navegador | Sin errores criticos en rojo | evidencias/consola/consola-sin-errores.png |
| Activar modo movil (375px) | Sitio adaptado responsive | evidencias/responsive/vista-movil.png |
| Generar informe PDF | Archivo informe-final-semana16.pdf descargado | evidencias/informe-final/informe-final-semana16.pdf |

## 10. Errores encontrados y correcciones

| Error | Archivo o modulo | Correccion aplicada | Evidencia |
|---|---|---|---|
| Validacion de telefono aceptaba 7 o mas digitos en lugar de exactamente 10 | src/js/validaciones.js | Se reemplazo `telefono.length < 7` por `!/^\d{10}$/.test(telefono)` y se actualizo el mensaje de error con un ejemplo | evidencias/pruebas/telefono-invalido.png |
| Mensaje de confirmacion al eliminar era generico y no comunicaba irreversibilidad | src/js/visitantes.js | Se reemplazo el mensaje por uno explicito que indica que la accion no se puede deshacer | evidencias/pruebas/confirmacion-eliminar.png |

## 11. Decisiones tecnicas importantes

| Decision | Justificacion | Beneficio |
|---|---|---|
| Separar JS en modulos independientes | Cada modulo tiene una responsabilidad unica, siguiendo el principio de responsabilidad unica (SRP) | Facilita localizar y corregir errores sin afectar otras funcionalidades del proyecto |
| Usar JSON Server como backend | Permite simular una API REST completa sin construir ni desplegar un servidor real | Posibilita practicar operaciones CRUD reales durante el aprendizaje sin infraestructura adicional |
| Usar SweetAlert2 para confirmaciones | Los dialogos nativos del navegador no son personalizables ni tienen diseno consistente | Mejora la experiencia del usuario, comunica claramente las acciones y permite personalizar el diseno segun el estilo del proyecto |

## 12. Mejora continua

| Mejora | Prioridad | Como se implementaria |
|---|---|---|
| Filtro de busqueda en la tabla de visitantes | Alta | Input de texto sobre la tabla que filtra filas en tiempo real con JavaScript usando filter() sobre el array de visitantes |
| Autenticacion basica de usuarios | Alta | Formulario de login con validacion contra credenciales en db.json o localStorage, bloqueando escrituras sin sesion activa |
| Exportacion de registros en CSV | Media | Funcion que convierte el array de visitantes a CSV y lo descarga con un Blob sin librerias adicionales |

## 13. Evidencias incluidas

- [x] Proyecto funcionando
- [x] Consola sin errores criticos
- [x] JSON Server activo
- [x] Formulario probado
- [x] Vista responsive
- [x] Incremento final
- [x] Informe final PDF
- [x] Exposicion preparada

## 14. Reflexion final

Esta entrega final me enseno que desarrollar software no se trata solo de escribir codigo que funcione: se trata de poder explicar por que funciona, demostrar que fue probado, argumentar cada decision tecnica y proponer como podria mejorar. La separacion del codigo en modulos me permitio corregir los bugs de validacion con precision. JSON Server me demostro que es posible construir aplicaciones con persistencia real sin necesidad de un backend complejo. Y el proceso de documentar decisiones tecnicas me hizo reflexionar sobre cada herramienta que use y el valor que aporto al proyecto.
