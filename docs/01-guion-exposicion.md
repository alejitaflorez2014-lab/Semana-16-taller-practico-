# 01 - Guion de exposicion final

## 1. Saludo e introduccion

Buenos dias / tardes. Mi nombre es [estudiante] y voy a presentar el proyecto final de la Semana 16: Feria Rural Digital Pro. Este proyecto representa la entrega incremental final, donde aplique mejoras funcionales, realice pruebas, documente decisiones tecnicas y prepare evidencias para demostrar que el sistema funciona correctamente.

## 2. Nombre del proyecto

Feria Rural Digital Pro — Sistema web de registro de visitantes con dashboard, modulo de entrega final y generacion de informe PDF.

## 3. Problema o necesidad que resuelve

Las ferias rurales no cuentan con herramientas digitales para registrar visitantes, conocer sus intereses ni gestionar la informacion de forma organizada. Este proyecto permite registrar visitantes, consultar estadisticas en tiempo real y exportar un informe final, todo sin necesidad de un servidor en la nube.

## 4. Publico objetivo

Organizadores de ferias rurales, emprendedores comunitarios, instituciones educativas rurales y estudiantes que aprenden desarrollo web. El sistema es sencillo, visual y no requiere conocimientos tecnicos avanzados para usarse.

## 5. Tecnologias utilizadas

| Tecnologia | Uso en el proyecto |
|---|---|
| HTML | Estructura de todas las secciones: formulario, tabla, dashboard, checklist, decisiones, mejoras y exposicion |
| CSS | Estilos personalizados con variables de color verde, tarjetas con degradado y animaciones suaves en el checklist |
| JavaScript | Logica de la aplicacion: validaciones, eventos, llamadas a la API, renderizado dinamico del DOM |
| Vite | Servidor de desarrollo moderno que permite importar modulos ES y recarga automatica sin configuracion compleja |
| JSON Server | Base de datos local simulada que expone una API REST completa con los datos en db.json |
| Bootstrap | Sistema de grilla responsive, componentes de formulario, badges, tablas y navegacion sin CSS adicional |
| SweetAlert2 | Alertas de confirmacion, exito y error con diseno profesional que reemplaza los alert nativos del navegador |
| Chart.js | Grafico de barras interactivo para visualizar visitantes agrupados por interes en el dashboard |
| jsPDF/html2canvas | Generacion del informe final en PDF capturando la seccion de resumen directamente desde el DOM |

## 6. Demostracion funcional

- [x] Inicio del sitio
- [x] Formulario con validaciones activas
- [x] Tabla de registros con eliminacion y confirmacion
- [x] JSON Server mostrando datos en http://localhost:3001/visitantes
- [x] Dashboard con indicadores y grafico de intereses
- [x] Checklist interactivo guardado en db.json
- [x] Decisiones tecnicas registradas
- [x] Mejora continua con tres propuestas
- [x] Informe final PDF generado

## 7. Pruebas realizadas

1. Ejecucion del proyecto con `npm run start` — Vite y JSON Server inician correctamente.
2. Formulario con datos vacios — muestra errores en cada campo invalido.
3. Formulario con telefono de menos de 10 digitos — muestra error especifico de exactamente 10 digitos.
4. Guardar visitante valido — aparece en la tabla y en db.json.
5. Eliminar visitante — aparece confirmacion detallada antes de eliminar.
6. Dashboard — muestra contadores actualizados y grafico despues de cada cambio.
7. Consola del navegador — sin errores criticos.
8. Vista responsive en 375px — sitio adaptado correctamente.
9. Generacion de PDF — archivo descargado con resumen del proyecto.

## 8. Errores o retos corregidos

- **Validacion de telefono**: El codigo original aceptaba telefonos con 7 o mas digitos. Se corrigio para exigir exactamente 10 digitos usando `/^\d{10}$/`, que es el formato colombiano estandar. Esto evita guardar numeros invalidos en la base de datos.
- **Mensaje de confirmacion al eliminar**: El mensaje original era generico. Se reemplazo por un mensaje explicito que indica que la accion es permanente e irreversible, evitando eliminaciones accidentales.

## 9. Decisiones tecnicas que vas a defender

1. **Usar JSON Server**: permite simular una API REST completa sin construir un backend real, ideal para practicar operaciones CRUD en un entorno educativo.
2. **Separar el JavaScript en modulos**: cada archivo tiene una responsabilidad unica (api.js, validaciones.js, visitantes.js), lo que facilita mantener y corregir el codigo sin afectar otras partes.
3. **Usar SweetAlert2 en confirmaciones**: reemplazar los `confirm()` nativos del navegador por alertas personalizadas mejora la experiencia del usuario y reduce errores accidentales al eliminar registros.

## 10. Plan de mejora continua

En una siguiente version se implementaria: autenticacion de usuarios para controlar quien puede registrar o eliminar datos, exportacion de registros en formato CSV, filtro de busqueda en la tabla de visitantes y migracion de JSON Server a una base de datos real como Firebase o Supabase para uso en produccion.

## 11. Cierre

Este proyecto me permitio integrar multiples herramientas del desarrollo web moderno en un flujo completo: formularios con validacion, persistencia de datos, visualizacion y generacion de documentos. La entrega incremental me enseno a argumentar cada decision tecnica y a pensar en mejoras reales, no solo en hacer que el codigo funcione.
