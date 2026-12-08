RTV NGUNGA — La chaîne du réveil
Version de départ simple (site web responsive).

FICHIERS
- index.html : accueil et sections TV, radio, publicité, actualités
- styles.css : design bleu, blanc et jaune
- app.js : configuration des flux TV et radio
- assets/logo-rtv-ngunga.jpg : logo fourni

OUVRIR LE PROJET
1. Décompressez RTV_NGUNGA_SIMPLE.zip dans Documents.
2. Dans VS Code : File > Open Folder, sélectionnez RTV_NGUNGA_SIMPLE.
3. Ouvrez index.html dans le navigateur (ou utilisez Live Server).

CONFIGURER LES DIRECTS
Dans app.js, remplacez :
TV_HLS_URL = "" par l'adresse HLS réelle (souvent terminée par .m3u8).
RADIO_STREAM_URL = "" par l'adresse réelle du flux audio.
Les lecteurs ne diffuseront rien tant que ces adresses ne sont pas renseignées.

À SAVOIR
Cette première version est une maquette web locale. Les actualités et publicités dynamiques,
la connexion administrateur et la publication en ligne seront ajoutées ensuite avec une base
de données et un espace de gestion sécurisé. Ne publiez pas de mots de passe dans app.js.
