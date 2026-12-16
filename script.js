
// Get HTML elements
const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const statusText = document.getElementById("status");
const progressBar = document.getElementById("progressBar");

const characterFace = document.getElementById("characterFace");
const characterName = document.getElementById("characterName");
const characterMessage = document.getElementById("characterMessage");

// Timer variables
let totalSeconds = 25 * 60;
let remainingSeconds = totalSeconds;
let timerInterval = null;
let currentMode = "Focus";
let isRunning = false;

// Saved study statistics
let stats = JSON.parse(localStorage.getItem("btsStudyStats")) || {
    sessions: 0,
    minutes: 0,
    streak: 0,
    lastDate: ""
};

// BTS-inspired avatar symbols
const members = {
    "RM": ["🐨", "Let's focus together, ARMY! 💜"],
    "Jin": ["🦙", "You are doing worldwide amazing! ✨"],
    "SUGA": ["🐱", "Take it easy, but keep going! 🎧"],
    "j-hope": ["🐿️", "Spread positivity and study hard! ☀️"],
    "Jimin": ["🐥", "You can do anything! 💛"],
    "V": ["🐻", "Enjoy every little moment! 🌸"],
    "Jung Kook": ["🐰", "Never give up on your dreams! ⭐"]
};

// Update timer on screen
function updateTimer() {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    const progress =
        ((totalSeconds - remainingSeconds) / totalSeconds) * 100;

    progressBar.style.width = progress + "%";
}

// Start timer
function startTimer() {
    if (isRunning) return;

    isRunning = true;
    statusText.textContent = "You're doing great! Keep going 💜";

    timerInterval = setInterval(() => {
        remainingSeconds--;

        updateTimer();

        if (remainingSeconds <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            isRunning = false;

            if (currentMode === "Focus") {
                completeSession();
            } else {
                statusText.textContent = "Break completed! Time to shine! ✨";
            }
        }
    }, 1000);
}

// Pause timer
function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    isRunning = false;
    statusText.textContent = "Timer paused. Take a breath! 💜";
}

// Reset timer
function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    isRunning = false;

    remainingSeconds = totalSeconds;

    updateTimer();
    statusText.textContent = "Ready when you are, ARMY! 💜";
}

// Change timer mode
document.querySelectorAll(".mode").forEach(button => {
    button.addEventListener("click", () => {
        clearInterval(timerInterval);
        timerInterval = null;
        isRunning = false;

        document.querySelectorAll(".mode").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const minutes = Number(button.dataset.time);

        currentMode = button.dataset.mode;
        totalSeconds = minutes * 60;
        remainingSeconds = totalSeconds;

        updateTimer();

        statusText.textContent =
            currentMode === "Focus"
                ? "Ready to study? Let's go! 💜"
                : "Enjoy your little break! ☕";
    });
});

// Select a BTS member
document.querySelectorAll(".member").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".member").forEach(member => {
            member.classList.remove("active");
        });

        button.classList.add("active");

        const name = button.dataset.name;
        const [emoji, message] = members[name];

        characterFace.textContent = emoji;
        characterName.textContent = name + " is studying with you!";
        characterMessage.textContent = message;
    });
});

// Complete a focus session
function completeSession() {
    stats.sessions++;
    stats.minutes += totalSeconds / 60;

    const today = new Date().toLocaleDateString("en-CA");

    if (stats.lastDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);

        const yesterdayString =
            yesterday.toLocaleDateString("en-CA");

        stats.streak =
            stats.lastDate === yesterdayString
                ? stats.streak + 1
                : 1;

        stats.lastDate = today;
    }

    saveStats();
    updateStats();

    statusText.textContent =
        "Amazing! You completed a study session! 💜🎉";

    characterMessage.textContent =
        "I'm so proud of you, ARMY! Keep shining! 🌟";

    alert("🎉 Congratulations ARMY! Study session completed!");
}

// Save progress
function saveStats() {
    localStorage.setItem("btsStudyStats", JSON.stringify(stats));
}

// Display statistics
function updateStats() {
    document.getElementById("sessions").textContent =
        stats.sessions;

    document.getElementById("minutes").textContent =
        stats.minutes;

    document.getElementById("streak").textContent =
        stats.streak;
}

// Motivational quotes
const quotes = [
    "Believe in yourself. You are doing amazing! 💜",
    "One step at a time. You can do it! 🌸",
    "Your dreams are waiting for your hard work! ✨",
    "Keep going, ARMY! Your future self will thank you! 💜",
    "Small progress is still progress! 🌷",
    "Don't give up. You're stronger than you think! ⭐"
];

document.getElementById("quoteBtn").addEventListener("click", () => {
    const randomQuote =
        quotes[Math.floor(Math.random() * quotes.length)];

    document.getElementById("quoteText").textContent =
        randomQuote;
});

// Connect timer buttons
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// Load saved statistics
updateStats();
updateTimer();
