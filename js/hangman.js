const wordList = [
    'PROGRAMACION', 'ALGORITMO', 'DESARROLLO', 'COMPUTADORA', 
    'INTERNET', 'VARIABLES', 'FUNCIONES', 'CODIGO', 
    'PROYECTO', 'APLICACION', 'ESCRITORIO', 'MOCHILA', 
    'VENTANA', 'TECLADO', 'RATON', 'ELECTRICO', 
    'JARDIN', 'PLAYA', 'UNIVERSO', 'TECNOLOGIA'
];
const maxAttempts = 7;
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

let selectedWord = '';
let guessedWord = [];
let attemptsLeft = maxAttempts;
let usedLetters = new Set();
let gameActive = true;

const wordDisplay = document.getElementById('word-display');
const attemptsCount = document.getElementById('attempts-count');
const messageArea = document.getElementById('message-area');
const alphabetButtonsContainer = document.getElementById('alphabet-buttons');
const canvas = document.getElementById('hangman-canvas');
let ctx = null; 
if (canvas) {
    ctx = canvas.getContext('2d');
}


function renderLetter(text) {
    const content = text === '_' ? ' ' : text; 
    const className = text === '_' ? 'hidden-letter' : 'correct-guess-letter';
    return `<span class="${className}">${content}</span>`;
}

function updateWordDisplay() {
    if (wordDisplay) {
        wordDisplay.innerHTML = guessedWord.map(renderLetter).join('');
    }
}

function drawHangman() {
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#444';
    ctx.lineWidth = 4;
    
    ctx.beginPath();
    ctx.moveTo(10, canvas.height - 10);
    ctx.lineTo(canvas.width - 10, canvas.height - 10);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(50, canvas.height - 10);
    ctx.lineTo(50, 20);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(48, 20);
    ctx.lineTo(200, 20);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(200, 20);
    ctx.lineTo(200, 50);
    ctx.stroke();

    ctx.lineWidth = 3;
    const failedAttempts = maxAttempts - attemptsLeft;

    if (failedAttempts >= 1) {
        ctx.beginPath();
        ctx.arc(200, 75, 25, 0, Math.PI * 2, true); 
        ctx.stroke();
    }

    if (failedAttempts >= 2) {
        ctx.beginPath();
        ctx.moveTo(200, 100);
        ctx.lineTo(200, 200);
        ctx.stroke();
    }

    if (failedAttempts >= 3) {
        ctx.beginPath();
        ctx.moveTo(200, 200);
        ctx.lineTo(170, 250);
        ctx.stroke();
    }

    if (failedAttempts >= 4) {
        ctx.beginPath();
        ctx.moveTo(200, 200);
        ctx.lineTo(230, 250);
        ctx.stroke();
    }

    if (failedAttempts >= 5) {
        ctx.beginPath();
        ctx.moveTo(200, 120);
        ctx.lineTo(160, 160);
        ctx.stroke();
    }

    if (failedAttempts >= 6) {
        ctx.beginPath();
        ctx.moveTo(200, 120);
        ctx.lineTo(240, 160);
        ctx.stroke();
    }
}

window.handleGuess = function(letter, button) {
    if (!gameActive || usedLetters.has(letter)) {
        return;
    }

    usedLetters.add(letter);
    button.disabled = true;
    
    let found = false;
    let wordRevealed = selectedWord.split('');

    for (let i = 0; i < wordRevealed.length; i++) {
        if (wordRevealed[i] === letter) {
            guessedWord[i] = letter;
            found = true;
        }
    }

    if (found) {
        button.classList.add('bg-green-400', 'hover:bg-green-500');
        updateWordDisplay();
        checkWin();
    } else {
        button.classList.add('bg-red-400', 'hover:bg-red-500');
        attemptsLeft--;
        if (attemptsCount) {
            attemptsCount.textContent = attemptsLeft;
        }
        drawHangman();
        checkLoss();
    }
}

function createButtons() {
    if (!alphabetButtonsContainer) return;
    
    alphabetButtonsContainer.innerHTML = ''; 
    
    alphabet.split('').forEach(letter => {
        const button = document.createElement('button');
        button.textContent = letter;
        button.id = `btn-${letter}`;
        button.classList.add('letter-button');
        button.onclick = () => window.handleGuess(letter, button); 
        alphabetButtonsContainer.appendChild(button);
    });
}

function disableAllButtons() {
    alphabet.split('').forEach(letter => {
        const button = document.getElementById(`btn-${letter}`);
        if (button) {
            button.disabled = true;
            button.classList.remove('bg-yellow-300', 'bg-white', 'bg-green-400', 'bg-red-400', 'hover:bg-yellow-300', 'hover:bg-green-500', 'hover:bg-red-500');
            button.classList.add('bg-gray-300');
        }
    });
}

function checkWin() {
    if (!guessedWord.includes('_')) {
        gameActive = false;
        disableAllButtons();
        const attemptsUsed = maxAttempts - attemptsLeft;
        if (messageArea) {
            messageArea.textContent = `🎉 ¡FELICIDADES! ¡Adivinaste la palabra en ${attemptsUsed} intentos! 🎉`;
            messageArea.classList.add('text-green-700', 'bg-green-100');
            messageArea.classList.remove('text-red-700', 'bg-red-100');
        }
    }
}

function checkLoss() {
    if (attemptsLeft <= 0) {
        gameActive = false;
        disableAllButtons();
        drawHangman(); 
        
        if (wordDisplay) {
            wordDisplay.innerHTML = selectedWord.split('').map(letter => `<span class="text-red-700 mx-1 md:mx-2 text-2xl md:text-4xl font-mono font-bold tracking-widest">${letter}</span>`).join('');
        }

        if (messageArea) {
            messageArea.textContent = `💀 ¡Ahorcado! La palabra era: ${selectedWord}`;
            messageArea.classList.add('text-red-700', 'bg-red-100');
            messageArea.classList.remove('text-green-700', 'bg-green-100');
        }
    }
}

window.initGame = function() {
    const randomIndex = Math.floor(Math.random() * wordList.length);
    selectedWord = wordList[randomIndex];
    
    guessedWord = Array(selectedWord.length).fill('_'); 
    
    attemptsLeft = maxAttempts;
    usedLetters.clear();
    gameActive = true;
    
    if (attemptsCount) {
        attemptsCount.textContent = maxAttempts;
    }
    if (messageArea) {
        messageArea.textContent = '¡Adivina la palabra oculta!';
        messageArea.classList.remove('text-green-700', 'bg-green-100', 'text-red-700', 'bg-red-100');
    }
    
    updateWordDisplay();
    drawHangman();
    createButtons(); 
}

window.onload = window.initGame;