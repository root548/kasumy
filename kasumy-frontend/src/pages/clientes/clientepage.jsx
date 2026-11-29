import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
    obtenerClientes,
    crearCliente,
    actualizarCliente,
    eliminarCliente
} from "../../services/clientservice";
import ClientForm from "../../components/clientes/clienteform/clientform";
import "./clientepage.css";

export default function ClientesPage() {
    const [clientes, setClientes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [clienteEditando, setClienteEditando] = useState(null);
    const [guardando, setGuardando] = useState(false);
    const [mensaje, setMensaje] = useState("");

    const outletContext = useOutletContext();
    const busqueda = outletContext?.busqueda || "";

    const clientesFiltrados = clientes.filter((cliente) =>
        (cliente.nombre || "").toLowerCase().includes(busqueda.toLowerCase()) ||
        (cliente.telefono || "").toLowerCase().includes(busqueda.toLowerCase()) ||
        (cliente.email || "").toLowerCase().includes(busqueda.toLowerCase())
    );

    async function cargarClientes() {
        try {
            const datos = await obtenerClientes();
            setClientes(datos || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarClientes();
    }, []);

    function abrirNuevo() {
        setClienteEditando(null);
        setMostrarFormulario(true);
        setError("");
        setMensaje("");
    }

    function abrirEditar(cliente) {
        setClienteEditando(cliente);
        setMostrarFormulario(true);
        setError("");
        setMensaje("");
    }

    function cerrarFormulario() {
        setClienteEditando(null);
        setMostrarFormulario(false);
    }

    async function handleGuardar(datos) {
        setGuardando(true);
        setError("");
        setMensaje("");
        try {
            if (clienteEditando) {
                await actualizarCliente(clienteEditando.id_cliente, datos);
                setMensaje("¡Cliente actualizado exitosamente!");
            } else {
                await crearCliente(datos);
                setMensaje("¡Cliente creado exitosamente!");
            }
            cerrarFormulario();
            await cargarClientes();
        } catch (err) {
            setError(err.message);
        } finally {
            setGuardando(false);
        }
    }

    async function handleEliminar(id, nombre) {
        if (!window.confirm(`¿Seguro que deseas eliminar al cliente "${nombre}"?`)) return;
        setError("");
        setMensaje("");
        try {
            await eliminarCliente(id);
            setMensaje("Cliente eliminado exitosamente.");
            await cargarClientes();
        } catch (err) {
            setError(err.message);
        }
    }

    if (cargando) return <p style={{ padding: "40px" }}>Cargando clientes...</p>;

    return (
        <div>
            <div style={{ backgroundColor: "#E91E63", color: "white", padding: "15px", borderRadius: "8px", marginBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 style={{ margin: 0 }}>👤 Gestión de Clientes</h2>
                <button
                    onClick={mostrarFormulario ? cerrarFormulario : abrirNuevo}
                    style={{ backgroundColor: "white", color: "#E91E63", padding: "8px 15px", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}
                >
                    {mostrarFormulario ? "Cancelar" : "+ Nuevo Cliente"}
                </button>
            </div>

            {mensaje && <p style={{ color: "green", fontWeight: "bold" }}>{mensaje}</p>}
            {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}

            {mostrarFormulario && (
                <ClientForm
                    clienteInicial={clienteEditando}
                    onGuardar={handleGuardar}
                    onCancelar={cerrarFormulario}
                    guardando={guardando}
                />
            )}

            <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ backgroundColor: "#FCE4EC", color: "#333", textAlign: "left" }}>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>ID</th>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>Nombre</th>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>Teléfono</th>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>Email</th>
                            <th style={{ padding: "10px", borderBottom: "2px solid #E91E63" }}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clientesFiltrados.length === 0 ? (
                            <tr><td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>No hay clientes registrados.</td></tr>
                        ) : (
                            clientesFiltrados.map((cliente) => (
                                <tr key={cliente.id_cliente} style={{ borderBottom: "1px solid #eee" }}>
                                    <td style={{ padding: "10px" }}>{cliente.id_cliente}</td>
                                    <td style={{ padding: "10px" }}>{cliente.nombre}</td>
                                    <td style={{ padding: "10px" }}>{cliente.telefono || "-"}</td>
                                    <td style={{ padding: "10px" }}>{cliente.email || "-"}</td>
                                    <td style={{ padding: "10px", display: "flex", gap: "6px" }}>
                                        <button
                                            onClick={() => abrirEditar(cliente)}
                                            style={{ backgroundColor: "#2196F3", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            onClick={() => handleEliminar(cliente.id_cliente, cliente.nombre)}
                                            style={{ backgroundColor: "#F44336", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}
                                        >
                                            Eliminar
                                        </button>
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