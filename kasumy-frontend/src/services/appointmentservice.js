import { apiRequest } from "./apiclient";

export async function obtenerCitas() {
    const resultado = await apiRequest("/citas");
    return resultado.data;
}

export async function crearCita(data) {
    return await apiRequest("/citas", {
        method: "POST",
        body: JSON.stringify(data),
    });
}

export async function cancelarCita(id) {
    return await apiRequest(`/citas/${id}/cancelar`, {
        method: "PATCH",
    });
}

export async function completarCita(id) {
    return await apiRequest(`/specialists/appointments/${id}/complete`, {
        method: "PATCH",
    });
}