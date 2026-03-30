const LoggerMiddleware = (req, res, next) => {
    const timestamp = new Date().toISOString(); // Obtenemos la fecha y hora actual en formato ISO
    console.log(`[${timestamp}] ${req.method} ${req.originalUrl} - IP: ${req.ip}`); // Registramos el método HTTP y la URL de la solicitud

    const start = Date.now(); // Registramos el tiempo de inicio para calcular la duración de la solicitud
    
    res.on('finish', () => { // Escuchamos el evento 'finish' para calcular la duración de la solicitud una vez que se haya completado
        const duration = Date.now() - start; // Calculamos la duración restando el tiempo de inicio del tiempo actual
        console.log(`[${timestamp}] Response: ${res.statusCode} - ${duration}ms`);

    });

    next(); // Llamamos a next() para pasar el control al siguiente middleware o ruta

};

module.exports = LoggerMiddleware;