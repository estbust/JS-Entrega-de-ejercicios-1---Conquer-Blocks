const textoEntrada = document.getElementById('texto-entrada');
const contadorPalabras = document.getElementById('contador-palabras');
const contadorCaracteres = document.getElementById('contador-caracteres');

textoEntrada.addEventListener('input', () => {
    const texto = textoEntrada.value.trim();
    const palabras = texto === '' ? 0 : texto.split(/\s+/).length;
    const caracteres = texto.replace(/\s+/g, '').length;

    contadorPalabras.textContent = `${palabras}`;
    contadorCaracteres.textContent = `${caracteres}`;
});