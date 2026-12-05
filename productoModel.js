// Importamos la función que abre la conexión a MySQL
const conexion = require('../config/database');

// Trae todos los productos registrados en la tabla productos (incluyendo el nombre de su imagen)
async function obtenerProductos() {
    const db = await conexion(); // 1. Abrimos conexión con la base de datos

    // 2. No lleva '?' porque esta consulta no recibe parámetros escritos por el usuario
    const [filas] = await db.execute('SELECT id, nombre, precio, descripcion, imagen FROM productos');

    await db.end(); // 3. Cerramos la conexión

    return filas; // 4. Devolvemos el arreglo completo con todos los productos de la tabla
}

module.exports = { obtenerProductos };