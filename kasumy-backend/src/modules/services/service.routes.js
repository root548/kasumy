const express = require('express');
const router = express.Router();
const serviceController = require('./service.controller');
const authenticate  = require('../../middlewares/auth.middleware');

// URL Base: /api/services (o /api/servicios)

router.post('/', authenticate, serviceController.createService);
router.get('/', authenticate, serviceController.getAllServices);
router.get('/:id', authenticate, serviceController.getServiceById);
router.put('/:id', authenticate, serviceController.updateService);
router.delete('/:id', authenticate, serviceController.deleteService);

module.exports = router;