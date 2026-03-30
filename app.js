require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcryptjs'); // Librería para hashear contraseñas de manera segura
const jwt = require('jsonwebtoken'); // Librería para generar y verificar tokens JWT

const LoggerMiddlerware = require('./src/middlewares/logger');
const errorHandler = require('./src/middlewares/errorHandler'); 
const {validateUser} = require('./src/utils/validation'); 
const authenticateToken = require('./src/middlewares/auth');


//const bodyParser = require('body-parser');  
//app.use(bodyParser.json()); // Para parsear JSON en el cuerpo de las solicitudes
//app.use(bodyParser.urlencoded({ extended: true })); // Para parsear datos de formularios 
//app.use(express.json());
//app.use(express.urlencoded({ extended: true }));

const fs = require('fs'); // Módulo para trabajar con el sistema de archivos, lo usaremos para leer y escribir archivos
const path = require('path'); // Módulo para trabajar con rutas de archivos, lo usaremos para construir rutas de manera segura
const usersFilePath = path.join(__dirname, 'users.json'); // Ruta al archivo JSON donde almacenaremos los usuarios

// 1. Crear la app de Express
const app = express();

// 2. Middlewares de parseo (DEBEN ir antes de las rutas)
app.use(express.json());// Middleware para parsear JSON en el cuerpo de las solicitudes
app.use(express.urlencoded({ extended: true }));

// 3. Middlewares personalizados
app.use(LoggerMiddlerware); // Middleware personalizado para registrar las solicitudes entrantes
app.use(errorHandler);// Middleware personalizado para manejar errores de manera centralizada


const PORT = process.env.PORT || 3000;
console.log(`El puerto configurado es ${PORT}`);


// 4. Rutas


app.get('/', (req, res) => {
    res.send(`
        <h1>Curso de Express V3w</h1>
        <p>Esto es una aplicación de node.js con Express</p>
        <p> Corre en el puerto ${PORT}</p>
    `);
});



app.get('/users/:id', (req, res) => { // Ruta con parámetro dinámico :id 
    const userId = req.params.id; // Accedemos al valor del parámetro a través de req.params 
    res.send(`Detalles del usuario con ID: ${userId}`); // Respondemos con un mensaje que incluye el ID del usuario
});

app.get('/search', (req, res) => { // Ruta para manejar consultas de búsqueda
    const terms = req.query.termino || 'No especificado'; // Accedemos al valor del parámetro de consulta 'termino' a través de req.query
    const category = req.query.categoria || 'Todas'; // Accedemos al valor del parámetro de consulta 'categoria' a través de req.query
    res.send(`
        <h2>Resultados de búsqueda</h2>
        <p>Termino: ${terms}</p>
        <p>Categoría: ${category}</p>
    `);
});   // http://localhost:3005/search?termino=express-js&categoria=node.js


app.post('/form', (req, res) => { // Ruta para manejar el envío de un formulario
    const name = req.body.name; 
    const email = req.body.email; 
    res.json({ 
        message: `Formulario recibido`,
        data: { 
            name, 
            email 
        }
     }); 
}); 


app.post('/api/data', (req, res) => { // Ruta para manejar el envío de datos JSON
    const data = req.body; 
    
    if(!data || Object.keys(data).length === 0) {
        return res.status(400).json({ error: 'No se proporcionaron datos' });
    }
    
    res.status(201).json({
        message: 'Datos JSON recibidos correctamente',
        data
    });
});

app.get('/users', (req, res) => { // Ruta para obtener la lista de usuarios, luego se levanta la info desde una BD o un archivo JSON
    fs.readFile(usersFilePath, 'utf8', (err, data) => { // Leemos el archivo JSON de usuarios
        if (err) {
            console.error('Error al leer el archivo de usuarios:', err);
            return res.status(500).json({ error: 'Error con la conexion de datos' });
        }   
        const users = JSON.parse(data); // Parseamos el contenido del archivo JSON a un objeto JavaScript
        res.json(users); // Respondemos con la lista de usuarios en formato JSON
    }); 
});

// crear nuevo usuario
app.post('/users', (req, res) => {
    const newUser = req.body; // Obtenemos los datos del nuevo usuario desde el cuerpo de la solicitud
    fs.readFile(usersFilePath, 'utf8', (err, data) => { // Leemos el archivo JSON de usuarios
        if (err) {
            console.error('Error al leer el archivo de usuarios:', err);
            return res.status(500).json({ error: 'Error con la conexion de datos' });
        }
        const users = JSON.parse(data); // Parseamos el contenido del archivo JSON a un objeto JavaScript
        
        // TODO => aqui se deberia validar que el nuevo usuario tenga los campos necesarios, como nombre, email, etc. y que no exista ya un usuario con el mismo email
        const validationResult = validateUser(newUser, users); // Validamos el nuevo usuario utilizando la función de validación
        if (!validationResult.isValid) {
            return res.status(400).json({ errors: validationResult.errors }); // Si la validación falla, respondemos con un error y los mensajes de error
        }
        
        
        users.push(newUser);
        
        fs.writeFile(usersFilePath, JSON.stringify(users, null, 2), 'utf8', (err) => { // Escribimos la nueva lista de usuarios en el archivo JSON
            if (err) {
                return res.status(500).json({ error: 'Error al guardar los usuarios' });
            }
            res.status(201).json(newUser); // Respondemos con el nuevo usuario creado en formato JSON
        });
    });
});


