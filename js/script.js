let typed;
const cover = document.querySelector(".video-cover");

cover.addEventListener("click", () => {
    const player = document.createElement("iframe");
    player.title = "CRM · Louis Chartier";
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.allowFullscreen = true;
    player.referrerPolicy = "strict-origin-when-cross-origin";

    // Mount at full size before the embed measures its viewport.
    cover.hidden = true;
    cover.after(player);
    const bounds = cover.parentElement.getBoundingClientRect();
    player.width = Math.round(bounds.width);
    player.height = Math.round(bounds.height);
    player.src = cover.dataset.src + "&autoplay=1&playsinline=1";
    player.focus({ preventScroll: true });
});

document.addEventListener("languagechange", () => {
    cover.parentElement.querySelector("iframe")?.remove();
    cover.hidden = false;
});

const typedStrings = {
    en: ["Full-Stack Developer", "React Enthusiast", "UI/UX Designer"],
    fr: ["Développeur Full Stack", "Passionné de React", "Designer UI/UX"]
};

function startTyped(lang) {
    if (typed) typed.destroy();
    typed = new Typed("#typed-text", {
        strings: typedStrings[lang] || typedStrings.en,
        typeSpeed: 60,
        backSpeed: 40,
        loop: true,
        showCursor: true,
        cursorChar: "|"
    });

}


document.addEventListener("DOMContentLoaded", () => startTyped("en"));
document.addEventListener("languagechange", (e) => startTyped(e.detail.lang));

document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("themeToggleSwitch");
    const body = document.body;

    const isDark = localStorage.getItem("theme") === "dark";
    body.classList.toggle("dark-mode", isDark);
    toggle.checked = isDark;

    toggle.addEventListener("change", () => {
        const enabled = toggle.checked;
        body.classList.toggle("dark-mode", enabled);
        localStorage.setItem("theme", enabled ? "dark" : "light");
    });
});


window.addEventListener("scroll", function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector(".hero-section");
    hero.style.backgroundPositionY = -(scrolled * 0.5) + "px";
});

// Reveal each group once. Without observer support, content stays visible.
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const reveal = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("in-view");
            reveal.unobserve(entry.target);
        }
    }, { rootMargin: "0px 0px -5% 0px" });

    document.querySelectorAll("section h2, #projects .col-md-6, .skills-icons, #about .row, #video .video-frame")
        .forEach(element => reveal.observe(element));
    document.querySelectorAll(".skills-icons").forEach(group => {
        Array.from(group.children).forEach((skill, index) => {
            skill.style.setProperty("--delay", index * 35 + "ms");
        });
    });
}
