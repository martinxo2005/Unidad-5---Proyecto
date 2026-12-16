const CLAVE_CATEGORIA = "nominas.categoriaEmpleados";

export const leerCategoriaGuardada = () => {
  return localStorage.getItem(CLAVE_CATEGORIA) || "Todas";
};

export const guardarCategoria = (categoria) => {
  localStorage.setItem(CLAVE_CATEGORIA, categoria);
};