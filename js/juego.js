validarSesion();

function mostrarJuego() {
    const todas = obtenerTodas();
    const id = Number(sessionStorage.getItem('juegoActual'));
    let guia = todas[0];

    todas.forEach(item => {
        if (item.id === id) {
            guia = item;
        }
    });

    document.getElementById('nombreJuego').innerHTML = guia.juego;
    document.getElementById('imagenJuego').src = guia.imagen;
    document.getElementById('tituloGuia').innerHTML = guia.titulo;
    document.getElementById('etiquetas').innerHTML = `${guia.tipo} · ${guia.genero} · por ${guia.autor}`;
    document.getElementById('imagenGuia').src = guia.imagen;
    document.getElementById('contenidoGuia').innerHTML = guia.contenido;
}

mostrarJuego();
