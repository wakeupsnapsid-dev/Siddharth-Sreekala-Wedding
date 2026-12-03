
/* ==========================================
   SIDDHARTH & SREEKALA
   WEDDING WEBSITE - JAVASCRIPT
========================================== */


/* ==========================================
   1. ENVELOPE OPENING
========================================== */

const openEnvelope = document.getElementById("openEnvelope");
const envelopeScene = document.getElementById("envelopeScene");
const invitationCover = document.getElementById("invitationCover");

const weddingMusic = document.getElementById("weddingMusic");

let envelopeOpened = false;

if (openEnvelope && envelopeScene && invitationCover) {

    openEnvelope.addEventListener("click", function () {

        // Prevent multiple clicks
        if (envelopeOpened) return;

        envelopeOpened = true;

        // Start background music
        if (weddingMusic) {
            weddingMusic.volume = 0.5;

            weddingMusic.play().catch(error => {
                console.log("Music playback could not start:", error);
            });
        }

        // Start envelope opening animation
        envelopeScene.classList.add("is-opening");

        // Disable further clicks
        openEnvelope.disabled = true;

        // Automatically reveal main wedding website
        setTimeout(function () {
    invitationCover.classList.add("closed");
    document.body.classList.add("invitation-open");

    startPetalAnimation();

}, 2500);

    });

}


/* ==========================================
   2. BACKGROUND MUSIC MUTE / UNMUTE
========================================== */

const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");

let isMuted = false;


// Update music button appearance
function updateMusicButton() {

    if (!musicToggle || !musicIcon) return;

    if (isMuted) {

        musicIcon.textContent = "♪";

        musicToggle.classList.add("muted");

        musicToggle.setAttribute(
            "aria-label",
            "Unmute background music"
        );

        musicToggle.title = "Unmute music";

    } else {

        musicIcon.textContent = "♫";

        musicToggle.classList.remove("muted");

        musicToggle.setAttribute(
            "aria-label",
            "Mute background music"
        );

        musicToggle.title = "Mute music";

    }

}


// Mute / Unmute button click
if (musicToggle && weddingMusic) {

    musicToggle.addEventListener("click", function () {

        isMuted = !isMuted;

        weddingMusic.muted = isMuted;

        updateMusicButton();

    });

}


// Initial button appearance
updateMusicButton();


/* ==========================================
   3. WEDDING COUNTDOWN
========================================== */

// Wedding date: 25 April 2027, 9:30 AM IST
const weddingDate = new Date("2027-04-25T09:30:00+05:30").getTime();


function updateCountdown() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    // Get countdown elements
    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");


    // If wedding date has passed
    if (distance <= 0) {

        if (daysElement) daysElement.textContent = "00";
        if (hoursElement) hoursElement.textContent = "00";
        if (minutesElement) minutesElement.textContent = "00";
        if (secondsElement) secondsElement.textContent = "00";

        return;

    }


    // Calculate remaining time
    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );


    // Display countdown
    if (daysElement) {
        daysElement.textContent = String(days).padStart(2, "0");
    }

    if (hoursElement) {
        hoursElement.textContent = String(hours).padStart(2, "0");
    }

    if (minutesElement) {
        minutesElement.textContent = String(minutes).padStart(2, "0");
    }

    if (secondsElement) {
        secondsElement.textContent = String(seconds).padStart(2, "0");
    }

}


// Run countdown immediately
updateCountdown();

// Update every second
setInterval(updateCountdown, 1000);


/* ==========================================
   END OF JAVASCRIPT
========================================== */



/* ==========================================
   FALLING FLOWER PETALS
========================================== */


/* ==========================================
   FALLING FLOWER PETALS
   Start only after envelope opens
========================================== */


/* ==========================================
   FALLING FLOWER PETALS
========================================== */

function startPetalAnimation() {
    const petalContainer = document.getElementById("petal-container");

    if (!petalContainer || petalContainer.dataset.started === "true") return;

    petalContainer.dataset.started = "true";

    const petalSymbols = ["🌸", "🌷", "✿", "❀"];
    const petalCount = window.innerWidth < 600 ? 12 : 22;

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement("span");

        petal.className = "petal";
        petal.textContent = petalSymbols[
            Math.floor(Math.random() * petalSymbols.length)
        ];

        petal.style.left = Math.random() * 100 + "%";
        petal.style.fontSize = (12 + Math.random() * 12) + "px";
        petal.style.animationDuration = (9 + Math.random() * 10) + "s";
        petal.style.animationDelay = (-Math.random() * 18) + "s";

        petal.addEventListener("animationiteration", function () {
    const photo = document.querySelector(".couple-photo-frame");

    if (photo) {
        const rect = photo.getBoundingClientRect();
        const x = window.innerWidth * (parseFloat(petal.style.left) / 100);

        if (x >= rect.left && x <= rect.right) {
            petal.style.visibility = "hidden";
        } else {
            petal.style.visibility = "visible";
        }
    }
});

petalContainer.appendChild(petal);
    }
}

