# Animal race

Un jeu de course d'animaux pour les enfants de 3 à 7 ans, pensé pour l'iPad.

- 1 à 5 joueurs, avec prénom et petit monstre
- Joueurs enregistrés : on retrouve en un geste ceux qui ont déjà joué
- Chaque joueur choisit son concurrent parmi six ; seuls ceux des joueurs courent
- Un gros bouton par joueur : le boost ; les jauges sont en haut (trois jauges entières au plus par course, la jauge se recharge petit à petit)
- Obstacles : le bouton sert seulement à sauter
- Descente à ski : vue de haut en bas, deux flèches par joueur pour passer les portes à gauche ou à droite
- Relais et triathlon : une seule longue course dont le décor change ; chaque joueur choisit en une fois une équipe de trois animaux (une équipe par ligne en hauteur, par colonne en largeur : tout est visible sans défiler) ; dans la zone de passage, le bouton passe le témoin ; en dehors, on est ralenti un moment
- Chaque joueur a son bouton devant lui : à gauche, en bas ou à droite de l'écran. On règle les places au début de la partie, ou avant une course avec « Changer de place »
- Courses spéciales : obstacles, descente à ski, relais, triathlon, espace, nuit
- Noël (le village du père Noël, le royaume du pain d'épices) et Halloween (la forêt hantée, le village des citrouilles)
- 21 mondes, 347 concurrents, chacun avec son animation ; les métiers existent au masculin et au féminin, à parité dans les choix
- La première carte touchée par chaque joueur se présente : animation, cri ou bruit, puis nom ; les suivantes se sélectionnent simplement
- 30 secondes au plus pour choisir, avec une alerte à 10 et à 5 secondes ; ensuite le jeu choisit
- Écran figé : pas de zoom ni d'appui long, même avec plusieurs doigts
- Une musique d'accueil et une musique par monde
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
| `musique-*.mp3` | Musiques originales ou arrangées d'airs du domaine public (Jingle Bells, Deck the Halls, Grieg), instruments FluidR3 GM (Frank Wen, licence MIT) |
| `cris.mp3` | Cris et bruits des personnages (sources et licences dans `CREDITS.md`) |
| `voix.mp3` | Noms et phrases enregistrés (voix Piper « siwis », corpus SIWIS, CC BY 4.0) |
| `CREDITS.md` | Auteurs des sons |
| `sw.js` | Fonctionnement sans connexion |
| `apple-touch-icon.png` | Icône sur iPad et iPhone |
| `icon-*.png` | Icônes pour les autres appareils |

Les prénoms et les points sont enregistrés uniquement sur l'appareil utilisé.
