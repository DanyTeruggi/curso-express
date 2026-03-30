const { Router } = require('express');
const appointmentController = require('../controllers/appointmentController'); // Importar los controladores de citas
const authenticateToken = require('../middlewares/auth'); // Middleware para autenticar el token



const router = Router();

router.get(
    '/:id/appointments', 
    authenticateToken, 
    appointmentController.getUserAppointments
); // Ruta para obtener las citas de un usuario específico

module.exports = router;