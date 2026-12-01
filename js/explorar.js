validarSesion();

const busquedaGuardada = sessionStorage.getItem('busqueda');
if (busquedaGuardada !== null) {
    document.getElementById('busqueda').value = busquedaGuardada;
    sessionStorage.removeItem('busqueda');
}

function filtrar() {
    const texto = document.getElementById('busqueda').value.toLowerCase();
    const genero = document.getElementById('genero').value;
    const tipo = document.getElementById('tipo').value;
    const contenedor = document.getElementById('contenedorGuias');
    const resultado = [];

    obtenerTodas().forEach(item => {
        const coincideTexto = item.titulo.toLowerCase().includes(texto) || item.juego.toLowerCase().includes(texto);
        const coincideGenero = genero === '' || item.genero === genero;
        const coincideTipo = tipo === '' || item.tipo === tipo;

        if (coincideTexto && coincideGenero && coincideTipo) {
            resultado.push(item);
        }
    });

    if (resultado.length === 0) {
        contenedor.innerHTML = '<p class="text-center">No se encontró nada con esos filtros.</p>';
    } else {
        contenedor.innerHTML = crearTarjetas(resultado);
    }
}

filtrar();
