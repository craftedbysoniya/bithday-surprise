
// =====================================
// PAGE SECTION CONTROL
// =====================================

const sections = [
    "musicSection",
    "storySection",
    "constellationSection",
    "giftsSection",
    "birthdayMessageSection",
    "heartGameSection"
];

function showSection(id) {

    sections.forEach(sectionId => {
        document.getElementById(sectionId).classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

// Start with Music Player
showSection("musicSection");


// =====================================
// MUSIC PLAYER
// =====================================

const song = document.getElementById("birthdaySong");

const playPause = document.getElementById("playPause");
const progressBar = document.getElementById("progressBar");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const albumDisc = document.getElementById("albumDisc");
const equalizer = document.getElementById("equalizer");


function formatTime(seconds) {

    if (!Number.isFinite(seconds)) {
        return "0:00";
    }

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs.toString().padStart(2, "0")}`;
}


// Play and Pause
playPause.addEventListener("click", async () => {

    if (song.paused) {

        try {
            await song.play();
        } catch (error) {
            alert("Song play aagala. Audio file check pannunga.");
        }

    } else {

        song.pause();

    }

});


// When song starts
song.addEventListener("play", () => {

    playPause.textContent = "❚❚";

    albumDisc.classList.add("playing");

    equalizer.classList.add("playing");

});


// When song pauses
song.addEventListener("pause", () => {

    playPause.textContent = "▶";

    albumDisc.classList.remove("playing");

    equalizer.classList.remove("playing");

});


// Song duration
song.addEventListener("loadedmetadata", () => {

    duration.textContent = formatTime(song.duration);

});


// Song progress
song.addEventListener("timeupdate", () => {

    currentTime.textContent = formatTime(song.currentTime);

    if (song.duration) {

        progressBar.value =
            (song.currentTime / song.duration) * 100;

    }

});


// Move song using progress bar
progressBar.addEventListener("input", () => {

    if (song.duration) {

        song.currentTime =
            (progressBar.value / 100) * song.duration;

    }

});


// Previous button - restart current song
document.getElementById("previousSong").addEventListener("click", () => {

    song.currentTime = 0;

});


// Next button - restart current song
document.getElementById("nextSong").addEventListener("click", () => {

    song.currentTime = 0;

});


// Continue to Our Story
document.getElementById("continueToStory").addEventListener("click", () => {

    song.pause();

    showSection("storySection");

});


// =====================================
// OUR STORY
// =====================================

const timelineCards = document.querySelectorAll(".timeline-card");

timelineCards.forEach(card => {

    card.addEventListener("click", () => {

        card.classList.toggle("revealed");

    });

});


// Continue to constellation
document.getElementById("continueToConstellation").addEventListener("click", () => {

    showSection("constellationSection");

});


// =====================================
// OUR CONSTELLATION
// =====================================

const stars = document.querySelectorAll(".memory-star");

const constellationSection =
    document.getElementById("constellationSection");

const constellationMessage =
    document.getElementById("constellationMessage");

let clickedStars = 0;


stars.forEach(star => {

    star.addEventListener("click", () => {

        // Prevent clicking the same star twice
        if (star.classList.contains("unlocked")) {
            return;
        }

        star.classList.add("unlocked");

        clickedStars++;

        constellationMessage.textContent =
            `${clickedStars}/3 memories unlocked ⭐`;


        // First star
        if (clickedStars === 1) {

            constellationSection.classList.add("blue");

        }


        // Second star
        if (clickedStars === 2) {

            constellationSection.classList.remove("blue");

        }


        // All three stars clicked
        if (clickedStars === 3) {

            constellationMessage.textContent =
                "All memories unlocked! ❤️";

            constellationSection.classList.add("blue");

            setTimeout(() => {

                constellationSection.classList.remove("blue");

                showSection("giftsSection");

            }, 1200);

        }

    });

});


// =====================================
// MYSTERY GIFTS
// =====================================

const giftMessages = [

    "Un smile enakku eppovume romba special! ❤️",

    "Un kooda irukkura ovvoru moment-um enakku precious! 💗",

    "Nee en life-la vandhadhu enakku oru beautiful gift! 🎀",

    "Un dreams ellamey kandippa achieve pannanum! ✨",

    "I love you so much, my Prince! ❤️"

];


const gifts = document.querySelectorAll(".gift-box");

const giftCounter =
    document.getElementById("giftCounter");

const giftPopup =
    document.getElementById("giftPopup");

const giftMessage =
    document.getElementById("giftMessage");

const closeGift =
    document.getElementById("closeGift");

const allGiftsFound =
    document.getElementById("allGiftsFound");


let foundGifts = 0;


// Gift click
gifts.forEach((gift, index) => {

    gift.addEventListener("click", () => {

        // Don't count same gift again
        if (gift.classList.contains("opened")) {
            return;
        }

        gift.classList.add("opened");

        foundGifts++;

        giftCounter.textContent =
            `${foundGifts}/5 gifts found`;

        giftMessage.textContent =
            giftMessages[index];

        giftPopup.classList.add("show");

    });

});


// Close gift popup
closeGift.addEventListener("click", closeGiftPopup);


function closeGiftPopup() {

    giftPopup.classList.remove("show");

    // Show final surprise after all 5 gifts
    if (foundGifts === 5) {

        allGiftsFound.classList.add("show");

    }

}


// Open final surprise
document.getElementById("openFinalSurprise").addEventListener("click", () => {

    showSection("birthdayMessageSection");

    setTimeout(() => {

        showSection("heartGameSection");

    }, 3000);

});


// =====================================
// HEART COLLECTION GAME
// =====================================

const startGame =
    document.getElementById("startGame");

const heartCounter =
    document.getElementById("heartCounter");

const heartGameArea =
    document.getElementById("heartGameArea");

const secretUnlocked =
    document.getElementById("secretUnlocked");


let collectedHearts = 0;

let gameStarted = false;


const heartSymbols = [
    "❤️",
    "💗",
    "💖",
    "💕",
    "💘",
    "🌹",
    "✨"
];


// Start game
startGame.addEventListener("click", () => {

    if (gameStarted) {
        return;
    }

    gameStarted = true;

    startGame.style.display = "none";

    createHearts();

});


// Create 10 clickable hearts
function createHearts() {

    heartGameArea.innerHTML = "";

    for (let i = 0; i < 10; i++) {

        const heart = document.createElement("button");

        heart.className = "floating-heart";

        heart.textContent =
            heartSymbols[i % heartSymbols.length];

        heart.style.left =
            `${Math.random() * 85}%`;

        heart.style.top =
            `${Math.random() * 80}%`;

        heart.style.animationDelay =
            `${Math.random()}s`;


        heart.addEventListener("click", () => {

            if (heart.classList.contains("collected")) {
                return;
            }

            heart.classList.add("collected");

            heart.style.display = "none";

            collectedHearts++;

            heartCounter.textContent =
                `${collectedHearts}/10 hearts`;


            // All 10 collected
            if (collectedHearts === 10) {

                finishGame();

            }

        });


        heartGameArea.appendChild(heart);

    }

}


// Finish game
function finishGame() {

    heartGameArea.innerHTML = "";

    startGame.style.display = "none";

    secretUnlocked.classList.add("show");


    // Open Page 6
    setTimeout(() => {

        window.location.href = "page6.html";

    }, 3000);

}
