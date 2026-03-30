const {Router} = require('express');
const authRouter = require('./auth'); // Importar las rutas relacionadas con autenticación
const adminRouter = require('./admin'); // Importar las rutas relacionadas con administración
const reservations = require('./reservations'); // Importar las rutas relacionadas con reservas
const appointments = require('./appointments'); // Importar las rutas relacionadas con citas


const router = Router();

router.use('/auth', authRouter); // Rutas relacionadas con autenticación (registro, inicio de sesión, etc.)
router.use('/admin', adminRouter); // Rutas relacionadas con administración (gestión de usuarios, etc.)
router.use('/reservations', reservations); // Rutas relacionadas con reservas (crear, ver, cancelar reservas, etc.)
router.use('/users', appointments); // Rutas relacionadas con citas (crear, ver, cancelar citas, etc.)


module.exports = router;