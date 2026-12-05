// Importamos mysql2 con soporte de promesas para poder usar async/await (esperar a MySQL sin trabar el servidor)
const mysql = require('mysql2/promise');
// Leemos las credenciales de conexión guardadas en el archivo .env
require('dotenv').config();

// Función asíncrona que abre una conexión nueva cada vez que un Modelo la pide
async function conexion() {
    const db = await mysql.createConnection({
        host: process.env.DB_HOST,           // localhost
        user: process.env.DB_USER,           // root
        password: process.env.DB_PASSWORD,   // vacío en XAMPP por defecto
        database: process.env.DB_NAME,       // examen_login
        port: Number(process.env.DB_PORT)    // 3306 (Number convierte el texto del .env a número)
    });
    return db; // Devolvemos la conexión lista para ejecutar consultas SQL
}

// Exportamos la función para que usuarioModel.js y productoModel.js la puedan importar
module.exports = conexion;