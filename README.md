**English** · [Français](README.fr.md)

# Flibuste

[![CI](https://github.com/anthohunt/flibuste/actions/workflows/ci.yml/badge.svg)](https://github.com/anthohunt/flibuste/actions/workflows/ci.yml)

**A trick-taking card game with bids, played on a phone, with bots trained by self-play.** The game and its rules are in French.

A personal project: a complete multiplayer web game, from the rules engine to the bots. The rules engine is pure TypeScript shared by the server, the offline client and the bots; the bots search with Monte-Carlo sampling over the hidden cards, and their weights were tuned by self-play in a reproducible arena.

<p align="center">
  <img src="docs/menu.jpg" width="300" hspace="6" vspace="6" alt="Flibuste home screen on a phone: title, treasure chest illustration, Play solo and Play with friends buttons">
  <img src="docs/demo.webp" width="300" hspace="6" vspace="6" alt="A solo game in progress against three bots: cards played trick after trick, then the round scores">
</p>

<details><summary>French version</summary>

<p align="center"><img src="docs/demo.fr.webp" width="300" alt="Une partie solo en cours contre trois bots : cartes jouées pli après pli, puis les scores de la manche"></p>

</details>

*Home screen and a real solo game against three bots (1.5× speed).*

## Using it

- **Solo.** Against bots at four levels (Facile, Normal, Difficile, Impitoyable) or a custom profile; works without a network.
- **With friends.** The host creates a table and shares a six-letter code; 2 to 8 players (9 with the bonus numbers); bots can fill the table.
- **Pace.** 30 s or 2 min per turn, no limit, or *Au fil de l'eau*: each player plays when they can and gets a notification on their turn.
- **Resume.** A closed phone gets its seat back; after a server restart, the game is rebuilt from its move log.
- **Install.** Web app you add to the home screen, with sound; rules in [`docs/REGLES.md`](docs/REGLES.md).

## Results

Measured by the files in this repository, not estimated:

- **Bots.** The trained bot beats the hand-tuned one with 61.9 % of the points and 65.3 % of the games won, over 200 games with fixed seeds ([`duel.json`](tools/bots/weights/judge-final/duel.json)). The four levels stay ordered (each beats the one below, [`ladder.json`](tools/bots/weights/judge-final/ladder.json)), and the "obvious mistake" detector finds 0 in 1,000 decisions ([`stupid.json`](tools/bots/weights/judge-final/stupid.json)). Method: [`tools/bots/README.md`](tools/bots/README.md).
- **Tests.** 1,902 Vitest tests (782 engine, 147 bots, 227 server, 739 web client, 7 arena), run by [CI](.github/workflows/ci.yml) on every push; each rule in [`docs/REGLES.md`](docs/REGLES.md) is a test in [`packages/engine/situations/`](packages/engine/situations).
- **Neural network (experiment).** A small move network copies the Monte-Carlo bot's choice in 51.3 % of positions, trained on 57 games only; it is not used by the game ([`tools/nn/README.md`](tools/nn/README.md)).

## Architecture

<p align="center"><img src="docs/architecture.svg" width="400" alt="Flibuste architecture: the phone app sends moves to the game rooms over WebSocket; the rules engine checks them, bots choose their moves (rules or Monte Carlo search), SQLite logs every move, and the table is sent back to every player"></p>

<details><summary>French version</summary>

<p align="center"><img src="docs/architecture.fr.svg" width="400" alt="Architecture de Flibuste : l'appli du téléphone envoie les coups aux salles de jeu par WebSocket ; le moteur de règles les vérifie, les bots choisissent leurs coups (règles ou recherche Monte-Carlo), SQLite note chaque coup, et la table repart vers chaque joueur"></p>

</details>

## Run it

- **State.** Not hosted at the moment; runs locally with Docker or Node.js 22.
- **Docker.** Then open http://localhost:8787.

  ```sh
  docker build -t flibuste .
  docker run -p 8787:8787 -v flibuste-data:/data flibuste
  ```

- **Node.js 22.** Settings: [`.env.example`](.env.example), copied to `.env`. Then open http://localhost:8787.

  ```sh
  corepack enable && pnpm install
  cp .env.example .env
  pnpm --filter @flibuste/web build
  pnpm --filter @flibuste/server start
  ```

- **Tests.** `pnpm test` runs the Vitest suites one package at a time (about 8 minutes on 4 cores); `pnpm typecheck`; `pnpm e2e` builds the client and runs the browser journeys of `apps/web/e2e/` (Playwright, Chromium must be installed).
- **Code.** `packages/engine` rules, `packages/bots` bots, `apps/server` server, `apps/web` client, `tools/bots` bot arena and weight training, `tools/nn` neural network experiment, `tools/art` and `tools/audio` card drawing and sound encoding.

## Limitations

- The interface and the rules are in French only.
- Not hosted: the preview above was recorded on the former hosted version, whose painted card art is not in this repository.
- Scores are declared by the players' devices; there are no accounts, so the leaderboard trusts the client within sanity limits.
- The neural network is an experiment: its export script is not included and the game runs without it.

## Licenses

Code: Apache 2.0 ([`LICENSE`](LICENSE), [`NOTICE`](NOTICE)). Text: CC BY 4.0 ([`LICENSE-docs`](LICENSE-docs)). Fonts, sounds, images: [`CREDITS.md`](CREDITS.md); the card art in the preview comes from the former hosted version, this repository ships its own simpler drawings. Flibuste is an independent game, not affiliated with any board game publisher.

---

**Anthony Hunt** · [ingevision.cloud](https://ingevision.cloud/?lang=en&p=flibuste) · [LinkedIn](https://www.linkedin.com/in/anthony-hunt-3948a9196) · [GitHub](https://github.com/anthohunt)
