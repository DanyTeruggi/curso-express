const { registerUser, loginUser } = require('../services/authService'); // Importar las funciones de registro e inicio de sesión del servicio de autenticación

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body; // Obtener el nombre de usuario y la contraseña del cuerpo de la solicitud
        await registerUser(name, email, password); // Llamar a la función de registro del servicio de autenticación para crear un nuevo usuario
        return res.status(201).json({ message: 'Usuario registrado exitosamente' }); // Responder con un mensaje de éxito si el registro fue exitoso


    } catch (error) {
        console.error('Error en el registro:', error);
        return res.status(400).json({ error: error.message }); // Responder con un mensaje de error si ocurrió algún problema durante el registro
    }
    
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body; // Obtener el correo electrónico y la contraseña del cuerpo de la solicitud
        const token = await loginUser(email, password); // Llamar a la función de inicio de sesión del servicio de autenticación para obtener un token JWT
        return res.json({ token }); // Responder con el token JWT si el inicio de sesión fue exitoso 
        // podemos incluir información adicional del usuario en la respuesta si es necesario, como el nombre de usuario o el correo electrónico
       // return res.json({ token, user: { email, avatar, etc } });

    } catch (error) {
        return res.status(400).json({ error: error.message }); // Responder con un mensaje de error si ocurrió algún problema durante el inicio de sesión
    }
};

module.exports = {
    register,
    login
};