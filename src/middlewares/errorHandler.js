const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500; // Si el error tiene un código de estado, lo usamos, de lo contrario, usamos 500 (Error Interno del Servidor)
    const message = err.message || 'Error Interno del Servidor'; // Si el error tiene un mensaje, lo usamos, de lo contrario, usamos un mensaje genérico
    
    
    console.error(`
        [ERROR] ${new Date().toISOString()}  - ${statusCode} - ${message} `
    ); // Registramos el error con un timestamp en la consola

    if(err.stack) {
        console.error(err.stack); // Si el error tiene una pila de llamadas, la registramos para facilitar la depuración
    }

    res.status(statusCode).json({ 
        status: 'error',
        statusCode,
        message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack }) // Si estamos en desarrollo, incluimos la pila de llamadas en la respuesta para facilitar la depuración
    }); 
};

module.exports = errorHandler;  