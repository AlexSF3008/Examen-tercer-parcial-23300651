// Importamos el modelo que consulta la tabla usuarios
const usuarioModel = require('../models/usuarioModel');

// Controlador para POST /login
async function login(req, res) {
    try {
        // 1. Extraemos correo y password del cuerpo JSON que envió login.js
        const { correo, password } = req.body;

        // 2. Validación: verificamos que existan y que quitando espacios con .trim() no queden vacíos
        if (!correo || !password || !correo.trim() || !password.trim()) {
            return res.status(400).json({ mensaje: 'Correo y contraseña son requeridos' });
        }

        // 3. Llamamos al Modelo para verificar si el usuario existe en la base de datos
        const usuarioDB = await usuarioModel.buscarUsuario(correo.trim(), password.trim());

        // 4. Si no hubo coincidencia, respondemos con estatus 401 (No autorizado) y la clave "mensaje"
        if (!usuarioDB) {
            return res.status(401).json({ mensaje: 'Correo o contraseña incorrectos' });
        }

        // 5. ¡ÉXITO! Aquí nace la sesión: guardamos { id, nombre, correo } en req.session.usuario (sin password).
        // Al asignar datos aquí, express-session crea automáticamente la cookie 'sesion.sid' en el navegador.
        req.session.usuario = {
            id: usuarioDB.id,
            nombre: usuarioDB.nombre,
            correo: usuarioDB.correo
        };

        // 6. Respondemos con estatus 200 (por defecto) y el JSON con "mensaje" (sin redirigir automáticamente)
        res.json({ mensaje: 'Inicio de sesión exitoso', usuario: req.session.usuario });

    } catch (error) {
        console.log('Error en login:', error); // Imprime el error técnico en la terminal para depurar
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
}

// Controlador para POST /logout
function logout(req, res) {
    // 1. destroy() elimina los datos de la sesión en la memoria del servidor
    req.session.destroy(function (error) {
        if (error) {
            return res.status(500).json({ mensaje: 'Error al cerrar sesión' });
        }
        // 2. Borramos la cookie del navegador usando exactamente las opciones que pidió la maestra
        res.clearCookie('sesion.sid', { path: '/', sameSite: 'lax', secure: false });

        // 3. Confirmamos al Frontend que la sesión ya se cerró
        res.json({ mensaje: 'Sesión cerrada exitosamente' });
    });
}

module.exports = { login, logout };