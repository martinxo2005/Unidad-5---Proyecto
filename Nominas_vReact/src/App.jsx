import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router";
import { Cabecera } from "./components/Cabecera";
import FichaEmpleado from "./components/FichaEmpleado";
import ListaEmpleados from "./components/ListaEmpleados";
import { listarEmpleados } from "./js/conexion";

const CLAVE_CATEGORIA = "nominas.categoriaEmpleados";
const NOMBRE_COOKIE_DNI = "nominas.mostrarDni";

const leerCookieMostrarDni = () => {
  const cookies = document.cookie.split("; ");
  const encontrada = cookies.find((c) => c.startsWith(`${NOMBRE_COOKIE_DNI}=`));
  if (!encontrada) {
    return true; // Si no existe la cookie, se muestra por defecto
  }
  return encontrada.split("=")[1] !== "false";
};

const App = () => {
  const [empleados, setEmpleados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [categoria, setCategoria] = useState(() => {
    return localStorage.getItem(CLAVE_CATEGORIA) || "Todas";
  });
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

  useEffect(() => {
    cargarDatos();
  }, []);

  useEffect(() => {
    localStorage.setItem(CLAVE_CATEGORIA, categoria);
  }, [categoria]);

  useEffect(() => {
    document.cookie = `${NOMBRE_COOKIE_DNI}=${mostrarDni}; path=/; max-age=31536000`;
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
            <ListaEmpleados
              empleados={empleadosVisibles}
              totalEmpleados={empleados.length}
              cargando={cargando}
              error={error}
              categoria={categoria}
              onCambiarCategoria={setCategoria}
              onRestablecerFiltro={restablecerFiltro}
              mostrarDni={mostrarDni}
              onCambiarMostrarDni={setMostrarDni}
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