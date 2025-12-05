// Obtener elementos
const inputText = document.getElementById('inputText');
const clearBtn = document.getElementById('clearBtn');
const sendBtn = document.getElementById('sendBtn');
const bulbs = document.querySelectorAll('.bulb');

let navidadInterval = null;
let finalFlashInterval = null;

// APAGAR TODAS
function turnOffAll() {
    bulbs.forEach(b => {
        b.classList.remove('active');
        b.style.opacity = "0.3";
    });
}

// MODO NAVIDAD (todas parpadean aleatorio)
function startNavidad() {
    stopAllIntervals();

    navidadInterval = setInterval(() => {
        bulbs.forEach(bulb => {
            bulb.style.opacity = Math.random() > 0.5 ? "1" : "0.3";
        });
    }, 250);
}

// Detiene TODO lo que esté activo
function stopAllIntervals() {
    clearInterval(navidadInterval);
    clearInterval(finalFlashInterval);
}

// Parpadeo de UNA letra (normal)
function blinkSingle(bulb, duration = 300) {
    return new Promise(resolve => {
        bulb.style.opacity = "1";

        setTimeout(() => {
            bulb.style.opacity = "0.3";
            resolve();
        }, duration);
    });
}

// Parpadeo rápido (flash final)
async function flashMessageFast(letters, repeats = 3) {
    for (let i = 0; i < repeats; i++) {
        for (let char of letters) {
            const bulb = document.querySelector(`[data-letter="${char}"]`);
            if (bulb) {
                bulb.style.opacity = "1";
                await new Promise(r => setTimeout(r, 120));
                bulb.style.opacity = "0.3";
            }
        }
    }
}

// Animación principal
async function playMessage() {
    stopAllIntervals();   // detener navidad
    turnOffAll();         // apagar luces

    const text = inputText.value.toUpperCase();
    const lettersUsed = [];

    // Reproducción letra por letra
    for (let char of text) {

        if (char === " ") {
            turnOffAll();
            await new Promise(r => setTimeout(r, 300));
            continue;
        }

        const bulb = document.querySelector(`[data-letter="${char}"]`);
        if (bulb) {
            lettersUsed.push(char);
            await blinkSingle(bulb); // parpadeo de una letra
        }
    }

    // FLASH RAPIDO DEL MENSAJE ENTERO
    await flashMessageFast(lettersUsed);

    // Regresa al modo navidad
    startNavidad();
}

// Botón INICIAR MENSAJE
sendBtn.addEventListener('click', playMessage);

// Botón LIMPIAR
clearBtn.addEventListener('click', () => {
    stopAllIntervals();
    inputText.value = "";
    turnOffAll();
    startNavidad();
});

// Al cargar la página
window.addEventListener('load', () => {
    inputText.focus();
    startNavidad(); // empieza en modo navidad
});
