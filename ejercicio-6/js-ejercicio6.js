const display = document.getElementById('display');
const btnIniciar = document.getElementById('btn-iniciar');
const btnPausar = document.getElementById('btn-pausar');
const btnReiniciar = document.getElementById('btn-reiniciar');
let tiempo = 0;
let intervalo;

function actualizarDisplay() {
    const horas = Math.floor(tiempo / 3600).toString().padStart(2, '0');
    const minutos = (Math.floor(tiempo / 60) % 60).toString().padStart(2, '0');
    const segundos = (tiempo % 60).toString().padStart(2, '0');
    display.textContent = `${horas}:${minutos}:${segundos}`;
}

btnIniciar.addEventListener('click', () => {
    if (!intervalo) {
        intervalo = setInterval(() => {
            tiempo++;
            actualizarDisplay();
        }, 1000);
    }
});

btnPausar.addEventListener('click', () => {
    clearInterval(intervalo);
    intervalo = null;
});

btnReiniciar.addEventListener('click', () => {
    clearInterval(intervalo);
    intervalo = null;
    tiempo = 0;
    actualizarDisplay();
});