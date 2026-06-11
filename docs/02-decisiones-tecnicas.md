# 02 - Decisiones tecnicas

Argumentar una decision tecnica significa explicar por que elegiste una herramienta, estructura o solucion y que beneficio aporto al proyecto.

## Tabla de decisiones

| Decision tecnica | Por que la tome | Beneficio para el proyecto | Evidencia |
|---|---|---|---|
| Usar Vite | Necesitaba un entorno de desarrollo moderno para trabajar con modulos ES, recarga rapida y una configuracion simple. | Agilizo la prueba de cambios, simplifico la estructura del proyecto y permitio trabajar con imports sin configuracion manual compleja. | El proyecto inicia correctamente con `npm run start` y recarga los cambios al guardar. |
| Usar Bootstrap | Necesitaba un sistema de diseno responsive sin construir CSS desde cero. Bootstrap incluye grilla, formularios, botones y componentes listos para usar. | Redujo el tiempo de maquetacion, garantizo una interfaz consistente en todos los dispositivos y permitio concentrarme en la logica del proyecto. | Vista responsive en movil funcionando correctamente. |
| Usar JSON Server | Necesitaba persistir datos reales durante el desarrollo sin construir ni desplegar un backend completo. | Permitio practicar operaciones GET, POST, PATCH y DELETE contra una API REST real, con datos guardados en db.json sin configuracion adicional. | http://localhost:3001/visitantes muestra datos JSON actualizados. |
| Mantener CSS personalizado para la identidad visual | Bootstrap resuelve la estructura, pero el proyecto necesitaba una apariencia propia con colores, espaciados y detalles visuales del contexto de feria rural. | Permitio adaptar el estilo a la identidad del proyecto sin perder la base responsive de Bootstrap. | Se observa una interfaz coherente en hero, secciones, tarjetas y fondo visual del sitio. |
| Separar archivos JS por modulos | Poner todo el JavaScript en un solo archivo hace el codigo dificil de leer, mantener y corregir. | Cada modulo tiene una responsabilidad clara: api.js gestiona las peticiones, validaciones.js verifica los datos, visitantes.js controla el formulario y la tabla. Los cambios en un modulo no afectan los demas. | Estructura de /src/js con 9 archivos especializados. |
| Crear validaciones antes de guardar datos | Sin validaciones, los usuarios pueden guardar registros incompletos o con formatos incorrectos que corrompen la base de datos. | Se valida nombre, correo, telefono (exactamente 10 digitos), interes y comentario antes de enviar la peticion al servidor. Esto protege la integridad de los datos. | Formulario mostrando errores en campos vacios o con formato incorrecto. |
| Usar SweetAlert2 | Los `alert()` y `confirm()` nativos del navegador son visualmente rudimentarios y no tienen opciones de personalizacion. | Las alertas de exito, error y confirmacion tienen diseno profesional, son accesibles y permiten personalizar colores, textos e iconos. La confirmacion antes de eliminar evita perdida accidental de datos. | Alerta de confirmacion al eliminar visitante con mensaje detallado. |
| Usar Chart.js | Mostrar numeros en una tabla no comunica tendencias de forma visual. | El grafico de barras permite ver de un vistazo cuales intereses predominan entre los visitantes, util para la toma de decisiones en la feria. | Grafico de intereses actualizado en el dashboard. |
| Generar informe PDF | El proyecto necesita un entregable descargable que consolide el resumen final sin depender de capturas manuales. | Con jsPDF y html2canvas se genera un PDF automaticamente desde la seccion de resumen, incluyendo version, estado, responsable y estadisticas del proyecto. | Archivo informe-final-semana16.pdf generado correctamente. |
| Documentar con README | Sin documentacion, otro desarrollador no puede instalar, ejecutar ni entender el proyecto. | El README explica todas las tecnologias, comandos de instalacion, ejecucion, pruebas y criterios de evaluacion. Convierte el proyecto en una entrega profesional. | README.md y README_ENTREGA.md completos en la raiz del proyecto. |

## Decision mas importante

La decision tecnica mas importante fue **separar el JavaScript en modulos independientes**. Aunque parece una decision de organizacion, tiene un impacto directo en la calidad del proyecto: cuando encontre el bug de validacion de telefono, pude ir directamente a `validaciones.js` y corregirlo sin tocar ningun otro archivo. Si todo el codigo estuviera en un solo archivo de 500 lineas, localizar y corregir ese error habria tomado mucho mas tiempo y habria generado riesgo de romper otras funcionalidades.

## Decision que cambiarias

Si volviera a desarrollar el proyecto, utilizaria **variables de entorno** para configurar la URL de la API (`http://localhost:3001`) en lugar de tenerla hardcodeada en `config.js`. En desarrollo local funciona, pero si el proyecto se desplegara en un servidor real, habria que cambiar esa URL manualmente en el codigo. Con un archivo `.env` y `import.meta.env` de Vite, la URL se cambia en un solo lugar sin modificar el codigo fuente.
