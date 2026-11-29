import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
    obtenerEspecialistas,
    obtenerCitasEspecialista,
    completarCitaEspecialista
} from "../../services/specialistservice";

export default function EspecialistasPage() {
    const [especialistas, setEspecialistas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    const [seleccionado, setSeleccionado] = useState(null);
    const [agenda, setAgenda] = useState([]);
    const [cargandoAgenda, setCargandoAgenda] = useState(false);

    const outletContext = useOutletContext();
    const busqueda = outletContext?.busqueda || "";

    const especialistasFiltrados = especialistas.filter((esp) =>
        (esp.nombre || "").toLowerCase().includes(busqueda.toLowerCase()) ||
        (esp.especialidad || "").toLowerCase().includes(busqueda.toLowerCase())
    );

    useEffect(() => {
        async function cargar() {
            try {
                const datos = await obtenerEspecialistas();
                setEspecialistas(datos || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setCargando(false);
            }
        }
        cargar();
    }, []);

    async function verAgenda(esp) {
        setSeleccionado(esp);
        setCargandoAgenda(true);
        setError("");
        setMensaje("");
        try {
            const citas = await obtenerCitasEspecialista(esp.id_especialista);
            setAgenda(citas || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setCargandoAgenda(false);
        }
    }

    async function handleCompletar(idCita) {
        if (!window.confirm("¿Marcar esta cita como completada?")) return;
        setError("");
        setMensaje("");
        try {
            const res = await completarCitaEspecialista(idCita);
            setMensaje(res.message || "Cita marcada como completada.");
            if (seleccionado) await verAgenda(seleccionado);
        } catch (err) {
            setError(err.message);
        }
    }

    if (cargando) return <p style={{ padding: "40px" }}>Cargando especialistas...</p>;

    return (
        <div>
            <div style={{ backgroundColor: "#E91E63", color: "white", padding: "15px", borderRadius: "8px", marginBottom: "20px", textAlign: "center" }}>
                <h2 style={{ margin: 0 }}>💇 Equipo de Especialistas</h2>
            </div>

            {mensaje && <p style={{ color: "green", fontWeight: "bold" }}>{mensaje}</p>}
            {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}

            <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", marginBottom: "25px" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ backgroundColor: "#FCE4EC", color: "#333", textAlign: "left" }}>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>ID</th>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>Nombre</th>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>Especialidad</th>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {especialistasFiltrados.length === 0 ? (
                            <tr><td colSpan="4" style={{ textAlign: "center", padding: "20px" }}>No hay especialistas registrados.</td></tr>
                        ) : (
                            especialistasFiltrados.map((esp) => (
                                <tr key={esp.id_especialista} style={{ borderBottom: "1px solid #eee" }}>
                                    <td style={{ padding: "10px" }}>{esp.id_especialista}</td>
                                    <td style={{ padding: "10px" }}>{esp.nombre}</td>
                                    <td style={{ padding: "10px" }}>{esp.especialidad || "General"}</td>
                                    <td style={{ padding: "10px" }}>
                                        <button
                                            onClick={() => verAgenda(esp)}
                                            style={{ backgroundColor: "#E91E63", color: "white", border: "none", padding: "6px 12px", borderRadius: "5px", cursor: "pointer" }}
                                        >
                                            Ver agenda
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {seleccionado && (
                <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
                        <h3 style={{ margin: 0 }}>📋 Agenda de {seleccionado.nombre}</h3>
                        <button
                            onClick={() => setSeleccionado(null)}
                            style={{ backgroundColor: "#9E9E9E", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}
                        >
                            Cerrar
                        </button>
                    </div>

                    {cargandoAgenda ? (
                        <p>Cargando agenda...</p>
                    ) : (
                        <table style={{ width: "100%", borderCollapse: "collapse" }}>
                            <thead>
                                <tr style={{ backgroundColor: "#FCE4EC", textAlign: "left" }}>
                                    <th style={{ padding: "10px" }}>Fecha</th>
                                    <th style={{ padding: "10px" }}>Hora</th>
                                    <th style={{ padding: "10px" }}>Cliente</th>
                                    <th style={{ padding: "10px" }}>Servicio</th>
                                    <th style={{ padding: "10px" }}>Estado</th>
                                    <th style={{ padding: "10px" }}>Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                {agenda.length === 0 ? (
                                    <tr><td colSpan="6" style={{ textAlign: "center", padding: "15px" }}>Sin citas asignadas.</td></tr>
                                ) : (
                                    agenda.map((cita) => (
                                        <tr key={cita.id_cita} style={{ borderBottom: "1px solid #eee" }}>
                                            <td style={{ padding: "10px" }}>{String(cita.fecha).slice(0, 10)}</td>
                                            <td style={{ padding: "10px" }}>{String(cita.hora).slice(0, 5)}</td>
                                            <td style={{ padding: "10px" }}>{cita.nombre_cliente}</td>
                                            <td style={{ padding: "10px" }}>{cita.nombre_servicio}</td>
                                            <td style={{ padding: "10px" }}>{cita.estado}</td>
                                            <td style={{ padding: "10px" }}>
                                                {cita.estado === "AGENDADA" && (
                                                    <button
                                                        onClick={() => handleCompletar(cita.id_cita)}
                                                        style={{ backgroundColor: "#4CAF50", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}
                                                    >
                                                        Completar
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
        </div>
    );
}