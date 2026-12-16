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


## 15 de diciembre · Trabajo en clase

* **Qué se ha hecho funcionar:**
  * Se ha implementado la persistencia del filtro de categoría en `src/App.jsx` utilizando `localStorage` bajo la clave `nominas.categoriaEmpleados`.
  * Se ha configurado la inicialización del estado `categoria` mediante una función en `useState` para recuperar la preferencia guardada al abrir la aplicación (asignando `Todas` si no existe valor previo) y sincronizando cada cambio mediante `useEffect` tanto al usar el selector como al pulsar «Restablecer filtro».
  * Se ha revisado y corregido la estructura del punto de entrada (`index.html` en la raíz de `Nominas_vReact`) y la ejecución de los servidores de desarrollo (Vite y JSON Server).
* **Cómo se ha comprobado:**
  * Abriendo `/empleados`, seleccionando una categoría concreta y recargando la página (`F5`), verificando en las herramientas de desarrollador (`Application -> Local Storage`) que se guarda la clave `nominas.categoriaEmpleados` y que el listado aplica automáticamente el filtro al recibir los datos de JSON Server.
  * Cambiando a una segunda categoría y recargando para comprobar que se actualiza la preferencia, y seleccionando finalmente `Todas` (y probando «Restablecer filtro») para confirmar que tras recargar vuelve a mostrarse la plantilla completa.
* **Qué queda pendiente:**
  * Nada pendiente de los requisitos de la sesión de hoy.



## 15 de diciembre · Trabajo en casa

*(Nota: Se me olvidó subir el seguimiento correspondiente a la sesión de clase de hoy, por lo que dejo aquí recogido tanto lo realizado en clase como lo completado en casa).*

* **Qué se ha completado:**
  * **Persistencia del filtro en `localStorage` (clase):** Se ha configurado en `src/App.jsx` el guardado y recuperación automática de la categoría seleccionada bajo la clave `nominas.categoriaEmpleados` mediante `useState` (con inicialización perezosa) y `useEffect`, devolviendo `Todas` cuando no existe preferencia previa. También se corrigió el punto de entrada `index.html` en la raíz de `Nominas_vReact`.
  * **Preferencia de visualización del DNI mediante cookie (casa):** Se ha añadido el estado `mostrarDni` en `src/App.jsx` sincronizado con la cookie `nominas.mostrarDni` (`document.cookie`), mostrando el DNI por defecto cuando la cookie no existe.
  * **Casilla «Mostrar el DNI» y enlace a ficha:** Se ha incorporado el `<input type="checkbox">` en `src/components/ListaEmpleados.jsx` y condicionado en `src/components/Empleado.jsx` el renderizado del campo `empleado.dni`, manteniendo siempre operativo el enlace `<Link to="/empleados/${empleado.dni}">Ver ficha</Link>` tanto si el DNI está visible como si está oculto.
* **Cómo se ha comprobado:**
  * **Navegación y persistencia de filtro:** Seleccionando una categoría concreta, entrando en «Ver ficha» de un empleado y pulsando «Volver al listado» se verificó que se conserva la selección, manteniéndose también tras recargar con `F5`. Al borrar la clave `nominas.categoriaEmpleados` desde `Application -> Local Storage` y recargar, el selector vuelve a `Todas`.
  * **Comportamiento de la cookie:** Desmarcando «Mostrar el DNI» se comprobó en `Application -> Cookies` la creación de `nominas.mostrarDni=false`, la ocultación del DNI en el listado, el funcionamiento correcto de «Ver ficha» y la persistencia tras recargar. Al eliminar la cookie y recargar, el DNI vuelve a mostrarse por defecto.
* **Qué queda pendiente:**
  * Nada pendiente de los requisitos de la sesión de hoy.
  
<!-- 
  Tras hablar hpoy en clase con el profesor Bruno he tenido que cambiar 3 errores visibles que 
  no estaban correctos : 

    He tenido cambiar en App jsx la función que no está dentro de app al principio del ocmponente debajo de los import: 

  < const leerCookieMostrarDni = () => { 
  const cookies = document.cookie.split("; ");
  const encontrada = cookies.find((c) => c.startsWith(`${NOMBRE_COOKIE_DNI}=`));
  if (!encontrada) {
    return true; // Si no existe la cookie, se muestra por defecto
  }
  return encontrada.split("=")[1] !== "false";
  }

    Me ha pedido que lo cambie a un componente en la carpeta js ya que ese codigo es solo javascript 
    con un nombre como utiles cookies 



    Luego me ha pedido que  cambie en ListaEmpleado.jsx que cambie esta función a un nuevo componente
    que cree yo llamado filtroEmpleado.jsx o algo así pq teiene que ser un componente independiente.




    Y por último me ha pedido que cambiara en FichaEmpleado.jsx los return y que meta la estructura de control del primer return y que lo junte con el segundo return solo formando un return que lleve todo. -->

