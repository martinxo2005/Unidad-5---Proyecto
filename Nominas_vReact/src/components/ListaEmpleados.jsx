import { Empleado } from "./Empleado";

const ListaEmpleados = ({
  empleados = [],
  totalEmpleados = 0,
  cargando,
  error,
  categoria,
  onCambiarCategoria,
  onRestablecerFiltro,
  mostrarDni = true,
  onCambiarMostrarDni,
}) => {
  const categorias = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <>
      <div>
        <label htmlFor="filtro-categoria">Categoría: </label>
        <select
          id="filtro-categoria"
          value={categoria}
          onChange={(e) => onCambiarCategoria(e.target.value)}
        >
          <option value="Todas">Todas</option>
          {categorias.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <button type="button" onClick={onRestablecerFiltro}>
          Restablecer filtro
        </button>

        <label style={{ marginLeft: "1rem" }}>
          <input
            type="checkbox"
            checked={mostrarDni}
            onChange={(e) => onCambiarMostrarDni(e.target.checked)}
          />{" "}
          Mostrar el DNI
        </label>
      </div>

      <h3>Listado de Empleados</h3>
      {cargando ? (
        <p>Cargando empleados…</p>
      ) : error ? (
        <p>Error de consulta: {error}</p>
      ) : totalEmpleados === 0 ? (
        <p>No hay empleados registrados</p>
      ) : empleados.length === 0 ? (
        <p>No hay empleados en esta categoría</p>
      ) : (
        <ul>
          {empleados.map((empleado) => (
            <Empleado
              key={empleado.dni}
              empleado={empleado}
              mostrarDni={mostrarDni}
            />
          ))}
        </ul>
      )}
    </>
  );
};

export default ListaEmpleados;