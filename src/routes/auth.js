const { Router } = require('express');
const { register, login } = require('../controllers/authController'); // Importar los controladores de autenticación
const authenticateToken = require('../middlewares/auth'); // Importar el middleware de autenticación

const router = Router();

// Ruta para registrar un nuevo usuario
router.post('/register', register);

router.post('/login', login); // Ruta para iniciar sesión y obtener un token JWT

router.get('/protected-route', authenticateToken, (req, res) => { // Ruta protegida que requiere autenticación
    res.json({ message: 'Acceso concedido a la ruta protegida', user: req.user }); // Si el token es válido, respondemos con un mensaje de éxito y la información del usuario
});

module.exports = router;