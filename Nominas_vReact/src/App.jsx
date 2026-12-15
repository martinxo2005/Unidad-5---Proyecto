import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router";
import { Cabecera } from "./components/Cabecera";
import FichaEmpleado from "./components/FichaEmpleado";
import ListaEmpleados from "./components/ListaEmpleados";
import { listarEmpleados } from "./js/conexion";

const CLAVE_CATEGORIA = "nominas.categoriaEmpleados";

const App = () => {
  const [empleados, setEmpleados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [categoria, setCategoria] = useState(() => {
    return localStorage.getItem(CLAVE_CATEGORIA) || "Todas";
  });

  const cargarDatos = async () => {
    setCargando(true);
    setError("");
    try {
      const datos = await listarEmpleados();
      setEmpleados(datos);
    } catch (err) {
      setError(err.message);
      setEmpleados([]);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  useEffect(() => {
    localStorage.setItem(CLAVE_CATEGORIA, categoria);
  }, [categoria]);

  const restablecerFiltro = () => {
    setCategoria("Todas");
  };

  const empleadosVisibles =
    categoria === "Todas"
      ? empleados
      : empleados.filter((emp) => Number(emp.categoria) === Number(categoria));

  return (
    <>
      <Cabecera />

      <Routes>
        <Route path="/" element={<Navigate to="/empleados" replace />} />
        <Route
          path="/empleados"
          element={
            <ListaEmpleados
              empleados={empleadosVisibles}
              totalEmpleados={empleados.length}
              cargando={cargando}
              error={error}
              categoria={categoria}
              onCambiarCategoria={setCategoria}
              onRestablecerFiltro={restablecerFiltro}
            />
          }
        />
        <Route
          path="/empleados/:dni"
          element={
            <FichaEmpleado
              empleados={empleados}
              cargando={cargando}
              error={error}
            />
          }
        />
      </Routes>
    </>
  );
};

export default App;

//npx json-server@0.17.4 --watch db.json --port 3000 --id dni