const FiltroEmpleado = ({
  categoria,
  onCambiarCategoria,
  onRestablecerFiltro,
  mostrarDni,
  onCambiarMostrarDni,
}) => {
  const categorias = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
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
  );
};

export default FiltroEmpleado;