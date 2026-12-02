[English](README.md) · **Français**

# Flibuste

[![CI](https://github.com/anthohunt/flibuste/actions/workflows/ci.yml/badge.svg)](https://github.com/anthohunt/flibuste/actions/workflows/ci.yml)

**Un jeu de cartes de plis à annonces, sur téléphone, avec des bots entraînés par auto-jeu.**

Un projet personnel : un jeu web multijoueur complet, du moteur de règles aux bots. Le moteur est du TypeScript pur, partagé par le serveur, le client hors ligne et les bots ; les bots cherchent par échantillonnage Monte-Carlo des cartes cachées, et leurs poids ont été réglés par auto-jeu dans une arène reproductible.

<p align="center">
  <img src="docs/menu.jpg" width="300" hspace="6" vspace="6" alt="Écran d'accueil de Flibuste sur téléphone : titre, coffre au trésor illustré, boutons Jouer en solo et Jouer avec des amis">
  <img src="docs/demo.webp" width="300" hspace="6" vspace="6" alt="Une partie solo en cours contre trois bots : cartes jouées pli après pli, puis les scores de la manche (version anglaise)">
</p>

<details><summary>Version française</summary>

<p align="center"><img src="docs/demo.fr.webp" width="300" alt="Une partie solo en cours contre trois bots : cartes jouées pli après pli, puis les scores de la manche"></p>

</details>

*L'accueil et une vraie partie solo contre trois bots (vitesse ×1,5).*

## Utilisation

- **Solo.** Contre des bots de quatre niveaux (Facile, Normal, Difficile, Impitoyable) ou un profil sur mesure ; sans réseau.
- **Entre amis.** L'hôte crée une table et partage un code de six lettres ; de 2 à 8 joueurs (9 avec les numéros bonus) ; des bots peuvent compléter la table.
- **Rythme.** 30 s ou 2 min par tour, sans limite, ou « Au fil de l'eau » : chacun joue quand il peut et reçoit une notification à son tour.
- **Reprise.** Un téléphone fermé retrouve sa place ; après un redémarrage, le serveur rejoue la partie depuis son journal de coups.
- **Installation.** Appli web à ajouter à l'écran d'accueil, avec le son ; règles dans [`docs/REGLES.md`](docs/REGLES.md).

## Résultats

Mesurés par les fichiers du dépôt, pas estimés :

- **Bots.** Le bot entraîné bat le bot réglé à la main avec 61,9 % des points et 65,3 % des parties gagnées, sur 200 parties à graines fixes ([`duel.json`](tools/bots/weights/judge-final/duel.json)). Les quatre niveaux restent ordonnés (chacun bat celui du dessous, [`ladder.json`](tools/bots/weights/judge-final/ladder.json)), et le détecteur de « coups bêtes » n'en trouve aucun sur 1 000 décisions ([`stupid.json`](tools/bots/weights/judge-final/stupid.json)). Méthode : [`tools/bots/README.md`](tools/bots/README.md).
- **Tests.** 1 902 tests Vitest (782 moteur, 147 bots, 227 serveur, 739 client web, 7 arène), lancés par la [CI](.github/workflows/ci.yml) à chaque push ; chaque règle de [`docs/REGLES.md`](docs/REGLES.md) est un test de [`packages/engine/situations/`](packages/engine/situations).
- **Réseau de neurones (expérience).** Un petit réseau choisit la même carte que le bot Monte-Carlo dans 51,3 % des positions, entraîné sur 57 parties seulement ; le jeu ne l'utilise pas ([`tools/nn/README.md`](tools/nn/README.md)).

## Architecture

<p align="center"><img src="docs/architecture.svg" width="400" alt="Architecture de Flibuste : l'appli du téléphone envoie les coups aux salles de jeu par WebSocket ; le moteur de règles les vérifie, les bots choisissent leurs coups (règles ou recherche Monte-Carlo), SQLite note chaque coup, et la table repart vers chaque joueur"></p>

<details><summary>Diagramme en français</summary>

<p align="center"><img src="docs/architecture.fr.svg" width="400" alt="Architecture de Flibuste : l'appli du téléphone envoie les coups aux salles de jeu par WebSocket ; le moteur de règles les vérifie, les bots choisissent leurs coups (règles ou recherche Monte-Carlo), SQLite note chaque coup, et la table repart vers chaque joueur"></p>

</details>

## Lancer

- **État.** Pas en ligne pour le moment ; se lance en local avec Docker ou Node.js 22.
- **Docker.** Puis ouvrir http://localhost:8787.

  ```sh
  docker build -t flibuste .
  docker run -p 8787:8787 -v flibuste-data:/data flibuste
  ```

- **Node.js 22.** Réglages : [`.env.example`](.env.example), copié en `.env`. Puis ouvrir http://localhost:8787.

  ```sh
  corepack enable && pnpm install
  cp .env.example .env
  pnpm --filter @flibuste/web build
  pnpm --filter @flibuste/server start
  ```

- **Tests.** `pnpm test` lance les suites Vitest paquet par paquet (environ 8 minutes sur 4 cœurs) ; `pnpm typecheck` ; `pnpm e2e` compile le client et lance les parcours navigateur de `apps/web/e2e/` (Playwright, Chromium installé).
- **Code.** `packages/engine` règles, `packages/bots` bots, `apps/server` serveur, `apps/web` client, `tools/bots` arène et entraînement des poids, `tools/nn` expérience de réseau de neurones, `tools/art` et `tools/audio` dessin des cartes et encodage des sons.

## Limites

- L'interface et les règles sont uniquement en français.
- Pas en ligne : l'aperçu ci-dessus a été filmé sur l'ancienne version hébergée, dont les illustrations peintes ne sont pas dans ce dépôt.
- Les scores sont déclarés par l'appareil du joueur ; sans compte, le classement fait confiance au client dans des bornes raisonnables.
- Le réseau de neurones est une expérience : son script d'export n'est pas fourni et le jeu tourne sans lui.

## Licences

Code : Apache 2.0 ([`LICENSE`](LICENSE), [`NOTICE`](NOTICE)). Textes : CC BY 4.0 ([`LICENSE-docs`](LICENSE-docs)). Polices, sons, images : [`CREDITS.md`](CREDITS.md) ; les illustrations des cartes de l'aperçu viennent de l'ancienne version en ligne, ce dépôt fournit ses propres dessins, plus simples. Flibuste est un jeu indépendant, sans lien avec un éditeur de jeu de société.

---

**Anthony Hunt** · [ingevision.cloud](https://ingevision.cloud/?p=flibuste) · [LinkedIn](https://www.linkedin.com/in/anthony-hunt-3948a9196) · [GitHub](https://github.com/anthohunt)
