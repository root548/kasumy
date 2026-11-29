import { apiRequest } from "./apiclient";

export async function obtenerEspecialistas() {
    const resultado = await apiRequest("/specialists");
    return resultado.data;
}

export async function obtenerCitasEspecialista(idEspecialista) {
    const resultado = await apiRequest(`/specialists/${idEspecialista}/appointments`);
    return resultado.data;
}

export async function completarCitaEspecialista(idCita) {
    return await apiRequest(`/specialists/appointments/${idCita}/complete`, {
        method: "PATCH",
    });
}