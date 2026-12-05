
// MEMORY BALLOONS

const balloons = document.querySelectorAll(".balloon");
const photoPopup = document.getElementById("photoPopup");
const popupImage = document.getElementById("popupImage");
const popupCaption = document.getElementById("popupCaption");
const closePhoto = document.getElementById("closePhoto");

balloons.forEach((balloon) => {
    balloon.addEventListener("click", () => {
        const photo = balloon.dataset.photo;
        const caption = balloon.dataset.caption;

        popupImage.src = "photos/" + photo;
        popupCaption.textContent = caption;

        photoPopup.style.display = "flex";
    });
});

closePhoto.addEventListener("click", () => {
    photoPopup.style.display = "none";
    popupImage.src = "";
});

photoPopup.addEventListener("click", (event) => {
    if (event.target === photoPopup) {
        photoPopup.style.display = "none";
        popupImage.src = "";
    }
});


// OUR GALLERY

const galleryImages = document.querySelectorAll(".gallery-container img");

galleryImages.forEach((image) => {
    image.addEventListener("click", () => {
        popupImage.src = image.src;
        popupCaption.textContent = "Our beautiful memory ❤️";
        photoPopup.style.display = "flex";
    });
});


// GALLERY DRAG

const gallery = document.querySelector(".gallery-container");

let isDragging = false;
let startX = 0;
let scrollLeft = 0;

gallery.addEventListener("mousedown", (event) => {
    isDragging = true;
    startX = event.pageX - gallery.offsetLeft;
    scrollLeft = gallery.scrollLeft;
});

gallery.addEventListener("mouseleave", () => {
    isDragging = false;
});

gallery.addEventListener("mouseup", () => {
    isDragging = false;
});

gallery.addEventListener("mousemove", (event) => {
    if (!isDragging) return;

    event.preventDefault();

    const x = event.pageX - gallery.offsetLeft;
    const distance = (x - startX) * 1.5;

    gallery.scrollLeft = scrollLeft - distance;
});


// LETTER CONTENTS

const letters = {
    1: `My dearest,

Intha special day-la unakku onnu sollanum. Un kooda spend panna ovvoru moment-um en life-la enakku kidaicha azhagana gift. Nee sirikkumbothu enakku romba happy-ah irukkum. Un smile mattum podhum, enoda whole day-ah beautiful-ah maatha.

Un kooda irukkura chinna chinna moments kooda enakku romba special. Eppovume ippadiye happy-ah sirichittu iru.

Happy Birthday, my favourite person! ❤️`,

    2: `My favourite person,

Un kooda irukkura ovvoru chinna moment-um enakku oru beautiful memory. Namma pesura conversations, silly fights, random laughs, namma share pannura chinna chinna moments ellame enakku romba precious.

Enakku perfect days venam. Un kooda innum neraya beautiful memories create pannanum. Future-la intha memories-ah nenachu rendu perum sirikkanum.

Nee enoda favourite memory mattum illa, eppovume enoda favourite person-um neethan! ❤️`,

    3: `My love,

Intha birthday-la unakku neraya happiness, success and peace kidaikkanum nu manasara wish panren. Nee work pannura ovvoru dream-um kandippa achieve pannanum.

Un mela eppovume confidence lose pannidadha. Unnaala neraya achieve panna mudiyum. Life-la evlo challenges vanthalum strong-ah face pannu. Eppovume happy-ah iru, un dreams-ah follow pannu.

Unakku ellamey best-ah nadakkanum. Stay happy, stay blessed, my Prince. ❤️`
};


// LETTER OPENING

const envelopes = document.querySelectorAll(".envelope");
const letterPopup = document.getElementById("letterPopup");
const letterText = document.getElementById("letterText");
const closeLetter = document.getElementById("closeLetter");

let typingTimer;

envelopes.forEach((envelope) => {
    envelope.addEventListener("click", () => {
        const number = envelope.dataset.letter;
        const message = letters[number];

        clearInterval(typingTimer);

        letterText.textContent = "";
        letterPopup.style.display = "flex";

        let index = 0;

        typingTimer = setInterval(() => {
            if (index < message.length) {
                letterText.textContent += message.charAt(index);
                index++;
            } else {
                clearInterval(typingTimer);
            }
        }, 35);
    });
});

closeLetter.addEventListener("click", () => {
    letterPopup.style.display = "none";
    clearInterval(typingTimer);
    letterText.textContent = "";
});

letterPopup.addEventListener("click", (event) => {
    if (event.target === letterPopup) {
        letterPopup.style.display = "none";
        clearInterval(typingTimer);
        letterText.textContent = "";
    }
});
