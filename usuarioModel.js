// Importamos la función que abre la conexión a MySQL
const conexion = require('../config/database');

// Busca un usuario que coincida con el correo y contraseña enviados
async function buscarUsuario(correo, password) {
    const db = await conexion(); // 1. Abrimos conexión con la base de datos

    // 2. Los signos '?' son marcadores seguros: mysql2 los reemplaza por los valores del arreglo (evita inyección SQL)
    const sql = 'SELECT id, nombre, correo FROM usuarios WHERE correo = ? AND password = ?';

    // 3. db.execute devuelve [filasEncontradas, infoColumnas]. Con [filas] nos quedamos solo con los resultados
    const [filas] = await db.execute(sql, [correo, password]);

    await db.end(); // 4. ¡VITAL! Cerramos la conexión para no saturar MySQL en XAMPP

    return filas[0]; // 5. Devolvemos el primer (y único) usuario encontrado, o undefined si no coincidió
}

module.exports = { buscarUsuario };