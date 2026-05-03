const longitudInput = document.getElementById('longitud');
const btnGenerar = document.getElementById('btn-generar');
const resultado = document.getElementById('resultado');
const error = document.getElementById('error');

btnGenerar.addEventListener('click', () => {
    const longitud = parseInt(longitudInput.value);

    if (isNaN(longitud) || longitud < 4) {
        error.textContent = 'Por favor, ingresa un número válido (mínimo 4).';
        resultado.textContent = '';
        return;
    }

    error.textContent = '';
    resultado.textContent = generarContraseña(longitud);
});

function generarContraseña(longitud) {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-+';
    let contraseña = '';
    for (let i = 0; i < longitud; i++) {
        contraseña += caracteres[Math.floor(Math.random() * caracteres.length)];
    }
    return contraseña;
};