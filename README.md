# THG nutri

Scripts des outils nutrition de TheHomeGym1410.

- portions.js : calculateur de portions (page coach du site).

## Crédits

Icônes de mains : Phosphor Icons (https://phosphoricons.com), licence MIT, © Phosphor Icons.

## Tracker (`/tracker`)

PWA de suivi quotidien des portions, hébergée sur GitHub Pages : https://francoisdewez-commits.github.io/thg-nutri/tracker/

- Cibles importées depuis le calculateur via le lien `#c=paumes.poings.mains.pouces&n=Prénom` (option `&d=défi de la semaine`).
- Données uniquement en local sur le téléphone (localStorage `thgTrack`). Bouton « Envoyer mon suivi » (fichier JSON partagé par WhatsApp/e-mail), aussi destiné à la reprise dans Hygie.
- Tableau de bord coach : `/tracker/coach.html` (import des fichiers, données stockées dans le navigateur de la coach).
- Règles de calcul communes : `tracker/core.js`.
- QR code généré avec qrcode-generator 1.4.4 (Kazuhiko Arase, MIT).
