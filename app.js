// 1. IMPORTACIONES: Traemos las librerías instaladas con npm y módulos nativos
const express = require('express'); // El framework para crear el servidor y las rutas
const path = require('path'); // Módulo de Node para manejar rutas de carpetas en Windows sin errores
const session = require('express-session'); // Librería para crear sesiones y guardar cookies en el navegador
require('dotenv').config(); // Carga las variables secretas de tu archivo .env (puerto, BD, secreto)

// Importamos tus archivos de rutas (MVC)
const authRoutes = require('./routes/authRoutes');
const productosRoutes = require('./routes/productosRoutes');

// Creamos la aplicación de Express
const app = express();

// 2. CONFIGURACIONES BASE (Sin middlewares propios, cumpliendo la regla 1)
// Permite que Express entienda los datos en formato JSON que le manda el fetch() del Frontend
app.use(express.json());

// Configura la sesión ANTES de las rutas para que req.session exista en todo el sistema
app.use(session({
    name: 'sesion.sid', // Nombre exacto de la cookie que pidió tu maestra
    secret: process.env.SESSION_SECRET || 'secreto_examen', // Firma secreta para evitar falsificación de cookies
    resave: false, // No vuelve a guardar la sesión si no hubo cambios
    saveUninitialized: false, // No crea cookies vacías hasta que el usuario inicie sesión de verdad
    cookie: {
        path: '/', // La cookie es válida en toda la aplicación
        sameSite: 'lax', // Permite que la cookie viaje entre tus páginas HTML y el servidor local
        secure: false // En false porque usamos http://localhost (true es solo para https)
    }
}));
// Como app.js está dentro de Backend/, salimos un nivel ('..') para servir la carpeta Frontend
app.use(express.static(path.join(__dirname, '../Frontend')));
// 3. CONEXIÓN DE RUTAS (Únicamente POST /login, POST /logout y GET /productos)
app.use('/', authRoutes);
app.use('/', productosRoutes);

// 4. ENCENDER EL SERVIDOR
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('Servidor corriendo en http://localhost:' + PORT + '/HTML/index.html');
});