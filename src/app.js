const express = require('express');
const routes = require('./routes');
const app = express();

// 1. Middlewares de terceros
app.use(express.json());
app.use('/api', routes);

app.get('/', (req, res) => {
    res.send('¡Bienvenido a mi API con Express!');  
});

module.exports = app;