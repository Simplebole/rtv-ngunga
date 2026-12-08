
// RTV NGUNGA — configuration du lecteur et installation PWA

const HLS_STREAM_URL = "https://backgrounds-pressure-void-hospitals.trycloudflare.com/live/ngunga/index.m3u8";

// ------------------------------
// LECTEUR TV EN DIRECT
// ------------------------------

const video = document.getElementById("livePlayer");
const overlay = document.getElementById("playerOverlay");
const statusText = document.getElementById("playerStatus");

function updateStatus(message) {
  if (statusText) statusText.textContent = message;
}

function hideOverlay() {
  if (overlay) overlay.hidden = true;
}

if (video) {
  video.controls = true;
  video.playsInline = true;

  video.addEventListener("playing", () => {
    hideOverlay();
    updateStatus("Vous regardez RTV NGUNGA en direct.");
  });

  video.addEventListener("error", () => {
    updateStatus("Le direct est momentanément indisponible. Vérifiez la connexion.");
  });

  if (HLS_STREAM_URL.startsWith("https://") && !HLS_STREAM_URL.includes("VOTRE-SERVEUR")) {

    // Compatibilité HLS native (Safari)
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = HLS_STREAM_URL;
      video.load();

    // Compatibilité Google Chrome avec HLS.js
    } else {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/hls.js@latest";

      script.onload = () => {
        if (Hls.isSupported()) {
          const hls = new Hls();

          hls.loadSource(HLS_STREAM_URL);
          hls.attachMedia(video);

          hls.on(Hls.Events.MANIFEST_PARSED, () => {
            updateStatus("Le direct RTV NGUNGA est prêt. Appuyez sur Lecture.");
          });

          hls.on(Hls.Events.ERROR, (event, data) => {
            if (data.fatal) {
              updateStatus("Erreur de lecture du direct. Vérifiez le serveur.");
              hls.destroy();
            }
          });

        } else {
          updateStatus("Votre navigateur ne prend pas en charge la lecture HLS.");
        }
      };

      script.onerror = () => {
        updateStatus("Impossible de charger le lecteur vidéo.");
      };

      document.head.appendChild(script);
    }

  } else {
    updateStatus("Ajoutez une adresse HLS valide pour activer le direct.");
  }
}

// ------------------------------
// MENU DE NAVIGATION
// ------------------------------

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => nav.classList.remove("open"));
  });
}

// ------------------------------
// ANNÉE AUTOMATIQUE
// ------------------------------

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// ------------------------------
// INSTALLATION PWA
// ------------------------------

let installPrompt;

const installBtn = document.getElementById("installBtn");

if (installBtn) {
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    installBtn.hidden = false;
  });

  installBtn.addEventListener("click", async () => {
    if (!installPrompt) return;

    installPrompt.prompt();
    await installPrompt.userChoice;

    installPrompt = null;
    installBtn.hidden = true;
  });

  window.addEventListener("appinstalled", () => {
    installBtn.hidden = true;
    installBtn.textContent = "Application installée";
  });
}

// ------------------------------
// SERVICE WORKER
// ------------------------------

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .catch(console.error);
  });
}
