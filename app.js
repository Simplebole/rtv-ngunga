// RTV NGUNGA — Configuration des flux
// Remplacez les deux valeurs ci-dessous par les adresses réelles des flux.
const TV_HLS_URL = "http://127.0.0.1:8888/live/ngunga/index.m3u8";
const RADIO_STREAM_URL = ""; // Exemple : https://serveur.example/radio/stream

const tv = document.getElementById("tvPlayer");
const radio = document.getElementById("radioPlayer");
const tvStatus = document.getElementById("tvStatus");
const radioStatus = document.getElementById("radioStatus");

if (TV_HLS_URL) {
  tv.src = TV_HLS_URL;
  tvStatus.textContent = "Flux TV configuré. Appuyez sur lecture pour regarder le direct.";
} else {
  tvStatus.textContent = "Adresse du flux TV à configurer.";
}
if (RADIO_STREAM_URL) {
  radio.src = RADIO_STREAM_URL;
  radioStatus.textContent = "Flux radio configuré. Appuyez sur lecture pour écouter.";
} else {
  radioStatus.textContent = "Adresse du flux radio à configurer.";
}

document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
