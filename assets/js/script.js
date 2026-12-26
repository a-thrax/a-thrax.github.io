document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const menuBtn = document.getElementById("menuBtn");
  if (menuBtn && header) {
    menuBtn.addEventListener("click", () => {
      header.classList.toggle("nav-open");
    });
  }

  setupThemeToggle();

  const share = document.querySelector(".share");
  if (share) {
    const { title, url } = share.dataset;
    const nativeBtn = share.querySelector(".share-native");
    if (navigator.share) {
      nativeBtn.hidden = false;
      nativeBtn.addEventListener("click", () => {
        navigator.share({ title, url }).catch(() => {});
      });
    }
    const copyBtn = share.querySelector(".share-copy");
    const status = share.querySelector(".share-status");
    if (navigator.clipboard) {
      copyBtn.hidden = false;
      copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(url).then(() => {
          copyBtn.classList.add("is-copied");
          status.textContent = "Ο σύνδεσμος αντιγράφηκε";
          setTimeout(() => {
            copyBtn.classList.remove("is-copied");
            status.textContent = "";
          }, 2000);
        }).catch(() => {});
      });
    }
  }

  setupVideos();
});

// GIF-like article videos (see _plugins/video_embeds.rb): muted loop that plays
// while visible, with sound and pause buttons. Browsers block autoplay with sound,
// so sound starts only when the reader taps the button.
function setupVideos() {
  const clips = document.querySelectorAll(".gifv");
  if (!clips.length) return;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const svg = (path) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
  const icons = {
    muted: svg('<path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6M16 9l6 6"/>'),
    sound: svg('<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>'),
    pause: svg('<path d="M9 5v14M15 5v14"/>'),
    play: svg('<path d="m7 4 13 8-13 8z"/>'),
  };
  const makeButton = (cls) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `gifv-btn ${cls}`;
    return b;
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target: video, isIntersecting }) => {
      if (video.dataset.userPaused) return;
      if (isIntersecting) {
        // Low Power Mode or data saver can refuse even muted autoplay.
        video.play().catch(() => { video.controls = true; });
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.25 });

  clips.forEach((clip) => {
    const video = clip.querySelector("video");
    video.controls = false;
    video.muted = true;

    const soundBtn = makeButton("gifv-sound");
    const pauseBtn = makeButton("gifv-pause");
    const render = () => {
      soundBtn.innerHTML = video.muted ? icons.muted : icons.sound;
      soundBtn.setAttribute("aria-label", video.muted ? "Ενεργοποίηση ήχου" : "Σίγαση");
      pauseBtn.innerHTML = video.paused ? icons.play : icons.pause;
      pauseBtn.setAttribute("aria-label", video.paused ? "Αναπαραγωγή" : "Παύση");
    };

    soundBtn.addEventListener("click", () => {
      video.muted = !video.muted;
      if (!video.muted && video.paused) {
        delete video.dataset.userPaused;
        video.play().catch(() => {});
      }
      render();
    });
    pauseBtn.addEventListener("click", () => {
      if (video.paused) {
        delete video.dataset.userPaused;
        video.play().catch(() => {});
      } else {
        video.dataset.userPaused = "1";
        video.pause();
      }
    });
    video.addEventListener("play", render);
    video.addEventListener("pause", render);
    video.addEventListener("volumechange", render);

    clip.append(soundBtn, pauseBtn);
    render();

    // With "reduce motion" on, nothing moves until the reader presses play.
    if (reduceMotion) video.dataset.userPaused = "1";
    observer.observe(video);
  });
}

// Light/dark toggle. With nothing saved the page follows the system setting
// (including Apple's sunset-based "Auto"); the button saves the opposite of what
// is showing, and forgets the choice once it matches the system again.
function setupThemeToggle() {
  const btn = document.getElementById("themeBtn");
  if (!btn) return;
  const root = document.documentElement;
  const systemDark = matchMedia("(prefers-color-scheme: dark)");
  const system = () => (systemDark.matches ? "dark" : "light");
  const current = () => root.dataset.theme || system();
  const render = () => {
    const dark = current() === "dark";
    btn.querySelector(".icon-moon").style.display = dark ? "none" : "";
    btn.querySelector(".icon-sun").style.display = dark ? "" : "none";
    const label = dark ? "Φωτεινό θέμα" : "Σκοτεινό θέμα";
    btn.setAttribute("aria-label", label);
    btn.title = label;
  };

  btn.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    try {
      if (next === system()) {
        delete root.dataset.theme;
        localStorage.removeItem("theme");
      } else {
        root.dataset.theme = next;
        localStorage.setItem("theme", next);
      }
    } catch (e) {
      root.dataset.theme = next;
    }
    render();
  });
  systemDark.addEventListener("change", render);
  render();
  btn.hidden = false;
}
