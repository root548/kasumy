const appointmentRepository = require('./appointment.repository');

/**
 * Crea una cita aplicando las reglas de negocio.
 */
const createAppointment = async (data) => {
    const { fecha, hora, id_especialista } = data;

    // REGLA 1: No permitir fechas en el pasado (comparación en hora local)
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const fechaCita = new Date(`${fecha}T00:00:00`);

    if (fechaCita < hoy) {
        const error = new Error('No se pueden agendar citas en fechas pasadas.');
        error.statusCode = 400;
        throw error;
    }

    // REGLA 2: Verificar disponibilidad del especialista
    const isBusy = await appointmentRepository.checkAvailability(id_especialista, fecha, hora);

    if (isBusy) {
        const error = new Error('El especialista ya tiene una cita agendada en este horario.');
        error.statusCode = 409; // 409 Conflict
        throw error;
    }

    // Si pasa las reglas, se guarda en BD
    const newId = await appointmentRepository.createAppointment(data);
    return newId;
};

/**
 * Obtiene todas las citas.
 */
const getAllAppointments = async () => {
    return await appointmentRepository.findAllAppointments();
};

/**
 * Obtiene una cita por ID.
 */
const getAppointmentById = async (id) => {
    const appointment = await appointmentRepository.findAppointmentById(id);
    if (!appointment) {
        const error = new Error('Cita no encontrada.');
        error.statusCode = 404; // 404 Not Found
        throw error;
    }
    return appointment;
};

/**
 * Cancela una cita validando las 24 horas de anticipación.
 */
const cancelAppointment = async (id) => {
    const appointment = await getAppointmentById(id);

    if (appointment.estado === 'CANCELADA') {
        const error = new Error('La cita ya está cancelada.');
        error.statusCode = 400;
        throw error;
    }

    // REGLA 3: Cancelación con 24 horas de anticipación
    const fechaStr = appointment.fecha instanceof Date
        ? appointment.fecha.toISOString().slice(0, 10)
        : String(appointment.fecha).slice(0, 10);
    const fechaHoraCita = new Date(`${fechaStr}T${appointment.hora}`);
    const ahora = new Date();

    const diferenciaHoras = (fechaHoraCita - ahora) / (1000 * 60 * 60);

    if (diferenciaHoras < 24) {
        const error = new Error('Las citas solo pueden cancelarse con al menos 24 horas de anticipación.');
        error.statusCode = 400;
        throw error;
    }

    await appointmentRepository.updateStatus(id, 'CANCELADA');
    return { message: 'Cita cancelada exitosamente.' };
};

module.exports = {
    createAppointment,
    getAllAppointments,
    getAppointmentById,
    cancelAppointment
};