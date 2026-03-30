const { Router } = require('express');
const { createTimeBlock, listReservations } = require('../controllers/adminController'); // Importar los controladores de administración
const  authenticateToken  = require('../middlewares/auth'); // Middleware para autenticar el token

const router = Router();

router.post('/time-blocks', authenticateToken, createTimeBlock); // Ruta para crear un nuevo bloque de tiempo
router.get('/reservations', authenticateToken, listReservations); // Ruta para listar todas las reservas

module.exports = router;