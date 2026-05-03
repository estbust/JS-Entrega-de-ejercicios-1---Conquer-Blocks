const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const btnSumar = document.getElementById('btn-sumar');
const btnRestar = document.getElementById('btn-restar');
const btnMultiplicar = document.getElementById('btn-multiplicar');
const btnDividir = document.getElementById('btn-dividir');
const resultadoDiv = document.getElementById('resultado');

function obtenerNumeros() {
    const num1 = parseFloat(num1Input.value);
    const num2 = parseFloat(num2Input.value);
    return { num1, num2 };
}

function realizarOperacion (tipoOperacion) {
    const { num1, num2 } = obtenerNumeros();
    if (!isNaN(num1) && !isNaN(num2)) {
        let resultado;
        switch (tipoOperacion) {
            case 'sumar':
                resultado = num1 + num2;
                break;
            case 'restar':
                resultado = num1 - num2;
                break;
            case 'multiplicar':
                resultado = num1 * num2;
                break;
            case 'dividir':
                if (num2 !== 0) {
                    resultado = num1 / num2;
                } else {
                    resultadoDiv.textContent = 'No se puede dividir por cero.';
                    return;
                }
                break;
        }
        resultadoDiv.textContent = `Resultado: ${resultado}`;
    } else {
        resultadoDiv.textContent = 'Por favor, ingresa números válidos.';
    }
}

btnSumar.addEventListener('click', () => realizarOperacion('sumar'));
btnRestar.addEventListener('click', () => realizarOperacion('restar'));
btnMultiplicar.addEventListener('click', () => realizarOperacion('multiplicar'));
btnDividir.addEventListener('click', () => realizarOperacion('dividir'));