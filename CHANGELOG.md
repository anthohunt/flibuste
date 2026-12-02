# Changelog

## 1.1.0

Player-facing notes, translated from [`apps/web/src/lib/releaseNotes.ts`](apps/web/src/lib/releaseNotes.ts):

- Phone interface reworked: board proportions, more readable cards, hand without overlap, simpler navigation.
- Stronger bots: up to 256 simulations per decision for Impitoyable (60 before); the Normal level computes off the interface thread.
- Four difficulty levels (Facile, Normal, Difficile, Impitoyable), shared by solo and online games.
- Deck customisable card by card; custom modes saved on the device.
- Interactive tutorial in 13 lessons, with progress saved.
- Reworked sound: intro, quiet tavern background, softer card sounds, signature sounds for special cards.
- Clearer tricks and scores: first player announced, winner highlighted, last trick viewable, clearer round summary.
- Records kept on the device; online leaderboards split by mode and number of players.
- New art direction on the hosted version (its painted art is not part of this repository).

Repository (2 December 2026 review): CI workflow, measured results and limitations in the README, `.env` read by the server, `.dockerignore`, declared tool dependencies, package versions aligned on 1.1.0.
