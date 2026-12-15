# Seguimiento del proyecto


  El otro día el 3 no vine a clase asi que hoy en clase estuve haciendo lo que debería haber hecho el otro dia en casa me pondré al día con lo que tend´ria que haber hechio
  hoy en clase
## 9 de diciembre · Trabajo en clase

* **Qué funciona:** Se mantiene la consulta asíncrona `GET /empleados` desde `src/js/conexion.js` conectada al estado de `App.jsx` y la renderización de la lista de empleados con sus datos (DNI, nombre, sexo, categoría y antigüedad), además del control de estados de carga y error.
* **Cómo se ha comprobado:** Arrancando JSON Server en el puerto 3000 y React con Vite en terminales separadas, verificando tanto la respuesta correcta con empleados como el aviso de error al detener JSON Server.
* **Qué queda pendiente:** Automatizar la carga inicial con `useEffect` eliminando el botón manual, añadir el selector de filtro por categoría (`Todas` y `1`–`10`), distinguir el mensaje cuando una categoría no tiene empleados y añadir el botón «Restablecer filtro».

## 9 de diciembre · Trabajo en casa

* **Qué se ha completado:**
  * Se ha configurado `useEffect` en `src/App.jsx` para cargar automáticamente la plantilla al abrir la aplicación y se ha retirado el botón de carga manual.
  * Se han actualizado los mensajes de estado para mostrar «Cargando empleados…» durante la espera, el aviso de error si falla la conexión, «No hay empleados registrados» si la plantilla está vacía y «No hay empleados en esta categoría» cuando el filtro no devuelve coincidencias.
  * Se ha implementado el selector de categoría (`Todas` y categorías del `1` al `10`) filtrando en memoria sobre el estado `empleados` sin repetir peticiones al servidor.
  * Se ha añadido el botón «Restablecer filtro» que devuelve el selector a `Todas` y restaura el listado completo.
* **Cómo se ha comprobado:**
  * **Carga automática y estados:** Al recargar la aplicación con JSON Server activo (y simulando retardo en `conexion.js`), se observa «Cargando empleados…» y después la plantilla completa. Con JSON Server detenido, se muestra el mensaje de error.
  * **Filtro y red:** Con las herramientas de desarrollador abiertas en la pestaña **Red (Network)**, se verifica que solo se realiza un `GET /empleados` al cargar la página y que al cambiar entre categorías o pulsar «Restablecer filtro» las filas se actualizan al instante sin generar nuevas peticiones HTTP.


  ## 10 de diciembre · Trabajo en clase

* **Qué se ha hecho funcionar:**
  * Se ha instalado `react-router@7` y envuelto la aplicación con `BrowserRouter` en `src/main.jsx`.
  * Se han definido las rutas `/empleados` (listado con filtro por categoría) y `/empleados/:dni` (ficha individual) en `src/App.jsx`, manteniendo en `App` la colección completa y el estado del filtro para conservarlos durante la navegación.
  * Se ha añadido el enlace «Ver ficha» en cada fila (`Empleado.jsx`) apuntando a `/empleados/${empleado.dni}`.
  * Se ha creado el componente `FichaEmpleado.jsx`, que obtiene el `dni` mediante `useParams()`, localiza al empleado con `find()`, muestra su DNI, nombre y categoría e incluye el enlace «Volver al listado».
* **Cómo se ha comprobado:**
  * Abriendo `/empleados`, seleccionando una categoría en el desplegable y accediendo a «Ver ficha» de un empleado filtrado. Se verificó que la URL contiene su DNI, que los datos mostrados coinciden y que al pulsar «Volver al listado» se regresa a `/empleados` manteniendo el filtro seleccionado sin repetir peticiones `GET` al servidor. Se repitió la prueba con un segundo empleado.
* **Qué queda pendiente:**
  * Nada pendiente de los requisitos de la sesión de hoy.