export const listarEmpleados = async () => {
    try {
        // await new Promise(resolve => setTimeout(resolve, 1500));
        const respuesta = await fetch("http://localhost:3000/empleados");
        if (!respuesta.ok) throw (new Error("Error http: " + respuesta.status));
        const empleados = await respuesta.json();
        console.log(empleados);
        return empleados;

    } catch (error) {
        console.error(error.message);
        throw error;
    }
}