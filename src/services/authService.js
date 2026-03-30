const bcrypt = require('bcryptjs'); // Librería para hashear contraseñas de manera segura
const jwt = require('jsonwebtoken'); // Librería para generar y verificar tokens JWT
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const registerUser = async (name, email, password) => {
    const hashedPassword = await bcrypt.hash(password, 10); // Hasheamos la contraseña con un salt de 10 rondas
    const newUser = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            role: 'USER'
        }
    });
    return newUser;
}

const loginUser = async (email, password) => {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
        throw new Error('Email o contraseña incorrectos');
    }
    const validPassword = await bcrypt.compare(password, user.password); // Comparamos la contraseña ingresada con la almacenada
    if (!validPassword) {
        throw new Error('Email o contraseña incorrectos');
    }
    const token = jwt.sign(
        { userId: user.id, 
            role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }); // Generamos un token JWT con el ID y rol del usuario
    return { token, user };
}

module.exports = {
    registerUser,
    loginUser
};