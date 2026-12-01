const usuarios = [
    { usuario: 'jugador1', correo: 'jugador@guias.com', contrasena: '123', rol: 'usuario' },
    { usuario: 'creador1', correo: 'creador@guias.com', contrasena: '123', rol: 'creador' }
];

function obtenerUsuarios() {
    const guardados = JSON.parse(localStorage.getItem('usuariosGuias'));
    if (guardados === null) {
        localStorage.setItem('usuariosGuias', JSON.stringify(usuarios));
        return usuarios;
    }
    return guardados;
}

function obtenerSesion() {
    return JSON.parse(sessionStorage.getItem('sesionActual'));
}

function guardarSesion(datos) {
    const sesion = { usuario: datos.usuario, rol: datos.rol };
    sessionStorage.setItem('sesionActual', JSON.stringify(sesion));
}

function validarSesion() {
    const sesion = obtenerSesion();
    if (sesion === null) {
        window.location.href = 'index.html';
    }
    return sesion;
}

function iniciarSesion(event) {
    event.preventDefault();
    const dato = document.getElementById('loginUsuario').value.trim();
    const contrasena = document.getElementById('loginContrasena').value;
    const mensaje = document.getElementById('mensajeLogin');
    const lista = obtenerUsuarios();
    let encontrado = null;

    lista.forEach(u => {
        if ((u.usuario === dato || u.correo === dato) && u.contrasena === contrasena) {
            encontrado = u;
        }
    });

    if (encontrado === null) {
        mensaje.innerHTML = 'Usuario o contraseña incorrectos';
        return;
    }

    guardarSesion(encontrado);
    window.location.href = 'inicio.html';
}

function registrarUsuario(event) {
    event.preventDefault();
    const usuario = document.getElementById('regUsuario').value.trim();
    const correo = document.getElementById('regCorreo').value.trim();
    const contrasena = document.getElementById('regContrasena').value;
    const confirmar = document.getElementById('regConfirmar').value;
    const rol = document.getElementById('regRol').value;
    const mensaje = document.getElementById('mensajeRegistro');

    if (contrasena !== confirmar) {
        mensaje.innerHTML = 'Las contraseñas no coinciden';
        return;
    }

    const lista = obtenerUsuarios();
    let repetido = false;

    lista.forEach(u => {
        if (u.usuario === usuario || u.correo === correo) {
            repetido = true;
        }
    });

    if (repetido) {
        mensaje.innerHTML = 'Ese usuario o correo ya está registrado';
        return;
    }

    const nuevoUsuario = {
        usuario: usuario,
        correo: correo,
        contrasena: contrasena,
        rol: rol
    };

    lista.push(nuevoUsuario);
    localStorage.setItem('usuariosGuias', JSON.stringify(lista));
    guardarSesion(nuevoUsuario);
    window.location.href = 'inicio.html';
}

function entrarComoInvitado() {
    guardarSesion({ usuario: 'Invitado', rol: 'invitado' });
    window.location.href = 'inicio.html';
}

function cerrarSesion() {
    sessionStorage.removeItem('sesionActual');
    window.location.href = 'index.html';
}
