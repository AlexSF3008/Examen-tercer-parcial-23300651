// 1. AGARRAMOS LOS ELEMENTOS DEL HTML (catalogo.html) POR SU ID
const tabla = document.getElementById('tablaProductos');
const mensaje = document.getElementById('mensaje');
const enlaceLogin = document.getElementById('enlaceLogin');
const saludo = document.getElementById('saludo');
const btnLogout = document.getElementById('btnLogout');

// 2. PETICIÓN GET A /productos: El navegador envía automáticamente la cookie 'sesion.sid'
async function cargarProductos() {
    const respuesta = await fetch('/productos');
    const datos = await respuesta.json();

    // Si el servidor responde 401 ("Primero inicia sesión"), mostramos aviso y el botón manual hacia el login
    if (!respuesta.ok) {
        mensaje.innerHTML = '<div class="alert alert-danger">' + datos.mensaje + '</div>';
        enlaceLogin.classList.remove('d-none'); // Hacemos visible el enlace "Ir al login"
        btnLogout.classList.add('d-none'); // Ocultamos el botón "Cerrar sesión" porque no hay sesión activa
        return; // Detenemos la función para no intentar dibujar productos
    }

    // Si sí hay sesión válida (estatus 200), mostramos el nombre del usuario en la barra superior
    saludo.textContent = 'Usuario: ' + datos.usuario.nombre;

    // Recorremos el arreglo datos.productos con un ciclo for y agregamos una fila <tr> por cada producto
    for (let i = 0; i < datos.productos.length; i++) {
        const p = datos.productos[i];
        tabla.innerHTML += '<tr>' +
            '<td>' + p.id + '</td>' +
            '<td><img src="../Imagenes/' + p.imagen + '" width="100" alt="' + p.nombre + '"></td>' +
            '<td>' + p.nombre + '</td>' +
            '<td>$' + p.precio + '</td>' +
            '<td>' + p.descripcion + '</td>' +
            '</tr>';
    }
}

// 3. PETICIÓN POST A /logout CUANDO EL USUARIO DA CLIC EN "Cerrar sesión"
btnLogout.addEventListener('click', async function () {
    const respuesta = await fetch('/logout', { method: 'POST' });
    const datos = await respuesta.json();

    if (respuesta.ok) {
        tabla.innerHTML = '';      // Limpiamos todas las filas de la tabla en pantalla
        saludo.textContent = '';   // Borramos el nombre del usuario de la barra superior
        btnLogout.classList.add('d-none'); // Ocultamos el botón de cerrar sesión
        mensaje.innerHTML = '<div class="alert alert-success">' + datos.mensaje + '</div>';
        enlaceLogin.classList.remove('d-none'); // Mostramos el botón manual para volver al login
    } else {
        mensaje.innerHTML = '<div class="alert alert-danger">' + datos.mensaje + '</div>';
    }
});

// 4. EJECUCIÓN INICIAL: Apenas abre catalogo.html, intenta cargar los productos
cargarProductos();