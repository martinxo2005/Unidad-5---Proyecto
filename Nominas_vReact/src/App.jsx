import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router";
import { Cabecera } from "./components/Cabecera";
import FichaEmpleado from "./components/FichaEmpleado";
import FiltroEmpleado from "./components/FiltroEmpleado";
import ListaEmpleados from "./components/ListaEmpleados";
import { listarEmpleados, listarNominas } from "./js/conexion";
import {
  guardarCookieMostrarDni,
  leerCookieMostrarDni,
} from "./js/utilesCookies";
import {
  guardarCategoria,
  leerCategoriaGuardada,
} from "./js/utilesLocalStorage";

const App = () => {
  const [empleados, setEmpleados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [nominas, setNominas] = useState([]);
  const [cargandoNominas, setCargandoNominas] = useState(true);
  const [errorNominas, setErrorNominas] = useState("");

  const [categoria, setCategoria] = useState(() => leerCategoriaGuardada());
  const [mostrarDni, setMostrarDni] = useState(() => leerCookieMostrarDni());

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

  const cargarNominas = async () => {
    setCargandoNominas(true);
    setErrorNominas("");
    try {
      const datos = await listarNominas();
      setNominas(datos);
    } catch (err) {
      setErrorNominas(err.message);
      setNominas([]);
    } finally {
      setCargandoNominas(false);
    }
  };

  useEffect(() => {
    cargarDatos();
    cargarNominas();
  }, []);

  useEffect(() => {
    guardarCategoria(categoria);
  }, [categoria]);

  useEffect(() => {
    guardarCookieMostrarDni(mostrarDni);
  }, [mostrarDni]);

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
            <>
              <FiltroEmpleado
                categoria={categoria}
                onCambiarCategoria={setCategoria}
                onRestablecerFiltro={restablecerFiltro}
                mostrarDni={mostrarDni}
                onCambiarMostrarDni={setMostrarDni}
              />
              <ListaEmpleados
                empleados={empleadosVisibles}
                totalEmpleados={empleados.length}
                cargando={cargando}
                error={error}
                mostrarDni={mostrarDni}
              />
            </>
          }
        />
        <Route
          path="/empleados/:dni"
          element={
            <FichaEmpleado
              empleados={empleados}
              cargando={cargando}
              error={error}
              nominas={nominas}
              cargandoNominas={cargandoNominas}
              errorNominas={errorNominas}
            />
          }
        />
      </Routes>
    </>
  );
};

export default App;