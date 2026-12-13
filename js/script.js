let typed;
const cover = document.querySelector(".video-cover");

const videoFrame = cover.parentElement;
const actions = document.querySelector(".video-actions");
const togglePlayback = actions.querySelector("button");
const externalVideo = actions.querySelector("a");
let player;

function syncPlayback(state) {
    const active = state === YT.PlayerState.PLAYING || state === YT.PlayerState.BUFFERING;
    togglePlayback.querySelector('[data-i18n="video.pause"]').hidden = !active;
    togglePlayback.querySelector('[data-i18n="video.resume"]').hidden = active;
}

// Connect controls to the existing embed without replacing or resizing it.
function onYouTubeIframeAPIReady() {
    const iframe = videoFrame.querySelector("iframe");
    if (!iframe || player) return;
    player = new YT.Player(iframe, {
        events: {
            onReady(event) {
                if (event.target !== player) return;
                syncPlayback(player.getPlayerState());
                togglePlayback.hidden = false;
            },
            onStateChange(event) {
                if (event.target === player) syncPlayback(event.data);
            },
            onError(event) {
                if (event.target === player) togglePlayback.hidden = true;
            }
        }
    });
}

togglePlayback.addEventListener("click", () => {
    if (!player) return;
    const state = player.getPlayerState();
    if (state === YT.PlayerState.PLAYING || state === YT.PlayerState.BUFFERING) {
        player.pauseVideo();
    } else {
        player.playVideo();
    }
});

cover.addEventListener("click", () => {
    const url = new URL(cover.dataset.src);
    externalVideo.href = "https://www.youtube.com/watch?v=" + url.pathname.split("/").pop();
    url.searchParams.set("enablejsapi", "1");
    url.searchParams.set("autoplay", "1");
    url.searchParams.set("playsinline", "1");
    url.searchParams.set("controls", "1");
    if (location.origin !== "null") url.searchParams.set("origin", location.origin);

    const iframe = document.createElement("iframe");
    iframe.title = "CRM · Louis Chartier";
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.src = url.href;
    videoFrame.replaceChildren(iframe);
    actions.hidden = false;
    if (window.YT?.Player) {
        onYouTubeIframeAPIReady();
    } else if (!document.getElementById("youtube-api")) {
        const script = document.createElement("script");
        script.id = "youtube-api";
        script.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(script);
    }
});

externalVideo.addEventListener("click", () => player?.pauseVideo?.());

document.addEventListener("languagechange", () => {
    player?.destroy();
    player = null;
    videoFrame.replaceChildren(cover);
    actions.hidden = true;
    togglePlayback.hidden = true;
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

    document.querySelectorAll("section h2, #projects .col-md-6, .skills-icons, #about .row, #video .video-cover")
        .forEach(element => reveal.observe(element));
    document.querySelectorAll(".skills-icons").forEach(group => {
        Array.from(group.children).forEach((skill, index) => {
            skill.style.setProperty("--delay", index * 35 + "ms");
        });
    });
}
