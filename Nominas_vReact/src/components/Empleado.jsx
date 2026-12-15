import { Link } from "react-router";

export const Empleado = ({ empleado }) => {
  return (
    <li>
      <b>{empleado.dni}</b> --- {empleado.nombre} | Sexo: {empleado.sexo} |
      Categoría: {empleado.categoria} | Antigüedad: {empleado.anyos} años{" "}
      <Link to={`/empleados/${empleado.dni}`}>Ver ficha</Link>
    </li>
  );
};