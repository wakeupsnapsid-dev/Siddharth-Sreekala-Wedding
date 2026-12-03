
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // ENVELOPE ELEMENTS
    // =====================================

    const invitationCover = document.getElementById("invitationCover");
    const envelopeScene = document.getElementById("envelopeScene");
    const openEnvelope = document.getElementById("openEnvelope");
    const openInvitation = document.getElementById("openInvitation");

    let envelopeOpened = false;

    // =====================================
    // STEP 1: OPEN ENVELOPE
    // =====================================


openEnvelope.addEventListener("click", function () {

    if (envelopeScene.classList.contains("is-opening")) return;

    envelopeScene.classList.add("is-opening");

    setTimeout(function () {
        invitationCover.classList.add("closed");
        document.body.classList.add("invitation-open");
    }, 2500);

});

    // =====================================
    // STEP 2: ENTER MAIN WEDDING WEBSITE
    // =====================================

    if (openInvitation && invitationCover) {

        openInvitation.addEventListener("click", function () {

            invitationCover.classList.add("closed");

            document.body.classList.add("invitation-opened");

        });

    }


    // =====================================
    // WEDDING COUNTDOWN
    // =====================================

    const weddingDate = new Date(
        "2027-04-25T09:30:00+05:30"
    ).getTime();

    function updateCountdown() {

        const now = new Date().getTime();
        const distance = weddingDate - now;

        const days = document.getElementById("days");
        const hours = document.getElementById("hours");
        const minutes = document.getElementById("minutes");
        const seconds = document.getElementById("seconds");

        if (!days || !hours || !minutes || !seconds) return;

        if (distance <= 0) {
            days.textContent = "00";
            hours.textContent = "00";
            minutes.textContent = "00";
            seconds.textContent = "00";
            return;
        }

        days.textContent = Math.floor(
            distance / (1000 * 60 * 60 * 24)
        ).toString().padStart(2, "0");

        hours.textContent = Math.floor(
            (distance / (1000 * 60 * 60)) % 24
        ).toString().padStart(2, "0");

        minutes.textContent = Math.floor(
            (distance / (1000 * 60)) % 60
        ).toString().padStart(2, "0");

        seconds.textContent = Math.floor(
            (distance / 1000) % 60
        ).toString().padStart(2, "0");
    }

    updateCountdown();

    setInterval(updateCountdown, 1000);

});
