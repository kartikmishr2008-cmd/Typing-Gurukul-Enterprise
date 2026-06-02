// Game State
const state = {
    level: 1,
    xp: 0,
    xpToNextLevel: 100,
    wpm: 0,
    accuracy: 100,
    totalTyped: 0,
    correctTyped: 0,
    startTime: null,
    isTyping: false
};

// DOM Elements
const textDisplay = document.getElementById('textDisplay');
const typingInput = document.getElementById('typingInput');
const xpBar = document.getElementById('xpBar');
const levelDisplay = document.getElementById('levelDisplay');
const xpDisplay = document.getElementById('xpDisplay');
const wpmDisplay = document.getElementById('wpmDisplay');
const accuracyDisplay = document.getElementById('accuracyDisplay');

// Sample Text (will be replaced by dynamic levels later)
const sampleText = "The quick brown fox jumps over the lazy dog. Programming is the art of algorithm design and the craft of debugging errant code.";
let textArray = [];

// Initialize Game
function initGame() {
    textArray = sampleText.split('');
    renderText();
    typingInput.value = '';

    // Event Listeners
    typingInput.addEventListener('input', handleTyping);
}

// Render the text to type
function renderText() {
    textDisplay.innerHTML = '';
    textArray.forEach((char, index) => {
        const charSpan = document.createElement('span');
        charSpan.innerText = char;
        if (index === 0) charSpan.classList.add('current');
        textDisplay.appendChild(charSpan);
    });
}

// Handle Typing Logic
function handleTyping(e) {
    if (!state.isTyping) {
        state.isTyping = true;
        state.startTime = new Date();
    }

    const typedCharacters = typingInput.value.split('');
    const charSpans = textDisplay.querySelectorAll('span');

    let correctCount = 0;

    charSpans.forEach((span, index) => {
        const typedChar = typedCharacters[index];

        // Reset classes
        span.classList.remove('correct', 'incorrect', 'current');

        if (typedChar == null) {
            // Not typed yet
            if (index === typedCharacters.length) {
                span.classList.add('current');
            }
        } else if (typedChar === span.innerText) {
            // Typed correctly
            span.classList.add('correct');
            correctCount++;
        } else {
            // Typed incorrectly
            span.classList.add('incorrect');
        }
    });

    // Update Stats
    state.totalTyped = typedCharacters.length;
    state.correctTyped = correctCount;
    updateStats();

    // Check completion
    if (typedCharacters.length === textArray.length) {
        completeLevel();
    }
}

// Update UI Stats
function updateStats() {
    // Accuracy
    if (state.totalTyped > 0) {
        state.accuracy = Math.round((state.correctTyped / state.totalTyped) * 100);
    }
    accuracyDisplay.innerText = `${state.accuracy}%`;

    // WPM
    if (state.isTyping) {
        const timeElapsed = (new Date() - state.startTime) / 1000 / 60; // in minutes
        // (characters / 5) = words
        const wordsTyped = (state.correctTyped / 5);
        state.wpm = Math.round(wordsTyped / timeElapsed) || 0;
        wpmDisplay.innerText = state.wpm;
    }
}

// Level Completion Logic
function completeLevel() {
    state.isTyping = false;
    typingInput.disabled = true;

    // Calculate XP gained
    const xpGained = Math.round((state.wpm * 2) * (state.accuracy / 100));
    addXP(xpGained);

    // Reset for next round (placeholder logic)
    setTimeout(() => {
        typingInput.disabled = false;
        state.startTime = null;
        initGame();
    }, 2000);
}

// XP and Leveling System
function addXP(amount) {
    state.xp += amount;

    if (state.xp >= state.xpToNextLevel) {
        levelUp();
    }

    updateXPUI();
}

function levelUp() {
    state.level++;
    state.xp -= state.xpToNextLevel;
    state.xpToNextLevel = Math.round(state.xpToNextLevel * 1.5); // Increase requirement

    levelDisplay.innerText = state.level;

    // Add visual flair for leveling up
    levelDisplay.style.color = 'var(--neon-pink)';
    setTimeout(() => {
        levelDisplay.style.color = 'var(--neon-green)';
    }, 1000);
}

function updateXPUI() {
    xpDisplay.innerText = state.xp;
    const progressPercent = (state.xp / state.xpToNextLevel) * 100;
    xpBar.style.width = `${progressPercent}%`;
}

// Start
initGame();
