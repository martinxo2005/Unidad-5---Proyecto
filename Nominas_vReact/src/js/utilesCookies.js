const NOMBRE_COOKIE_DNI = "nominas.mostrarDni";

export const leerCookieMostrarDni = () => {
  const cookies = document.cookie.split("; ");
  const encontrada = cookies.find((c) => c.startsWith(`${NOMBRE_COOKIE_DNI}=`));
  if (!encontrada) {
    return true; // Si no existe la cookie, se muestra por defecto
  }
  return encontrada.split("=")[1] !== "false";
};

export const guardarCookieMostrarDni = (mostrarDni) => {
  document.cookie = `${NOMBRE_COOKIE_DNI}=${mostrarDni}; path=/; max-age=31536000`;
};