
// MOBILE NAVIGATION
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

// CURSOR GLOW
document.addEventListener("mousemove", (e) => {
    const glow = document.createElement("div");
    glow.classList.add("cursor-glow");
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
    document.body.appendChild(glow);

    setTimeout(() => glow.remove(), 400);
});

// CLICK EXPLOSION + BULLET IMPACT
document.addEventListener("click", (e) => {
    const boom = document.createElement("div");
    boom.classList.add("click-explosion");
    boom.style.left = `${e.clientX}px`;
    boom.style.top = `${e.clientY}px`;
    document.body.appendChild(boom);
    setTimeout(() => boom.remove(), 500);

    const hole = document.createElement("div");
    hole.classList.add("bullet-hole");
    hole.style.left = `${e.clientX}px`;
    hole.style.top = `${e.clientY}px`;
    document.body.appendChild(hole);
    setTimeout(() => hole.remove(), 2000);
});

// FEATURED CLIPS POPUP
const clips = document.querySelectorAll(".clip");
const popup = document.getElementById("clipPopup");
const popupVideo = document.getElementById("popupVideo");
const closePopup = document.getElementById("closePopup");

clips.forEach(clip => {
    clip.addEventListener("click", () => {
        const videoURL = clip.getAttribute("data-video");
        popupVideo.src = videoURL;
        popup.style.display = "flex";
    });
});

closePopup.addEventListener("click", () => {
    popup.style.display = "none";
    popupVideo.src = "";
});

popup.addEventListener("click", (e) => {
    if (e.target === popup) {
        popup.style.display = "none";
        popupVideo.src = "";
    }
});

// INTRO SCREEN REMOVE
setTimeout(() => {
    const intro = document.getElementById("intro-screen");
    if (intro) intro.remove();
}, 2500); // 2.5 sek total

document.querySelector(".newsletter-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Tak for din tilmelding! ❤️");
});

