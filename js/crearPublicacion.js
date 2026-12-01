const sesion = validarSesion();
const tipos = ['Guía', 'Publicación', 'Anuncio'];
let tipoSeleccionado = 'Guía';

if (sesion !== null && sesion.rol !== 'creador') {
    document.getElementById('formularioPublicacion').innerHTML = `
        <h1 class="fs-3 text-center mb-3">Crear publicación</h1>
        <p class="text-center">Solo las cuentas de creador pueden publicar.</p>
        <div class="text-center">
            <a href="registro.html" class="btn boton-gris">Crear cuenta de creador</a>
        </div>
    `;
}

function elegirTipo(indice) {
    tipoSeleccionado = tipos[indice];
    for (let i = 0; i < tipos.length; i++) {
        const boton = document.getElementById('tipo' + i);
        if (i === indice) {
            boton.className = 'btn boton-gris tipo-activo';
        } else {
            boton.className = 'btn boton-gris';
        }
    }
}

function agregarEmoji() {
    document.getElementById('texto').value += ' 😊';
}

function publicar() {
    const titulo = document.getElementById('titulo').value.trim();
    const genero = document.getElementById('genero').value;
    const texto = document.getElementById('texto').value.trim();
    const mensaje = document.getElementById('mensaje');

    if (titulo === '' || texto === '') {
        mensaje.innerHTML = 'Escribe un título y el texto de la publicación';
        return;
    }

    const publicaciones = obtenerPublicaciones();
    const nueva = {
        id: 100 + publicaciones.length + 1,
        titulo: titulo,
        juego: 'Comunidad',
        genero: genero,
        tipo: tipoSeleccionado,
        autor: sesion.usuario,
        imagen: 'images/logo.png',
        resumen: texto,
        contenido: texto
    };

    publicaciones.push(nueva);
    localStorage.setItem('publicaciones', JSON.stringify(publicaciones));
    window.location.href = 'perfil.html';
}
