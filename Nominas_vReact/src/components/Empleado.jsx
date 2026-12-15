import { Link } from "react-router";

export const Empleado = ({ empleado, mostrarDni = true }) => {
  return (
    <li>
      {mostrarDni && <span>{empleado.dni} - </span>}
      <strong>{empleado.nombre}</strong> ({empleado.sexo}) · Categoría{" "}
      {empleado.categoria} · {empleado.anyos} años{" "}
      <Link to={`/empleados/${empleado.dni}`}>Ver ficha</Link>
    </li>
  );
};