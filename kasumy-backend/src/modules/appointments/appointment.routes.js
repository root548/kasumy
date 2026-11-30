const express = require('express');
const router = express.Router();
const appointmentController = require('./appointment.controller');
const { validateCreateAppointment, validateCancelAppointment } = require('./appointment.validator');
const authenticate = require('../../middlewares/auth.middleware');

// RUTAS DEL MÓDULO DE CITAS
router.use(authenticate);

// 1. Crear una cita (POST)
router.post(
    '/',
    validateCreateAppointment,
    appointmentController.createAppointment
);

// 2. Obtener todas las citas (GET)
router.get(
    '/',
    appointmentController.getAllAppointments
);

// 3. Cancelar una cita (PATCH)
router.patch(
    '/:id/cancelar',
    validateCancelAppointment,
    appointmentController.cancelAppointment
);

module.exports = router;