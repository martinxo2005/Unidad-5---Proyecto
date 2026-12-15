import { Link, useParams } from "react-router";

const FichaEmpleado = ({ empleados = [], cargando, error }) => {
  const { dni } = useParams();

  if (cargando) {
    return <p>Cargando empleados…</p>;
  }

  if(error){
    return <p>Error de consulta: {error} </p>
  }

  const empleado = empleados.find((emp) => String(emp.dni) === dni);

  if (!empleado) {
    return (
      <>
        <h3>Ficha de Empleado</h3>
        <p>No se ha encontrado ningún empleado con DNI {dni}.</p>
        <Link to="/empleados">Volver al listado</Link>
      </>
    );
  }

  return (
    <>
      <h3>Ficha de Empleado</h3>
      <p>
        <b>DNI:</b> {empleado.dni}
      </p>
      <p>
        <b>Nombre:</b> {empleado.nombre}
      </p>
      <p>
        <b>Categoría:</b> {empleado.categoria}
      </p>

      <Link to="/empleados">Volver al listado</Link>
    </>
  );
};

export default FichaEmpleado;