// actualizar usuario existente
app.put('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id, 10); // Obtenemos el ID del usuario a actualizar desde el parámetro de la ruta y lo convertimos a número
    const updatedUser = req.body; // Obtenemos los datos actualizados del usuario desde el cuerpo de la solicitud
    // TODO: Implementar la lógica para validar los datos del usuario actualizado y asegurarse de que el usuario con el ID especificado exista antes de actualizarlo
    
    fs.readFile(usersFilePath, 'utf8', (err, data) => { // Leemos el archivo JSON de usuarios
        if (err) {
            console.error('Error al leer el archivo de usuarios:', err);
            return res.status(500).json({ error: 'Error con la conexion de datos' });
        }
        
        let users = JSON.parse(data); // Parseamos el contenido del archivo JSON a un objeto JavaScript
        
        const validationResult = validateUser(updatedUser, users);
        if (!validationResult.isValid) {
            return res.status(400).json({ errors: validationResult.errors }); 
        }
        
        users = users.map(user => 
            Number(user.id) === userId ? { ...user, ...updatedUser } : user
        ); // Actualizamos el usuario con el ID especificado
        
        fs.writeFile(usersFilePath, JSON.stringify(users, null, 2), 'utf8', (err) => { // Escribimos la nueva lista de usuarios en el archivo JSON
            if (err) {
                return res
                .status(500)
                .json({ error: 'Error al actualizar los usuarios' });
            }
            res.json(updatedUser); // Respondemos con el usuario actualizado en formato JSON
        });
    });
});


// borrar usuario existente
app.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id, 10);
    fs.readFile(usersFilePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Error con la conexion de datos' });
        }
        let users = JSON.parse(data);
        users = users.filter(user => Number(user.id) !== userId); // Filtramos el usuario con el ID especificado para eliminarlo
        fs.writeFile(usersFilePath, JSON.stringify(users, null, 2), 'utf8', (err) => {
            if (err) {
                return res.status(500).json({ error: 'Error al eliminar el usuario' });
            }
            res.status(204).send(); // Respondemos con un estado 204 No Content para indicar que el usuario fue eliminado exitosamente
        });
    });
});


// esto es solo de prueba
app.get('/error', (req, res, next) => {
    next (Error('Error de prueba INTENTIONAL')); 
});


app.get('/db-users', async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (error) {
        console.error(error); // Agregamos esto para ver el error detallado en la consola
        res.status(500).json({ error: 'Error al obtener los usuarios de la base de datos' });
    }
});


app.get('/protected-route', authenticateToken, (req, res) => { // Ruta protegida que requiere autenticación
    res.send('Esta es una ruta protegida, solo accesible con un token válido'); // Respondemos con un mensaje si el token es válido
});


// registro de usuario
// app.post('/register', async (req, res) => {
//     const { email, password, name } = req.body; // Obtenemos el nombre de usuario, email y contraseña del cuerpo de la solicitud
//     const hashedPassword = await bcrypt.hash(password, 10); // Hasheamos la contraseña utilizando bcrypt
    
//     const newUser = await prisma.user.create({ // Creamos un nuevo usuario en la base de datos utilizando Prisma
//         data: {
//             email,
//             password: hashedPassword,
//             name,
//             role: 'USER' // Asignamos un rol por defecto al nuevo usuario, en este caso 'USER'  
//         }
//       });
//         res.status(201).json({message: 'Usuario registrado exitosamente', user: newUser}); // Respondemos con un mensaje de éxito y los datos del nuevo usuario creado
   
// });


// login de usuario
// app.post('/login', async (req, res) => {
//     const { email, password } = req.body; // Obtenemos el email y la contraseña del cuerpo de la solicitud
//     const user = await prisma.user.findUnique({ where: { email } }); // Buscamos el usuario en la base de datos por su email

//     if (!user) {
//         return res.status(400).json({ error: 'Invalid email or password' }); // Si el usuario no existe, respondemos con un error
//     }

//     const validPassword = await bcrypt.compare(password, user.password); // Comparamos la contraseña proporcionada con la contraseña hasheada almacenada en la base de datos

//     if (!validPassword) {
//         return res.status(400).json({ error: 'Invalid email or password' }); 
//     }

//     const token = jwt.sign(
//         { id: user.id, role: user.role }, 
//         process.env.JWT_SECRET, 
//         { expiresIn: '1h' }); // Generamos un token JWT que incluye el ID del usuario y su rol, utilizando una clave secreta y estableciendo una expiración de 1 hora

//     // Respondemos con un mensaje de éxito y el token generado
//     res.json({ message: 'Login successful', token }); 
    
// });





app.listen(PORT, () => {
    console.log(`Servidor: http://localhost:${PORT}`);
});