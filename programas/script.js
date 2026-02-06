let numeroSecreto;
let intentosRestantes;
let numerosProbados = [];

const numeroInput = document.getElementById('numeroInput');
const adivinarBtn = document.getElementById('adivinarBtn');
const reiniciarBtn = document.getElementById('reiniciarBtn');
const mensaje = document.getElementById('mensaje');
const intentosSpan = document.getElementById('intentos');
const probadosSpan = document.getElementById('probados');

function iniciarJuego() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    intentosRestantes = 10;
    numerosProbados = [];
    numeroInput.value = '';
    mensaje.textContent = '';
    mensaje.className = 'mensaje';
    reiniciarBtn.classList.add('hidden');
    adivinarBtn.classList.remove('hidden');
    numeroInput.disabled = false;
    actualizarUI();
}

function actualizarUI() {
    intentosSpan.textContent = intentosRestantes;
    probadosSpan.textContent = numerosProbados.length > 0 ? numerosProbados.join(', ') : 'Ninguno';
}

function verificarIntento() {
    const numero = parseInt(numeroInput.value);
    
    if (isNaN(numero) || numero < 1 || numero > 100) {
        mensaje.textContent = 'Por favor ingresa un número válido entre 1 y 100';
        mensaje.className = 'mensaje incorrecto';
        return;
    }

    if (numerosProbados.includes(numero)) {
        mensaje.textContent = 'Ya probaste este número. Intenta con otro.';
        mensaje.className = 'mensaje incorrecto';
        return;
    }

    numerosProbados.push(numero);
    intentosRestantes--;

    if (numero === numeroSecreto) {
        mensaje.textContent = `¡Felicidades! ¡Adivinaste el número ${numeroSecreto}!`;
        mensaje.className = 'mensaje correcto';
        terminarJuego();
    } else if (numero < numeroSecreto) {
        mensaje.textContent = `El número es mayor a ${numero}`;
        mensaje.className = 'mensaje incorrecto';
    } else {
        mensaje.textContent = `El número es menor a ${numero}`;
        mensaje.className = 'mensaje incorrecto';
    }

    actualizarUI();

    if (intentosRestantes === 0 && numero !== numeroSecreto) {
        mensaje.textContent = `¡Game Over! El número era ${numeroSecreto}.`;
        mensaje.className = 'mensaje incorrecto';
        terminarJuego();
    }

    numeroInput.value = '';
}

function terminarJuego() {
    numeroInput.disabled = true;
    adivinarBtn.classList.add('hidden');
    reiniciarBtn.classList.remove('hidden');
}

adivinarBtn.addEventListener('click', verificarIntento);
numeroInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') verificarIntento();
});
reiniciarBtn.addEventListener('click', iniciarJuego);

iniciarJuego();
