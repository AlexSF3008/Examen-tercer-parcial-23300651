// 1. AGARRAMOS LOS ELEMENTOS DEL HTML (index.html) POR SU ID
const formulario = document.getElementById('formLogin');
const mensaje = document.getElementById('mensaje');
const enlace = document.getElementById('enlaceCatalogo');

// Función auxiliar para mostrar alertas de Bootstrap (verde 'alert-success' o roja 'alert-danger')
function mostrarMensaje(texto, clase) {
    mensaje.textContent = texto; // Inserta el texto recibido del backend dentro del <div>
    mensaje.className = 'alert ' + clase; // Aplica el estilo de alerta de Bootstrap
}

// 2. ESCUCHAMOS EL EVENTO 'submit' CUANDO EL USUARIO PRESIONA EL BOTÓN DEL FORMULARIO
formulario.addEventListener('submit', async function (evento) {
    // Evita que el navegador recargue toda la página (comportamiento por defecto de los <form>)
    evento.preventDefault();

    // Leemos los valores escritos en las cajas de texto
    const correo = document.getElementById('correo').value;
    const password = document.getElementById('password').value;

    // 3. ENVIAMOS PETICIÓN POST A /login CON FETCH
    const respuesta = await fetch('/login', {
        method: 'POST', // Método HTTP requerido
        headers: { 'Content-Type': 'application/json' }, // Avisamos al servidor que enviamos JSON
        body: JSON.stringify({ correo: correo, password: password }) // Convertimos el objeto JS a texto JSON
    });

    // Convertimos la respuesta JSON del servidor a un objeto JavaScript usable
    const datos = await respuesta.json();

    // 4. VERIFICAMOS SI EL LOGIN FUE EXITOSO (respuesta.ok es true si el código HTTP fue 200-299)
    if (respuesta.ok) {
        mostrarMensaje(datos.mensaje + ': ' + datos.usuario.nombre, 'alert-success');
        enlace.classList.remove('d-none'); // Quitamos 'd-none' para mostrar el botón "Ir al catálogo" (sin redirección automática)
    } else {
        // Si el servidor devolvió 400 o 401, mostramos el mensaje de error y mantenemos oculto el enlace
        mostrarMensaje(datos.mensaje, 'alert-danger');
        enlace.classList.add('d-none');
    }
});