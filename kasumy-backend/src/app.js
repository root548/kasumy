const express = require('express');
const cors = require("cors");

const errorHandler = require('./middlewares/error.middleware');
const authRoutes = require("./modules/auth/auth.routes");
const userRoutes = require('./modules/users/user.routes');
const appointmentRoutes = require('./modules/appointments/appointment.routes');
const specialistRoutes = require('./modules/specialists/specialist.routes');
const clientRoutes = require('./modules/clientes/client.routes');
const serviceRoutes = require('./modules/services/service.routes');
const reportRoutes = require('./modules/reports/report.routes');

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

// Comprobación del servidor
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'SICE API is running'
    });
});

// Rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/citas', appointmentRoutes);
app.use('/api/specialists', specialistRoutes);
app.use('/api/clientes', clientRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/reports', reportRoutes);

// Middleware global de errores (siempre después de todas las rutas)
app.use(errorHandler);

module.exports = app;