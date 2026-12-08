# THG nutri

Scripts des outils nutrition de TheHomeGym1410.

- portions.js : calculateur de portions (page coach du site).

## Crédits

Icônes de mains : Phosphor Icons (https://phosphoricons.com), licence MIT, © Phosphor Icons.

## Tracker (`/tracker`)

PWA de suivi, hébergée sur GitHub Pages : https://francoisdewez-commits.github.io/thg-nutri/tracker/

- **Portions au quotidien** : cibles importées depuis le calculateur (`#c=paumes.poings.mains.pouces&n=Prénom`), défi coché chaque jour, vue « Ma semaine » à capturer.
- **Nutrition 102** (`#e=N102-E1` ou code saisi) : bilan hebdo (défi 0-7, énergie/faim/sommeil, ressenti, mot libre, mesures facultatives), « Mon avancement » (régularité, ressentis, habitudes S1/S6/S12, mesures en tendance), image à partager, envoi du fichier à la coach (schéma `thg-n102-suivi/1`, mesures exclues par défaut).
- **Sauvegarde / restauration** complète, rappel après 4 semaines sans sauvegarde.
- **Espace coach** : `/coach/` (app installable séparée, hors du périmètre du tracker ; `/tracker/coach.html` redirige) (code d'accès commun, import multi-fichiers fusionné par participant + semaine, vue groupe, alertes, fiche participant, résumé d'atelier, export CSV sans mesures, suppression en fin d'édition). Données uniquement dans le navigateur de la coach.
- Calendriers des éditions : `tracker/editions.js`. Règles de calcul communes : `tracker/core.js`.
- Aucun serveur, aucun compte. QR code : qrcode-generator 1.4.4 (Kazuhiko Arase, MIT).
