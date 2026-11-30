const express = require('express');
const router = express.Router();
const clientController = require('./client.controller');
const { validateCreateClient, validateUpdateClient } = require('./client.validator');
const  authenticate  = require('../../middlewares/auth.middleware');

// Rutas del módulo de Clientes
// URL base: /api/clientes

router.post('/', authenticate, validateCreateClient, clientController.createClient);

router.get('/', authenticate, clientController.getAllClients);

router.get('/:id', authenticate, clientController.getClientById);

router.put('/:id', authenticate, validateUpdateClient, clientController.updateClient);

router.delete('/:id', authenticate, clientController.deleteClient);

module.exports = router;