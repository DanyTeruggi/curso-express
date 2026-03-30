const { Router } = require('express');
const reservationController = require('../controllers/reservationController'); // Importar los controladores de reservas
const  authenticateToken  = require('../middlewares/auth'); // Middleware para autenticar el token

const router = Router();

router.post('/', authenticateToken, reservationController.createReservation); // Ruta para crear una nueva reserva
router.get('/:id', authenticateToken, reservationController.getReservation); 
router.put('/:id', authenticateToken, reservationController.updateReservation);
router.delete('/:id', authenticateToken, reservationController.deleteReservation); 

module.exports = router;