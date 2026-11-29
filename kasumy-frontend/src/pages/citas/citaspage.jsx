import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { obtenerCitas, crearCita, cancelarCita, completarCita } from "../../services/appointmentservice";
import ModalCita from "../../components/modalcita/modalcita"; // <-- Importamos tu modal
import "./citaspage.css";

export default function CitasPage() {
    const [citas, setCitas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [guardando, setGuardando] = useState(false);
    const [mensaje, setMensaje] = useState("");

    const outletContext = useOutletContext();
    const busqueda = outletContext?.busqueda || "";

    const citasFiltradas = citas.filter((cita) =>
        (cita.nombre_cliente || "").toLowerCase().includes(busqueda.toLowerCase()) ||
        (cita.nombre_servicio || "").toLowerCase().includes(busqueda.toLowerCase()) ||
        (cita.estado || "").toLowerCase().includes(busqueda.toLowerCase())
    );

    async function cargarCitas() {
        try {
            const datos = await obtenerCitas();
            setCitas(datos);
        } catch (err) {
            setError(err.message);
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarCitas();
    }, []);

    async function handleGuardar(datos) {
        setGuardando(true);
        setError("");
        setMensaje("");
        try {
            await crearCita(datos);
            setMensaje("¡Cita agendada exitosamente!");
            setMostrarFormulario(false);
            await cargarCitas();
        } catch (err) {
            setError(err.message);
        } finally {
            setGuardando(false);
        }
    }

    async function handleCompletar(id) {
        if (!window.confirm("¿Marcar esta cita como completada?")) return;
        setError("");
        setMensaje("");
        try {
            const res = await completarCita(id);
            setMensaje(res.message || "Cita marcada como completada");
            await cargarCitas();
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleCancelar(id) {
        if (!window.confirm("¿Seguro que deseas cancelar esta cita?")) return;
        setError("");
        setMensaje("");
        try {
            const res = await cancelarCita(id);
            setMensaje(res.message || "Cita cancelada exitosamente");
            await cargarCitas();
        } catch (err) {
            setError(err.message);
        }
    }

    if (cargando) return <p style={{ padding: "40px" }}>Cargando citas...</p>;

    return (
        <div>
            <div style={{ backgroundColor: "#E91E63", color: "white", padding: "15px", borderRadius: "8px", marginBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 style={{ margin: 0 }}>📅 Gestión de Citas</h2>
                <button
                    onClick={() => setMostrarFormulario(true)} // Abre el modal
                    style={{ backgroundColor: "white", color: "#E91E63", padding: "8px 15px", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}
                >
                    + Agendar Cita
                </button>
            </div>

            {mensaje && <p style={{ color: "green", fontWeight: "bold" }}>{mensaje}</p>}
            {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}

            {/* Aquí se muestra tu Modal Flotante */}
            {mostrarFormulario && (
                <ModalCita
                    onGuardar={handleGuardar}
                    onCancelar={() => setMostrarFormulario(false)}
                    guardando={guardando}
                />
            )}

            <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ backgroundColor: "#FCE4EC", color: "#333", textAlign: "left" }}>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>ID</th>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>Fecha</th>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>Hora</th>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>Cliente</th>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>Servicio</th>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>Estado</th>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {citasFiltradas.length === 0 ? (
                            <tr><td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>No hay citas registradas.</td></tr>
                        ) : (
                            citasFiltradas.map((cita) => (
                                <tr key={cita.id_cita} style={{ borderBottom: "1px solid #eee" }}>
                                    <td style={{ padding: "10px" }}>{cita.id_cita}</td>
                                    <td style={{ padding: "10px" }}>{String(cita.fecha).slice(0, 10)}</td>
                                    <td style={{ padding: "10px" }}>{String(cita.hora).slice(0, 5)}</td>
                                    <td style={{ padding: "10px" }}>{cita.nombre_cliente}</td>
                                    <td style={{ padding: "10px" }}>{cita.nombre_servicio}</td>
                                    <td style={{ padding: "10px" }}>
                                        <span style={{
                                            padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: "bold",
                                            backgroundColor: cita.estado === 'AGENDADA' ? '#FFF8E1' : (cita.estado === 'COMPLETADA' ? '#E8F5E9' : '#FFEBEE'),
                                            color: cita.estado === 'AGENDADA' ? '#FF9800' : (cita.estado === 'COMPLETADA' ? '#4CAF50' : '#F44336')
                                        }}>
                                            {cita.estado}
                                        </span>
                                    </td>
                                    <td style={{ padding: "10px", display: "flex", gap: "6px" }}>
                                        {cita.estado === "AGENDADA" && (
                                            <>
                                                <button
                                                    onClick={() => handleCompletar(cita.id_cita)}
                                                    style={{ backgroundColor: "#4CAF50", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}
                                                >
                                                    Completar
                                                </button>
                                                <button
                                                    onClick={() => handleCancelar(cita.id_cita)}
                                                    style={{ backgroundColor: "#F44336", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}
                                                >
                                                    Cancelar
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}