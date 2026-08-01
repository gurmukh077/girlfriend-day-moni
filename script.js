const openButton = document.getElementById("openButton");
const welcome = document.querySelector(".welcome");
const surprise = document.getElementById("surprise");

openButton.addEventListener("click", () => {

    // Fade away the opening screen
    welcome.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    welcome.style.opacity = "0";
    welcome.style.transform = "scale(1.08)";

    setTimeout(() => {

        // Remove opening screen
        welcome.style.display = "none";

        // Reveal surprise
        surprise.classList.remove("hidden");

        document.body.style.overflow = "auto";

        // Small entrance animation
        setTimeout(() => {
            surprise.classList.add("show");
        }, 50);

    }, 800);

});
/* =========================
   MEMORY SCROLL ANIMATIONS
========================= */

const photoCards = document.querySelectorAll(".photo-card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            const card = entry.target;

            // Reveal photo
            card.classList.add("reveal");

            // Pop some hearts
            createHearts(card);

            // Only animate once
            observer.unobserve(card);
        }

    });

}, {
    threshold: 0.35
});

photoCards.forEach((card) => {
    observer.observe(card);
});


function createHearts(card) {

    const rect = card.getBoundingClientRect();

    const hearts = ["🩷", "💕", "💗"];

    for (let i = 0; i < 3; i++) {

        const heart = document.createElement("span");

        heart.className = "pop-heart";

        heart.textContent =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left =
            (rect.left +
            Math.random() * rect.width) + "px";

        heart.style.top =
            (rect.top +
            rect.height * 0.45) + "px";

        heart.style.animationDelay =
            (i * 0.12) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2200);
    }
}
