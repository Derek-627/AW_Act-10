const sesion = validarSesion();

function mostrarInicio() {
    const todas = obtenerTodas();
    const guias = [];
    const anuncios = [];
    const publicaciones = [];

    todas.forEach(item => {
        if (item.tipo === 'Guía') {
            guias.push(item);
        }
        if (item.tipo === 'Anuncio') {
            anuncios.push(item);
        }
        if (item.tipo === 'Publicación') {
            publicaciones.push(item);
        }
    });

    if (sesion !== null) {
        document.getElementById('saludo').innerHTML = sesion.usuario;
    }

    if (anuncios.length > 0) {
        document.getElementById('aviso').innerHTML = anuncios[anuncios.length - 1].titulo;
    } else {
        document.getElementById('aviso').innerHTML = 'Todavía no hay avisos nuevos';
    }

    const destacadas = [];
    for (let i = 0; i < guias.length && i < 3; i++) {
        destacadas.push(guias[i]);
    }
    document.getElementById('contenedorDestacadas').innerHTML = crearTarjetas(destacadas);

    if (publicaciones.length > 0) {
        document.getElementById('contenedorPublicaciones').innerHTML = crearTarjetas(publicaciones);
    } else {
        document.getElementById('contenedorPublicaciones').innerHTML = '<p class="mb-0">Aún no hay publicaciones de la comunidad.</p>';
    }

    let novedades = "";
    for (let i = todas.length - 1; i >= 0 && i >= todas.length - 5; i--) {
        novedades += `<li class="mb-2"><a href="#" onclick="verJuego(${todas[i].id})" class="text-dark">${todas[i].titulo}</a></li>`;
    }
    document.getElementById('listaNovedades').innerHTML = novedades;
}

mostrarInicio();
