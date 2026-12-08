RTV NGUNGA — PREMIER PROTOTYPE PWA

CONTENU
- index.html : structure de l'application
- styles.css : design responsive bleu, blanc et jaune
- app.js : navigation, bouton d'installation et lecteur TV à configurer
- manifest.webmanifest : identité PWA
- service-worker.js : mise en cache des fichiers de l'application
- assets/ : icônes et visuels provisoires

OUVRIR LE PROJET
1. Décompresser le dossier.
2. Dans Visual Studio Code, ouvrir le dossier rtv_ngunga_pwa.
3. Installer l'extension "Live Server" si elle n'est pas déjà installée.
4. Cliquer droit sur index.html puis "Open with Live Server".

IMPORTANT
Une PWA doit être servie en HTTPS ou depuis localhost pour être installable.
Le mode aperçu local permet de vérifier le design, mais pas de publier l'application.

DIRECT TV
Le lecteur n'est pas encore relié à la régie. Dans app.js, remplacer
https://VOTRE-SERVEUR/live/index.m3u8 par l'URL HLS publique réelle
lorsque le serveur de diffusion MediaMTX sera configuré.
Ne pas utiliser une adresse locale 192.168.x.x pour le direct public.

LOGO
Le logo SVG fourni est un visuel provisoire. Remplacer assets/logo-placeholder.svg
par le logo officiel RTV NGUNGA et adapter la référence dans index.html si nécessaire.
Les icônes PWA pourront aussi être remplacées par des PNG 192x192 et 512x512
exportés depuis le logo officiel.

LIMITES DE CETTE PREMIÈRE VERSION
- Les actualités sont des exemples statiques.
- Il n'y a pas encore de base de données ni de panneau d'administration connecté.
- Le direct HLS attend l'adresse du serveur.
- Le cache hors ligne concerne les fichiers de l'application, pas la vidéo en direct.
