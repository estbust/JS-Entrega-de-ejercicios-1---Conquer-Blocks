const contador = document.getElementById('contador');
const btnIncrementar = document.getElementById('btn-incrementar');
const btnReiniciar = document.getElementById('btn-reiniciar');

let clics = 0;

btnIncrementar.addEventListener('click', () => {
    clics++;
    contador.innerHTML = clics;
});

btnReiniciar.addEventListener('click', () => {
    clics = 0;
    contador.innerHTML = clics;
});