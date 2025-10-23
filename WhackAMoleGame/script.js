// Get elements from HTML
const holes = document.querySelectorAll('.hole');
const moles = document.querySelectorAll('.mole'); // We'll add these dynamically
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const startButton = document.getElementById('start-button');
const gameOver = document.getElementById('game-over');
const finalScore = document.getElementById('final-score');
const restartButton = document.getElementById('restart-button');

let score = 0;
let timeLeft = 30;
let gameActive = false;
let moleInterval;

// Function to create moles (one per hole)
holes.forEach(hole => {
    const mole = document.createElement('div');
    mole.classList.add('mole');
    hole.appendChild(mole);
});

// Function to show a mole randomly
function showMole() {
    if (!gameActive) return;
    const randomHole = holes[Math.floor(Math.random() * holes.length)];
    const mole = randomHole.querySelector('.mole');
    mole.style.display = 'block';
    setTimeout(() => {
        mole.style.display = 'none';
    }, 1000); // Mole disappears after 1 second
}

// Function to start the game
function startGame() {
    score = 0;
    timeLeft = 30;
    gameActive = true;
    scoreDisplay.textContent = 'Score: 0';
    timerDisplay.textContent = 'Time: 30';
    gameOver.style.display = 'none';
    startButton.style.display = 'none';
    moleInterval = setInterval(showMole, 800); // Show mole every 0.8 seconds
    const timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = `Time: ${timeLeft}`;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            clearInterval(moleInterval);
            gameActive = false;
            finalScore.textContent = `Final Score: ${score}`;
            gameOver.style.display = 'block';
        }
    }, 1000);
}

// Function to whack a mole
holes.forEach(hole => {
    hole.addEventListener('click', () => {
        if (!gameActive) return;
        const mole = hole.querySelector('.mole');
        if (mole.style.display === 'block') {
            score++;
            scoreDisplay.textContent = `Score: ${score}`;
            mole.style.display = 'none';
        }
    });
});

// Event listeners for buttons
startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', () => {
    gameOver.style.display = 'none';
    startButton.style.display = 'block';
});