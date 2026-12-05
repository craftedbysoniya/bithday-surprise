
// ELEMENTS

const countdown = document.getElementById("countdown");
const birthdayPage = document.getElementById("birthdayPage");
const countNumber = countdown.querySelector(".count-number");

const cakeSection = document.getElementById("cakeSection");
const cake = document.getElementById("cake");

const message = document.getElementById("message");
const enterButton = document.getElementById("enterButton");

const effects = document.getElementById("effects");


// COUNTDOWN: 3, 2, 1

const numbers = ["3", "2", "1"];
let index = 0;

function showCountdown() {

    countNumber.textContent = numbers[index];

    // Restart animation for every number
    countNumber.style.animation = "none";
    void countNumber.offsetWidth;
    countNumber.style.animation = "slideIn 0.9s ease";

    index++;

    if (index < numbers.length) {
        setTimeout(showCountdown, 1000);
    } else {
        setTimeout(() => {
            countdown.style.display = "none";
            birthdayPage.style.display = "flex";
        }, 1000);
    }
}

showCountdown();


// CAKE CLICK: SHOW BIRTHDAY WISHES

let surpriseOpened = false;

cake.addEventListener("click", () => {

    if (surpriseOpened) return;

    surpriseOpened = true;

    // Hide cake screen
    cakeSection.style.display = "none";

    // Show birthday wishes
    message.classList.add("show");

    // Start birthday effects
    startHearts();
    startConfetti();
});


// FLOATING HEARTS

let heartInterval = null;

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.textContent = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (18 + Math.random() * 22) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    effects.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

function startHearts() {

    if (heartInterval) return;

    // Create some hearts immediately
    for (let i = 0; i < 8; i++) {
        setTimeout(createHeart, i * 250);
    }

    heartInterval = setInterval(createHeart, 600);
}


// FALLING CONFETTI

const colors = [
    "#ff4d91",
    "#ffd166",
    "#06d6a0",
    "#7b61ff",
    "#00c2ff",
    "#ff8c42"
];

let confettiInterval = null;

function createConfetti() {

    const piece = document.createElement("div");

    piece.className = "confetti";

    piece.style.left = Math.random() * 100 + "vw";

    piece.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDuration =
        (4 + Math.random() * 5) + "s";

    effects.appendChild(piece);

    setTimeout(() => {
        piece.remove();
    }, 10000);
}

function startConfetti() {

    if (confettiInterval) return;

    // Initial burst of confetti
    for (let i = 0; i < 45; i++) {
        setTimeout(createConfetti, i * 70);
    }

    confettiInterval = setInterval(createConfetti, 180);
}


// ENTER BUTTON - CONNECT TO PAGE 2

enterButton.addEventListener("click", () => {

    window.location.href = "page2.html";

});
