# 03 - Plan de mejora continua

La mejora continua significa reconocer que un proyecto puede funcionar, pero aun puede crecer, optimizarse o adaptarse mejor a los usuarios.

## Mejoras propuestas

| Mejora propuesta | Problema que resuelve | Prioridad | Como se implementaria | Evidencia o justificacion |
|---|---|---|---|---|
| Filtro de busqueda en la tabla de visitantes | Cuando hay muchos registros, encontrar un visitante especifico requiere revisar toda la tabla visualmente | Alta | Agregar un input de texto sobre la tabla que filtre filas en tiempo real usando JavaScript con `filter()` sobre el array de visitantes y re-renderizando la tabla | La tabla actualmente muestra todos los registros sin opcion de busqueda |
| Autenticacion basica de usuarios | Cualquier persona con acceso a la URL puede agregar o eliminar visitantes sin control | Alta | Implementar un formulario de login con usuario y contrasena guardados en db.json o en localStorage, bloqueando las acciones de escritura si no hay sesion activa | La aplicacion no tiene ningun control de acceso actualmente |
| Exportacion de registros en CSV | Los organizadores necesitan los datos en un formato que puedan abrir en Excel para analisis | Media | Crear una funcion que convierta el array de visitantes a formato CSV y lo descargue usando un enlace `<a>` con `Blob`, sin librerias adicionales | Actualmente los datos solo se ven en la web o en el JSON crudo |
| Paginacion de la tabla de visitantes | Con muchos registros la tabla se vuelve muy larga y dificulta la navegacion | Media | Implementar paginacion de 10 registros por pagina con botones de siguiente y anterior, calculando el slice del array segun la pagina actual | Impacto directo en usabilidad cuando crezca la base de datos |
| Migracion a Firebase o Supabase | JSON Server es local y los datos se pierden si se cambia de computador o no se comparte el archivo | Baja | Reemplazar las llamadas a `fetch` en `api.js` apuntando a un endpoint de Firebase Realtime Database o Supabase, que ofrecen planes gratuitos para proyectos educativos | Necesario para llevar el proyecto a un entorno de produccion real |

## Mejora prioritaria

La mejora prioritaria es el **filtro de busqueda en la tabla de visitantes**. Es la mejora con mejor relacion entre impacto en el usuario y esfuerzo de implementacion. No requiere librerias adicionales, se puede hacer con JavaScript puro en menos de 15 lineas de codigo, y resuelve un problema real de usabilidad que aparece en cuanto la feria registra mas de 20 visitantes. Ademas, es una mejora que el usuario final notaria inmediatamente, lo que la hace ideal para demostrar valor en una siguiente entrega incremental.

## Mejora avanzada

La mejora avanzada mas significativa seria la **migracion del backend a Supabase**. Supabase ofrece una base de datos PostgreSQL real con API REST automatica, autenticacion integrada, politicas de acceso por fila y un plan gratuito generoso. La migracion implicaria: crear las tablas `visitantes`, `mejoras`, `decisiones` y `checklist` en Supabase, reemplazar la URL base en `config.js` por el endpoint de Supabase, agregar el header de autorizacion con la API key en `api.js`, y opcionalmente activar la autenticacion para proteger las escrituras. Esta mejora transformaria el proyecto de un prototipo educativo a una aplicacion desplegable en produccion sin costo adicional.
