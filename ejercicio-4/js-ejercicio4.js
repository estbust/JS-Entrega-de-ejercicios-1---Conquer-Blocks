const buscadorInput = document.getElementById('buscador');
const listaResultados = document.getElementById('lista-resultados');

function buscarEnArray(query) {
    const datos = [
        'Luffy',
        'Zoro',
        'Nami',
        'Ussop',
        'Sanji',
        'Tony Tony Chopper',
        'Nico Robin',
        'Franky',
        'Brook',
        'Jinbe'
    ];

    return datos.filter(item => item.toLowerCase().includes(query));
}

buscadorInput.addEventListener('input', () => {
    const query = buscadorInput.value.trim().toLowerCase();
    listaResultados.innerHTML = '';

    if (query !== '') {
        const resultados = buscarEnArray(query);
        mostrarResultados(resultados);
    }
});

function mostrarResultados(resultados) {
    if (resultados.length === 0) {
        listaResultados.innerHTML = '<li>No se encontraron resultados</li>';
    } else {
        resultados.forEach(resultado => {
            const li = document.createElement('li');
            li.textContent = resultado;
            listaResultados.appendChild(li);
        });
    }
};