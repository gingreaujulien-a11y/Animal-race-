# Animal race

Un jeu de course d'animaux pour les enfants de 3 à 7 ans, pensé pour l'iPad.

- 1 à 5 joueurs, avec prénom et petit monstre
- Joueurs enregistrés : on retrouve en un geste ceux qui ont déjà joué
- 6 concurrents par course, toujours des animaux qui vivent dans la région (ou des personnages de contes)
- Des courses sur terre, à la ferme, dans les arbres, en mer, dans le ciel, au pays des contes, chez les dinosaures, chez les insectes et avec les animaux lents
- Points entre joueurs seulement : à 4 joueurs, 4, 3, 2 et 1 points dans leur ordre d'arrivée
- Choix des mondes : tous, ou seulement certains, tirés ensuite au hasard
- Partie de 1 à 10 courses, suivie d'un podium avec remise des médailles
- Un calcul à résoudre par un adulte avant chaque nouvelle partie
- Musique et bruitages d'un côté, voix de l'autre, chacun avec son bouton

## Mettre le jeu en ligne avec GitHub Pages

1. Créer un dépôt, puis y déposer tous les fichiers de ce dossier à la racine.
2. Ouvrir **Settings > Pages**.
3. Choisir **Deploy from a branch**, la branche `main`, le dossier `/ (root)`, puis **Save**.
4. Après une ou deux minutes, le jeu est disponible à l'adresse `https://VOTRE-COMPTE.github.io/NOM-DU-DEPOT/`.

## Installer le jeu sur l'iPad

1. Ouvrir cette adresse dans Safari.
2. Toucher **Partager**, puis **Sur l'écran d'accueil**.
3. Lancer le jeu depuis son icône : il s'ouvre en plein écran et fonctionne ensuite sans connexion.

## Le jeu ne démarre pas ?

Ouvrir `index.html` depuis l'app Fichiers ne fonctionne pas : l'aperçu n'exécute pas le programme du jeu. Il faut passer par l'adresse `https://…github.io/…` dans Safari.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Le jeu complet |
| `manifest.json` | Nom, icônes et affichage plein écran |
| `baloo2.woff2` | Police Baloo 2 (licence SIL OFL 1.1) |
| `musique-*.mp3` | Musiques originales, instruments FluidR3 GM (Frank Wen, licence MIT) |
| `sw.js` | Fonctionnement sans connexion |
| `apple-touch-icon.png` | Icône sur iPad et iPhone |
| `icon-*.png` | Icônes pour les autres appareils |

Les prénoms et les points sont enregistrés uniquement sur l'appareil utilisé.
