// RTV NGUNGA — configuration du lecteur et installation PWA
// Remplacer cette valeur par l'URL HLS publique fournie par le serveur MediaMTX.
const HLS_STREAM_URL = "https://VOTRE-SERVEUR/live/index.m3u8";

const video = document.getElementById("livePlayer");
const overlay = document.getElementById("playerOverlay");
const statusText = document.getElementById("playerStatus");

if (HLS_STREAM_URL.startsWith("https://") && !HLS_STREAM_URL.includes("VOTRE-SERVEUR")) {
  // Les navigateurs Chromium lisent généralement HLS via Media Source Extensions.
  // Pour une compatibilité HLS multi-navigateurs, ajouter hls.js et l'initialiser ici.
  video.src = HLS_STREAM_URL;
  video.addEventListener("playing", () => { overlay.hidden = true; statusText.textContent = "Vous regardez RTV NGUNGA en direct."; });
  video.addEventListener("error", () => { statusText.textContent = "Le direct est momentanément indisponible. Vérifiez le flux HLS."; });
} else {
  statusText.textContent = "Lecteur prêt — ajoutez l'adresse HLS de votre serveur pour activer le direct.";
}

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

let installPrompt;
const installBtn = document.getElementById("installBtn");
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

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(console.error));
}
