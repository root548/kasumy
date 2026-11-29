
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/authcontext";
import { apiRequest } from "../../services/apiclient";
import { obtenerCitas } from "../../services/appointmentservice";




export default function DashboardPage() {
    const { user } = useAuth();

    const [stats, setStats] = useState({ totalCitas: 0, totalClientes: 0, totalEspecialistas: 0, totalServicios: 0 });
    const [citas, setCitas] = useState([]);
   
  
    useEffect(() => {
        async function cargarDashboard() {
            try {
                const [resDashboard, listaCitas] = await Promise.all([
                    apiRequest("/reports/dashboard"),
                    obtenerCitas()
                ]);
                if (resDashboard.success) setStats(resDashboard.data);
                setCitas(listaCitas || []);
            } catch (err) {
                console.error("Error cargando dashboard:", err);
            }
        }
        cargarDashboard();
    }, []);

    return (
        <div>
            {/* Título de la página */}
            <div style={{ backgroundColor: "#E91E63", color: "white", padding: "15px", borderRadius: "8px", marginBottom: "20px", textAlign: "center" }}>
                <h2 style={{ margin: 0 }}>📊 Dashboard</h2>
            </div>

            <p><strong>Bienvenido, {user?.nombre || "Administrador"}</strong></p>

            {/* Tarjetas de estadísticas */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", marginBottom: "30px" }}>

                <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: "15px" }}>
                    <div style={{ fontSize: "30px", backgroundColor: "#FCE4EC", padding: "15px", borderRadius: "50%" }}>📅</div>
                    <div>
                        <p style={{ margin: 0, fontSize: "14px", color: "#666" }}>Citas</p>
                        <h3 style={{ margin: 0, fontSize: "24px" }}>{stats.totalCitas}</h3>
                        <Link to="/citas" style={{ fontSize: "12px", color: "#E91E63", textDecoration: "none" }}>+ Nueva</Link>
                    </div>
                </div>

                <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: "15px" }}>
                    <div style={{ fontSize: "30px", backgroundColor: "#FCE4EC", padding: "15px", borderRadius: "50%" }}>👤</div>
                    <div>
                        <p style={{ margin: 0, fontSize: "14px", color: "#666" }}>Clientes</p>
                        <h3 style={{ margin: 0, fontSize: "24px" }}>{stats.totalClientes}</h3>
                        <Link to="/clientes" style={{ fontSize: "12px", color: "#E91E63", textDecoration: "none" }}>+ Nuevo</Link>
                    </div>
                </div>

                <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: "15px" }}>
                    <div style={{ fontSize: "30px", backgroundColor: "#FCE4EC", padding: "15px", borderRadius: "50%" }}>💇</div>
                    <div>
                        <p style={{ margin: 0, fontSize: "14px", color: "#666" }}>Especialistas</p>
                        <h3 style={{ margin: 0, fontSize: "24px" }}>{stats.totalEspecialistas}</h3>
                    </div>
                </div>

                <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: "15px" }}>
                    <div style={{ fontSize: "30px", backgroundColor: "#FCE4EC", padding: "15px", borderRadius: "50%" }}>💅</div>
                    <div>
                        <p style={{ margin: 0, fontSize: "14px", color: "#666" }}>Servicios</p>
                        <h3 style={{ margin: 0, fontSize: "24px" }}>{stats.totalServicios}</h3>
                        <Link to="/servicios" style={{ fontSize: "12px", color: "#E91E63", textDecoration: "none" }}>+ Nuevo</Link>
                    </div>
                </div>

            </div>

            {/* Tabla de Citas */}
            <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", width: "100%", overflow: "hidden" }}>
                <h3>📋 Citas recientes</h3>

                {/* CONTENEDOR DEL SCROLL CORREGIDO */}
                <div style={{ overflowX: "auto", width: "100%", maxWidth: "100%" }}>

                    {/* TABLA CON ANCHO MINIMO REDUCIDO */}
                    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "15px", minWidth: "500px" }}>
                        <thead>
                            <tr style={{ backgroundColor: "#FCE4EC", textAlign: "left" }}>
                                <th style={{ padding: "10px" }}>Hora</th>
                                <th style={{ padding: "10px" }}>Cliente</th>
                                <th style={{ padding: "10px" }}>Servicio</th>
                                <th style={{ padding: "10px" }}>Estado</th>
                                <th style={{ padding: "10px" }}>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {citas.length === 0 ? (
                                <tr>
                                    <td colSpan="5" style={{ padding: "15px", textAlign: "center" }}>
                                        No hay citas registradas.
                                    </td>
                                </tr>
                            ) : (
                                citas.slice(0, 5).map((cita) => (
                                    <tr key={cita.id_cita} style={{ borderBottom: "1px solid #eee" }}>
                                        <td style={{ padding: "10px" }}>
                                            {String(cita.fecha).slice(0, 10)} {String(cita.hora).slice(0, 5)}
                                        </td>
                                        <td style={{ padding: "10px" }}>{cita.nombre_cliente}</td>
                                        <td style={{ padding: "10px" }}>{cita.nombre_servicio}</td>
                                        <td style={{ padding: "10px" }}>{cita.estado}</td>
                                        <td style={{ padding: "10px" }}>
                                            <Link to="/citas" style={{ color: "#E91E63", textDecoration: "none" }}>
                                                Ver en citas
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>



                    </table>

                </div>

            </div>

        </div>
    );
}