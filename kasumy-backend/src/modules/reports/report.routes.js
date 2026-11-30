//report.routes,js

const express = require('express');
const router = express.Router();
const reportController = require('./report.controller');
const authenticate = require('../../middlewares/auth.middleware');

// Ruta para la página de Reportes (Ventas y Top Servicio)
// URL: /api/reports
router.get('/', authenticate, reportController.getDashboardStats);

// Ruta para las tarjetas del Dashboard (Contadores)
// URL: /api/reports/dashboard
router.get('/dashboard', authenticate, reportController.getDashboardCounts);

module.exports = router;