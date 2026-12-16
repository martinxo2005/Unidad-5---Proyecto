const adaptarEmpleado = (empleado) => ({
  dni: String(empleado.dni ?? "").trim(),
  nombre: String(empleado.nombre ?? "").trim(),
  sexo: empleado.sexo ?? "No especificado",
  categoria: Number(empleado.categoria),
  anyos: Number(empleado.anyos ?? 0),
});

const adaptarNomina = (nomina, indice) => ({
  id: nomina.id ?? `${nomina.dni}-${nomina.periodo ?? nomina.mes ?? indice}`,
  dni: String(nomina.dni ?? nomina.dniEmpleado ?? "").trim(),
  periodo: nomina.periodo ?? nomina.mes ?? nomina.fecha ?? null,
  importe: nomina.importe ?? nomina.sueldo ?? nomina.salario ?? null,
});

export const listarEmpleados = async () => {
  try {
    const respuesta = await fetch("http://localhost:3000/empleados");
    if (!respuesta.ok) throw new Error("Error http: " + respuesta.status);
    const datos = await respuesta.json();
    return datos.map(adaptarEmpleado);
  } catch (error) {
    console.error(error.message);
    throw error;
  }
};

export const listarNominas = async () => {
  try {
    const respuesta = await fetch("http://localhost:3000/nominas");
    if (!respuesta.ok) throw new Error("Error http: " + respuesta.status);
    const datos = await respuesta.json();
    return datos.map(adaptarNomina);
  } catch (error) {
    console.error(error.message);
    throw error;
  }
};