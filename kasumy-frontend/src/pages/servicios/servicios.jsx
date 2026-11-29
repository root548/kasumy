import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
    obtenerServicios,
    crearServicio,
    actualizarServicio,
    eliminarServicio
} from "../../services/serviceservice";
import TarjetaServicio from "../../components/tarjetaservicio/tarjetaservicio";
import "./servicios.css";

function ServiciosPage() {
    const [servicios, setServicios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [servicioEditando, setServicioEditando] = useState(null);
    const [guardando, setGuardando] = useState(false);

    const [form, setForm] = useState({
        nombre: "",
        precio: "",
        duracion: "",
        descripcion: ""
    });

    const outletContext = useOutletContext();
    const busqueda = outletContext?.busqueda || "";

    const serviciosFiltrados = servicios.filter((serv) =>
        (serv.nombre || "").toLowerCase().includes(busqueda.toLowerCase()) ||
        (serv.descripcion || "").toLowerCase().includes(busqueda.toLowerCase())
    );

    async function cargarDatos() {
        try {
            const datos = await obtenerServicios();
            setServicios(datos || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarDatos();
    }, []);

    function abrirNuevo() {
        setServicioEditando(null);
        setForm({ nombre: "", precio: "", duracion: "", descripcion: "" });
        setMostrarFormulario(true);
        setError("");
        setMensaje("");
    }

    function abrirEditar(serv) {
        setServicioEditando(serv);
        setForm({
            nombre: serv.nombre || "",
            precio: serv.precio ?? "",
            duracion: serv.duracion ?? "",
            descripcion: serv.descripcion || ""
        });
        setMostrarFormulario(true);
        setError("");
        setMensaje("");
    }

    function cerrarFormulario() {
        setServicioEditando(null);
        setMostrarFormulario(false);
    }

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setGuardando(true);
        setError("");
        setMensaje("");

        const payload = {
            nombre: form.nombre.trim(),
            precio: Number(form.precio),
            ...(form.duracion !== "" && { duracion: Number(form.duracion) }),
            descripcion: form.descripcion.trim()
        };

        try {
            if (servicioEditando) {
                await actualizarServicio(servicioEditando.id_servicio, payload);
                setMensaje("¡Servicio actualizado exitosamente!");
            } else {
                await crearServicio(payload);
                setMensaje("¡Servicio creado exitosamente!");
            }
            cerrarFormulario();
            await cargarDatos();
        } catch (err) {
            setError(err.message);
        } finally {
            setGuardando(false);
        }
    }

    async function handleEliminar(id, nombre) {
        if (!window.confirm(`¿Seguro que deseas eliminar el servicio "${nombre}"?`)) return;
        setError("");
        setMensaje("");
        try {
            await eliminarServicio(id);
            setMensaje("Servicio eliminado exitosamente.");
            await cargarDatos();
        } catch (err) {
            setError(err.message);
        }
    }

    if (cargando) return <p style={{ padding: "20px" }}>Cargando servicios...</p>;

    return (
        <main style={{ maxWidth: "1000px", margin: "0 auto", padding: "20px" }}>
            <div style={{ backgroundColor: "#E91E63", color: "white", padding: "15px", borderRadius: "8px", marginBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 style={{ margin: 0 }}>💅 Catálogo de Servicios</h2>
                <button
                    onClick={mostrarFormulario ? cerrarFormulario : abrirNuevo}
                    style={{ backgroundColor: "white", color: "#E91E63", padding: "8px 15px", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}
                >
                    {mostrarFormulario ? "Cancelar" : "+ Nuevo Servicio"}
                </button>
            </div>

            {mensaje && <p style={{ color: "green", fontWeight: "bold" }}>{mensaje}</p>}
            {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}

            {mostrarFormulario && (
                <form
                    onSubmit={handleSubmit}
                    style={{ backgroundColor: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", marginBottom: "20px", display: "grid", gap: "12px" }}
                >
                    <h3 style={{ margin: 0 }}>{servicioEditando ? "Editar Servicio" : "Registrar Nuevo Servicio"}</h3>

                    <label style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        Nombre del servicio
                        <input
                            name="nombre"
                            required
                            value={form.nombre}
                            onChange={handleChange}
                            style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
                        />
                    </label>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                        <label style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                            Precio ($)
                            <input
                                name="precio"
                                type="number"
                                min="0"
                                step="any"
                                required
                                value={form.precio}
                                onChange={handleChange}
                                style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
                            />
                        </label>

                        <label style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                            Duración (minutos)
                            <input
                                name="duracion"
                                type="number"
                                min="0"
                                value={form.duracion}
                                onChange={handleChange}
                                style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
                            />
                        </label>
                    </div>

                    <label style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        Descripción
                        <textarea
                            name="descripcion"
                            rows="2"
                            value={form.descripcion}
                            onChange={handleChange}
                            style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
                        />
                    </label>

                    <div style={{ display: "flex", gap: "10px" }}>
                        <button
                            type="submit"
                            disabled={guardando}
                            style={{ backgroundColor: "#E91E63", color: "white", border: "none", padding: "10px 16px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}
                        >
                            {guardando ? "Guardando..." : (servicioEditando ? "Actualizar Servicio" : "Guardar Servicio")}
                        </button>
                        <button
                            type="button"
                            onClick={cerrarFormulario}
                            style={{ backgroundColor: "#9E9E9E", color: "white", border: "none", padding: "10px 16px", borderRadius: "6px", cursor: "pointer" }}
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            )}

            {serviciosFiltrados.length === 0 ? (
                <p>No hay servicios registrados en Kasumi.</p>
            ) : (
                <div className="lista-servicios">
                    {serviciosFiltrados.map((serv) => (
                        <div key={serv.id_servicio} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                            <TarjetaServicio
                                nombre={serv.nombre}
                                precio={serv.precio}
                                descripcion={serv.descripcion}
                            />
                            <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                                <button
                                    onClick={() => abrirEditar(serv)}
                                    style={{ backgroundColor: "#2196F3", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}
                                >
                                    Editar
                                </button>
                                <button
                                    onClick={() => handleEliminar(serv.id_servicio, serv.nombre)}
                                    style={{ backgroundColor: "#F44336", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}
                                >
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}

export default ServiciosPage;