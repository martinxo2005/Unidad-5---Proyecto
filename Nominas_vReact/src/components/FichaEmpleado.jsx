import { Link, useParams } from "react-router";

const FichaEmpleado = ({ empleados = [], cargando, error }) => {
  const { dni } = useParams();
  const empleado = empleados.find((emp) => String(emp.dni) === dni);

  return (
    <>
      <h3>Ficha de Empleado</h3>
      {cargando ? (
        <p>Cargando empleados…</p>
      ) : error ? (
        <p>Error de consulta: {error}</p>
      ) : !empleado ? (
        <p>No se ha encontrado ningún empleado con DNI {dni}.</p>
      ) : (
        <>
          <p>
            <b>DNI:</b> {empleado.dni}
          </p>
          <p>
            <b>Nombre:</b> {empleado.nombre}
          </p>
          <p>
            <b>Categoría:</b> {empleado.categoria}
          </p>
        </>
      )}

      {!cargando && <Link to="/empleados">Volver al listado</Link>}
    </>
  );
};

export default FichaEmpleado;