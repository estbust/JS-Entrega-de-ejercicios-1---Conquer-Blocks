const inputTexto = document.getElementById('input-texto');
const btnAgregar = document.getElementById('btn-agregar');
const miLista = document.getElementById('mi-lista');

btnAgregar.addEventListener('click', () => {
    const texto = inputTexto.value.trim();
    if (texto !== '') {
        const nuevoItem = document.createElement('li');
        nuevoItem.classList.add('item-lista');
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.classList.add('btn-eliminar');
        btnEliminar.addEventListener('click', () => {
            nuevoItem.remove();
        });
        nuevoItem.textContent = texto;
        nuevoItem.appendChild(btnEliminar);
        miLista.appendChild(nuevoItem);
        inputTexto.value = '';
    }
});

inputTexto.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        btnAgregar.click();
    }
});

