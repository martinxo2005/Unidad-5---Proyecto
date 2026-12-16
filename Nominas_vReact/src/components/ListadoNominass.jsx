const ListadoNominas = ({ nominas = [] }) => {
  return (
    <ul>
      {nominas.map((nomina) => (
        <li key={nomina.id}>
          {nomina.periodo !== null && (
            <span>
              <b>Periodo:</b> {nomina.periodo}
            </span>
          )}
          {nomina.periodo !== null && nomina.importe !== null && " | "}
          {nomina.importe !== null && (
            <span>
              <b>Importe:</b> {nomina.importe} €
            </span>
          )}
        </li>
      ))}
    </ul>
  );
};

export default ListadoNominas;