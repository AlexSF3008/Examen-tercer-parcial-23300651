// Importamos el modelo que consulta la tabla productos
const productoModel = require('../models/productoModel');

// Controlador para GET /productos
async function listarProductos(req, res) {
    try {
        // 1. CANDADO DE SESIÓN (Directo en el controlador, sin middleware propio):
        // Si el usuario no ha iniciado sesión, req.session.usuario será undefined y respondemos 401
        if (!req.session.usuario) {
            return res.status(401).json({ mensaje: 'Primero inicia sesión' });
        }

        // 2. Si sí tiene sesión activa, le pedimos la lista de productos al Modelo
        const productos = await productoModel.obtenerProductos();

        // 3. Enviamos al Frontend los datos del usuario logueado y el arreglo de productos
        res.json({ usuario: req.session.usuario, productos: productos });

    } catch (error) {
        console.log('Error al listar productos:', error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
}

module.exports = { listarProductos };