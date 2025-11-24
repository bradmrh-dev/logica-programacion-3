function NumeroFactorial() {
    let numero;

    // Bucle para que el usuario ingrese un número entero
    while (true) {
        numero = prompt("Ingresa un número para calcular el factorial:");

        // Convertir a número
        numero = Number(numero);

        // Validar si es un número entero
        if (!isNaN(numero) && Number.isInteger(numero) && numero >= 0) {
            break;
        } else {
            alert("Error: Debes ingresar un número entero válido.");
        }
    }

    return numero;
}

function calcularFactorial(n) {
    let resultado = 1;
    for (let i = 1; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}

// Acciones que se deben realizar
const numero = NumeroFactorial();
const factorial = calcularFactorial(numero);

// Mostrar resultado en consola
console.log(`El factorial de ${numero} es: ${factorial}`);

// Mostrar resultado en el DOM
document.body.innerHTML = `<h2>El factorial de ${numero} es: ${factorial}</h2>`;
