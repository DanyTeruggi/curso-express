const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {
    const token = req.headers['authorization']?.split(' ')[1]; // Obtener el token del encabezado Authorization

    if (!token) {
        return res.status(401).json({ error: 'Acceso denegado, Token no proporcionado' }); // Si no se proporciona un token, respondemos con un error 401 Unauthorized
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => { // Verificar el token utilizando la clave secreta definida en las variables de entorno
        if (err) {
            return res.status(403).json({ error: 'Token inválido' }); // Si el token es inválido, respondemos con un error 403 Forbidden
        }
        
        req.user = user; // Si el token es válido, agregamos la información del usuario al objeto de solicitud para que esté disponible en las rutas protegidas
        next(); // Continuar con la siguiente función de middleware o la ruta protegida
    });

}

module.exports = authenticateToken;