## 16 de diciembre · Trabajo en clase (Correcciones)

* **Cambios realizados tras la revisión con el profesor:**
  * **Extracción de utilidades de cookies (`src/js/utilesCookies.js`):** Se ha movido la constante `NOMBRE_COOKIE_DNI` y la lógica JavaScript de lectura y escritura de la cookie `nominas.mostrarDni` fuera de `src/App.jsx` a un módulo independiente dentro de `src/js/`.
  * **Extracción de utilidades de `localStorage` (`src/js/utilesLocalStorage.js`):** Se ha movido también la constante `CLAVE_CATEGORIA` (`nominas.categoriaEmpleados`) y las funciones de lectura y guardado en `localStorage` fuera de `src/App.jsx` a un módulo propio en `src/js/`, dejando el componente `App` libre de declaraciones externas.
  * **Componente independiente de filtrado (`src/components/FiltroEmpleado.jsx`):** Se ha separado el selector de categoría, el botón «Restablecer filtro» y la casilla «Mostrar el DNI» de `ListaEmpleados.jsx` a su propio componente reutilizable.
  * **Unificación de retorno en `src/components/FichaEmpleado.jsx`:** Se han agrupado las comprobaciones de estado (`cargando`, `error`, `!empleado` y ficha válida) dentro de un único bloque `return` mediante renderizado condicional.
* **Cómo se ha comprobado:**
  * Verificando en el navegador y en las DevTools (`Application -> Local Storage` y `Cookies`) que el filtrado por categoría, el restablecimiento, la persistencia de preferencias y la navegación entre `/empleados` y `/empleados/:dni` (incluyendo DNI inexistente y servidor detenido) siguen funcionando exactamente igual tras la refactorización.



  ## 16 de diciembre · Trabajo en clase

* **Qué funciona:**
  * **Refactorización previa tras revisión en clase:** Se han extraído las utilidades de cookies (`src/js/utilesCookies.js`) y de `localStorage` (`src/js/utilesLocalStorage.js`) fuera de `App.jsx`, se ha creado el componente independiente `FiltroEmpleado.jsx` y se ha unificado el retorno de `FichaEmpleado.jsx` en un único `return`.
  * **Consulta de nóminas (`src/js/conexion.js` y `src/App.jsx`):** Se ha implementado `listarNominas()` apuntando a `http://localhost:3000/nominas`, normalizando el campo `dni` que relaciona la nómina con el empleado, su identificador (`id`) y los campos `periodo` e `importe`, gestionando los estados independientes de carga (`cargandoNominas`) y error (`errorNominas`).
  * **Apartado «Nóminas» en la ficha (`src/components/FichaEmpleado.jsx` y `src/components/ListadoNominas.jsx`):** Debajo de los datos del empleado se filtran sus registros por `dni` mediante `filter()`. Si tiene nóminas se muestran a través de `ListadoNominas.jsx`, y si la carga finaliza sin errores pero no tiene registros se muestra «Este empleado no tiene nóminas».
* **Cómo se ha probado:**
  * Comprobando el recurso `/nominas` en JSON Server (`http://localhost:3000/nominas`) para verificar la estructura de campos.
  * Navegando desde `/empleados` a la ficha de un empleado con nóminas, volviendo al listado y abriendo la ficha de otro empleado distinto (con y sin nóminas) para verificar que cada ficha muestra únicamente sus registros.
  * Abriendo directamente la URL `/empleados/<dni>` en una pestaña nueva (simulando retardo en `conexion.js`) para confirmar que durante la espera aparece el estado de carga y que el mensaje «Este empleado no tiene nóminas» solo se muestra una vez finalizada la consulta correctamente.
* **Qué queda pendiente:**
  * Nada pendiente de los requisitos de la sesión de hoy.