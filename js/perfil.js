const sesion = validarSesion();

function mostrarPerfil() {
    if (sesion === null) {
        return;
    }

    let rol = 'Jugador';
    let correo = 'Sin correo registrado';

    if (sesion.rol === 'creador') {
        rol = 'Creador de guías';
    }
    if (sesion.rol === 'invitado') {
        rol = 'Invitado';
    }

    obtenerUsuarios().forEach(u => {
        if (u.usuario === sesion.usuario) {
            correo = u.correo;
        }
    });

    const mias = [];
    obtenerPublicaciones().forEach(p => {
        if (p.autor === sesion.usuario) {
            mias.push(p);
        }
    });

    document.getElementById('nombrePerfil').innerHTML = sesion.usuario;
    document.getElementById('rolPerfil').innerHTML = rol;
    document.getElementById('correoPerfil').innerHTML = correo;
    document.getElementById('totalPublicaciones').innerHTML = mias.length;

    if (mias.length > 0) {
        document.getElementById('contenedorMias').innerHTML = crearTarjetas(mias);
    } else {
        document.getElementById('contenedorMias').innerHTML = '<p class="text-center mb-0">Todavía no tienes publicaciones.</p>';
    }
}

mostrarPerfil();
