import { Link, useParams } from "react-router";
import ListadoNominas from "./ListadoNominas";

const FichaEmpleado = ({
  empleados = [],
  cargando,
  error,
  nominas = [],
  cargandoNominas,
  errorNominas,
}) => {
  const { dni } = useParams();
  const empleado = empleados.find((emp) => String(emp.dni) === String(dni));
  const nominasEmpleado = nominas.filter(
    (nomina) => String(nomina.dni) === String(dni)
  );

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

          <h4>Nóminas</h4>
          {cargandoNominas ? (
            <p>Cargando nóminas…</p>
          ) : errorNominas ? (
            <p>Error al consultar las nóminas: {errorNominas}</p>
          ) : nominasEmpleado.length === 0 ? (
            <p>Este empleado no tiene nóminas</p>
          ) : (
            <ListadoNominas nominas={nominasEmpleado} />
          )}
        </>
      )}

      {!cargando && <Link to="/empleados">Volver al listado</Link>}
    </>
  );
};

export default FichaEmpleado;