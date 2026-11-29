import { apiRequest } from "./apiclient";

export async function obtenerServicios() {
    const resultado = await apiRequest("/services");
    return resultado.data;
}

export async function crearServicio(data) {
    return await apiRequest("/services", {
        method: "POST",
        body: JSON.stringify(data),
    });
}

export async function actualizarServicio(id, data) {
    return await apiRequest(`/services/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
    });
}

export async function eliminarServicio(id) {
    return await apiRequest(`/services/${id}`, {
        method: "DELETE",
    });
}