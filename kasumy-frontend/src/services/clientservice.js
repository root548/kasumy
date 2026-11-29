import { apiRequest } from "./apiclient";

export async function obtenerClientes() {
    const resultado = await apiRequest("/clientes");
    return resultado.data;
}

export async function crearCliente(data) {
    return await apiRequest("/clientes", {
        method: "POST",
        body: JSON.stringify(data),
    });
}

export async function actualizarCliente(id, data) {
    return await apiRequest(`/clientes/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
    });
}

export async function eliminarCliente(id) {
    return await apiRequest(`/clientes/${id}`, {
        method: "DELETE",
    });
}