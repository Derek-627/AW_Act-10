const guiasBase = [
    {
        id: 1,
        titulo: 'Cómo pasarte Ultrakill en brutal',
        juego: 'Ultrakill',
        genero: 'Acción',
        tipo: 'Guía',
        autor: 'creador1',
        imagen: 'images/ultrakill.jpg',
        resumen: 'Aprende a jugar y completa el juego en la dificultad más alta.',
        contenido: 'No te quedes quieto: el juego premia el movimiento constante. Cambia de arma seguido para subir el medidor de estilo, usa el puñetazo para devolver proyectiles y recupera vida con la sangre de los enemigos. En brutal cada error cuesta caro, así que practica cada nivel en dificultades más bajas antes de subir.'
    },
    {
        id: 2,
        titulo: 'Guía sobre movilidad en Brawlhalla',
        juego: 'Brawlhalla',
        genero: 'Lucha',
        tipo: 'Guía',
        autor: 'creador1',
        imagen: 'images/brawlhalla.avif',
        resumen: '¿Quieres moverte como un pro en Brawlhalla? Esta es tu guía.',
        contenido: 'La movilidad es lo que separa a un novato de un pro. Practica el esquive en el aire, la caída rápida y la cancelación de gravedad para moverte sin perder el control del escenario. Entrena en la sala de práctica hasta que los movimientos salgan solos.'
    },
    {
        id: 3,
        titulo: 'Prepárate para tu primera cacería',
        juego: 'Monster Hunter: World',
        genero: 'RPG',
        tipo: 'Guía',
        autor: 'creador1',
        imagen: 'images/monster-hunter-world.jpg',
        resumen: 'Todo lo que debes llevar antes de salir a cazar a tu primer monstruo.',
        contenido: 'Antes de salir a cazar, come en el comedor para ganar bonos, lleva pociones y afila tu arma. Usa los insectos guía para rastrear al monstruo y revisa sus puntos débiles para escoger bien tu equipo.'
    },
    {
        id: 4,
        titulo: 'Arma un equipo equilibrado en Pokémon Negro 2',
        juego: 'Pokémon Negro 2 / Blanco 2',
        genero: 'RPG',
        tipo: 'Guía',
        autor: 'creador1',
        imagen: 'images/pokemon-negro2.jpg',
        resumen: 'Cómo escoger a tu equipo para no sufrir en los gimnasios.',
        contenido: 'Revisa las debilidades de cada tipo y evita llevar seis Pokémon del mismo tipo. Sube el nivel de todo tu equipo por igual y lleva siempre pociones y revivir antes de cada gimnasio.'
    }
];

function obtenerPublicaciones() {
    const guardadas = JSON.parse(localStorage.getItem('publicaciones'));
    if (guardadas === null) {
        return [];
    }
    return guardadas;
}

function obtenerTodas() {
    const lista = [];
    guiasBase.forEach(guia => {
        lista.push(guia);
    });
    obtenerPublicaciones().forEach(publicacion => {
        lista.push(publicacion);
    });
    return lista;
}

function crearTarjetas(lista) {
    let datos = "";
    lista.forEach(guia => {
        datos += `
        <div class="col-12 col-sm-6 col-lg-4 col-xl-3 d-flex justify-content-center mb-4">
            <div class="card tarjeta w-100">
                <img src="${guia.imagen}" alt="${guia.titulo}" class="card-img-top tarjeta-imagen">
                <div class="card-body d-flex flex-column">
                    <span class="small text-secondary">${guia.tipo} · ${guia.genero}</span>
                    <h5 class="card-title">${guia.titulo}</h5>
                    <p class="card-text small resumen">${guia.resumen}</p>
                    <button type="button" onclick="verJuego(${guia.id})" class="btn boton-gris mt-auto">
                        Ver
                    </button>
                </div>
            </div>
        </div>
        `;
    });
    return datos;
}

function verJuego(id) {
    sessionStorage.setItem('juegoActual', id);
    window.location.href = 'juego.html';
}

function buscar(event) {
    if (event.key === 'Enter') {
        sessionStorage.setItem('busqueda', document.getElementById('busqueda').value);
        window.location.href = 'explorar.html';
    }
}
