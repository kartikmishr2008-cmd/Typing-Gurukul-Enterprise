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
    isTyping: false,
    timeLeft: 60,
    timer: null,
    testMode: 'time' // time, custom, etc.
};

// DOM Elements
const textDisplay = document.getElementById('textDisplay');
const typingInput = document.getElementById('typingInput');
const typingArea = document.querySelector('.typing-area');
const startOverlay = document.getElementById('startOverlay');
const xpBar = document.getElementById('xpBar');
const levelDisplay = document.getElementById('levelDisplay');
const xpDisplay = document.getElementById('xpDisplay');
const wpmDisplay = document.getElementById('wpmDisplay');
const timeDisplay = document.getElementById('timeDisplay');
const accuracyDisplay = document.getElementById('accuracyDisplay');

// Sample Text (will be replaced by dynamic levels later)
const sampleText = "next well great could all come their children first ever her order want product take few people no some since him like this plain red when girl group over on in mile class at but area how which got north any need day measure of so to an place south two between look ready know wind piece these usual new about car those often go both ship until me world always the one them by can direct for white our black think example other with its then do real high into good and not have who as numeral care letter ease above fire mark whole your list happen work question book time his after top will give problem rock also get now song life paper large told short pose us family pass would say feel music only year make seem because bird even there open back begin enough from second or half leave knew walk we out talk than up she most hold complete what it be body that river king my door feet he a they just together dog use see hand you young soon though way if".split(' ');

function generateText(wordCount) {
    let result = [];
    for (let i = 0; i < wordCount; i++) {
        const randomWord = sampleText[Math.floor(Math.random() * sampleText.length)];
        result.push(randomWord);
    }
    return result.join(' ').split('');
}

let textArray = [];

// Initialize Game
function initGame() {
    textArray = generateText(100);
    renderText();
    typingInput.value = '';

    // Reset stats
    state.isTyping = false;
    state.totalTyped = 0;
    state.correctTyped = 0;
    state.wpm = 0;
    state.timeLeft = 60; // default

    updateStats();
    timeDisplay.innerText = `${state.timeLeft}s`;

    typingArea.classList.remove('active');

    // Event Listeners
    typingInput.addEventListener('input', handleTyping);

    // Focus handling
    document.addEventListener('keydown', () => {
        // Auto focus input when user starts typing
        if (document.activeElement !== typingInput) {
            typingInput.focus();
        }
    });
}

// Render the text to type
function renderText() {
    textDisplay.innerHTML = '';
    textArray.forEach((char, index) => {
        const charSpan = document.createElement('span');
        charSpan.textContent = char;
        if (index === 0) charSpan.classList.add('current');
        textDisplay.appendChild(charSpan);
    });
}

// Timer function
function startTimer() {
    if (state.timer) clearInterval(state.timer);

    state.timer = setInterval(() => {
        state.timeLeft--;
        timeDisplay.innerText = `${state.timeLeft}s`;

        // Dynamic WPM update during test
        const timeElapsed = (60 - state.timeLeft) / 60; // in minutes
        if (timeElapsed > 0) {
            const wordsTyped = (state.correctTyped / 5);
            state.wpm = Math.round(wordsTyped / timeElapsed) || 0;
            wpmDisplay.innerText = state.wpm;
        }

        if (state.timeLeft <= 0) {
            clearInterval(state.timer);
            completeLevel();
        }
    }, 1000);
}

// Handle Typing Logic
function handleTyping(e) {
    if (!state.isTyping) {
        state.isTyping = true;
        state.startTime = new Date();
        typingArea.classList.add('active');
        startTimer();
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
        } else if (typedChar === span.textContent) {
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
    if (state.timer) clearInterval(state.timer);

    // Calculate XP gained
    const xpGained = Math.round((state.wpm * 2) * (state.accuracy / 100));
    addXP(xpGained);

    // Update global dashboard stats
    totalTests++;
    totalWpmSum += state.wpm;
    totalAccuracySum += state.accuracy;
    if (state.wpm > bestWpm) {
        bestWpm = state.wpm;
    }
    if (state.wpm > 30) {
        streak++;
    } else {
        streak = 0;
    }
    updateDashboardStats();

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

// Navigation Logic
document.addEventListener('DOMContentLoaded', () => {
    const navTabs = document.querySelectorAll('.nav-tab');
    const views = document.querySelectorAll('.view');

    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and views
            navTabs.forEach(t => t.classList.remove('active'));
            views.forEach(v => v.classList.remove('active'));

            // Add active class to clicked tab
            tab.classList.add('active');

            // Show corresponding view
            const targetId = tab.getAttribute('data-target');
            const targetView = document.getElementById(targetId);
            if (targetView) {
                targetView.classList.add('active');
            }
        });
    });

    // Module Expansion Logic
    const moduleHeaders = document.querySelectorAll('.module-header');
    moduleHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const moduleCard = header.parentElement;
            const icon = header.querySelector('.toggle-icon');

            moduleCard.classList.toggle('expanded');

            if (moduleCard.classList.contains('expanded')) {
                icon.classList.remove('fa-chevron-right');
                icon.classList.add('fa-chevron-down');
            } else {
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-right');
            }
        });
    });
});

// Start
// Wait for DOM to load before initializing game since elements are hidden
document.addEventListener('DOMContentLoaded', () => {
    // Only init if the elements actually exist (we are mocking some right now)
    if (document.getElementById('textDisplay')) {
        initGame();
    }
});

// Adding missing dashboard stat update logic to app.js
const dashAvgWpm = document.getElementById('dashAvgWpm');
const dashBestWpm = document.getElementById('dashBestWpm');
const dashAvgAccuracy = document.getElementById('dashAvgAccuracy');
const dashStreak = document.getElementById('dashStreak');

let totalTests = 0;
let bestWpm = 0;
let totalWpmSum = 0;
let totalAccuracySum = 0;
let streak = 0;

function updateDashboardStats() {
    if (totalTests === 0) return;

    const avgWpm = Math.round(totalWpmSum / totalTests);
    const avgAcc = Math.round(totalAccuracySum / totalTests);

    if (dashAvgWpm) dashAvgWpm.innerText = avgWpm;
    if (dashBestWpm) dashBestWpm.innerText = bestWpm;
    if (dashAvgAccuracy) dashAvgAccuracy.innerText = avgAcc + '%';
    if (dashStreak) dashStreak.innerText = streak;
}

// Also update leaderboard user row dynamically
const leaderboardWpm = document.getElementById('leaderboardWpm');
const leaderboardAcc = document.getElementById('leaderboardAcc');
const leaderboardLevel = document.getElementById('leaderboardLevel');

const oldUpdateDashboardStats = updateDashboardStats;
updateDashboardStats = function() {
    oldUpdateDashboardStats();
    if (leaderboardWpm) leaderboardWpm.innerText = bestWpm;
    if (leaderboardAcc) leaderboardAcc.innerText = (Math.round(totalAccuracySum / totalTests)) + '%';
    if (leaderboardLevel) leaderboardLevel.innerText = state.level;
};
