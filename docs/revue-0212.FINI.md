# Revue flibuste du 02/12/2026 : bilan

- Branche : https://github.com/anthohunt/flibuste/tree/revue-0212 (jamais fusionnée dans `main`)
- Audit : [`docs/audit-0212.md`](audit-0212.md) (47 critiques : 9 hautes, 19 moyennes, 19 basses)
- CI : workflow [`.github/workflows/ci.yml`](../.github/workflows/ci.yml). Premier run vert : https://github.com/anthohunt/flibuste/actions/runs/46907013489. Run sur le dernier commit de correction (`35b2561`), vert : https://github.com/anthohunt/flibuste/actions/runs/46910493312
- Tests : les 1 902 tests Vitest passent en local, paquet par paquet (782 moteur, 147 bots, 227 serveur, 739 web, 7 arène). Typecheck sans erreur, build web OK, serveur démarré avec `.env` (200 sur `/` et `/health`).

## Critiques de l'audit

| # | Critique | État |
|---|---|---|
| A1 | Règles et cartes reprises d'un jeu commercial, « propres à Flibuste » faux | **Fait en partie** : la phrase fausse de `docs/REGLES.md` est corrigée. **À valider par Anthony** : nommer ou non le jeu d'inspiration (avec « no affiliation »), renommer les cartes reprises telles quelles (Tigresse, Kraken, Baleine blanche, Butin, Sirène) et les identifiants internes (`pirateking`, `parrot`/`map`/`chest`/`roger`). Ces identifiants sont stockés dans les journaux de parties de la production : un renommage demande une migration. |
| A2 | Identifiants hérités du nom du jeu d'origine | **Fait** : `skUnderMermaid` devient `kingUnderMermaid`, `SK_NET_PATH` devient `FLIBUSTE_NET_PATH`, la docstring d'`entrainer.py` et la mention « extensions 2025 » sont corrigées. Geste de production : renommer `SK_NET_PATH` en `FLIBUSTE_NET_PATH` dans l'environnement du serveur, s'il était défini. |
| A3 | Aucune démo jouable | **À valider par Anthony** : publier le mode solo hors ligne (voir « Gestes de production »). |
| A4 | Captures venant de l'ancienne version hébergée | **À valider par Anthony** : le README le dit désormais clairement (section Limitations). Option : remplacer par une capture Playwright du build de ce dépôt. |
| A5 | Aucun résultat chiffré | **Fait** : section « Results » / « Résultats » ; chaque chiffre renvoie au fichier qui le prouve. |
| A6 | `pnpm test` échoue sur 4 cœurs | **Fait** : délai de 30 s pour les tests de bots qui jouent des parties entières, paquets testés un par un (`--workspace-concurrency=1`). Suite complète verte en local et en CI. |
| A7 | Pas de CI | **Fait** : workflow (installation, typecheck, tests, build web) et badge dans les deux README. gitleaks n'est pas branché (voir A26). |
| A8 | Liens Google Drive (page avec adresse mail personnelle) dans l'historique | **À valider par Anthony** : rendre privés ou supprimer les deux fichiers Drive `112cOo6Wz_…` et `1Xz3lLNJlhy…`. L'historique de `main` n'a pas été réécrit. |
| A9 | Pas de `.dockerignore` | **Fait** : `.git`, `node_modules`, `data`, `.env`, `dist`, modèles et docs exclus du contexte Docker. |
| A10 | README sans le pourquoi ni l'intérêt technique | **Fait** : un paragraphe d'introduction et un lien vers la méthode de l'arène. |
| A11 | Pas de section Limites | **Fait** : quatre limites dans chaque README. |
| A12 | Vitrine anglaise, jeu et règles uniquement en français | **Fait en partie** : dit dans les Limitations. **Non fait** : traduction de `REGLES.md` et de l'interface (choix de produit ; une traduction des règles a besoin de la relecture d'Anthony pour le vocabulaire du jeu). |
| A13 | `.env` jamais lu | **Fait** : `start` lance `tsx --env-file-if-exists=../../.env` ; vérifié. |
| A14 | `WEB_DIST` faux dans `.env.example` | **Fait** : chemins relatifs à `apps/server` (`../web/dist`, `../../data`), README simplifié (`cp .env.example .env`). |
| A15 | Commandes de l'arène fausses depuis la racine | **Fait** : « depuis `tools/bots` » et commandes vérifiées (`node dist/arena.mjs duel …`). |
| A16 | Chiffre du réseau « pari » non prouvé | **Fait** : README de `tools/nn` réécrit, seul le chiffre mesuré (51,3 % sur 57 parties) est annoncé. |
| A17 | Dépendances Python non déclarées | **Fait** : `tools/nn/requirements.txt` et commande d'installation. Versions non épinglées : celles des points de contrôle publiés n'ont pas été notées. |
| A18 | `exporter.py` absent, `.pt` lus par aucun code | **Fait en partie** : la limite est documentée (`tools/nn/README.md`, `net.ts`). **À valider par Anthony** : ajouter le script d'export s'il existe, ou sortir les `.pt` (7,2 Mo) vers une release. |
| A19 | `esbuild` non déclaré dans les outils | **Fait** : devDependency de `tools/bots` et `tools/nn`, chargement direct ; les deux bundles se construisent. |
| A20 | `deploy.sh` cité mais absent | **Fait** : le commentaire dit que le script de déploiement est hors du dépôt. |
| A21 | Image Docker de production lourde (tsx, devDependencies, root) | **Non fait** : pas de démon Docker ici pour vérifier une nouvelle image ; une image non testée serait pire. Proposition : `pnpm --filter @flibuste/server build`, `pnpm deploy --prod`, `CMD ["node","dist/index.js"]`, `USER node`. |
| A22 | « le Albatros » | **Fait** : « l'Albatros » dans le moteur, le tutoriel et une leçon, test mis à jour. |
| A23 | Mélange français / anglais dans les noms | **Fait en partie** : fichiers de test serveur renommés (A24). **Non fait** : renommage général des fichiers et identifiants (`tools/nn/entrainer.py`, `donnees/`, tests web en français) : gros diff sans gain fonctionnel, à décider. |
| A24 | Références à des lots de travail privés | **Fait en partie** : `wave3a/4/6`, `ext2` renommés d'après leur comportement, en-têtes nettoyés, numéros de tickets privés retirés. **Non fait** : les codes « PERF-n », « vague n » restants dans les commentaires (73 fichiers). |
| A25 | Prénom d'un testeur réel dans le code | **Fait** : commentaires réécrits (« retour de test ») ; le prénom fictif « Ambre » le remplace dans les tests et le placeholder (« Ambre le Joyeux ») ; un test contenait aussi un nom de famille, remplacé. |
| A26 | Ni ESLint, ni Prettier | **Non fait** : un formatage de tout le dépôt produirait un diff massif ; à décider. gitleaks en CI à ajouter en même temps. |
| A27 | Versions incohérentes, aucune release | **Fait** : tous les `package.json` en 1.1.0. **À valider par Anthony** : tag `v1.1.0` et release (voir plus bas). |
| A28 | Historique sans valeur démonstrative | **Fait en partie** : `CHANGELOG.md` (1.1.0, tiré des notes de version de l'appli). L'historique lui-même n'est pas réécrit. |
| A29 | Messages de commit mélangés, doublon | **Fait pour la suite** : tous les commits de cette branche sont en anglais, un par intention. L'historique existant n'est pas réécrit. |
| A30 | Branche `refonte` et PR Dependabot #1 abandonnées | **À valider par Anthony** : supprimer `refonte` (déjà fusionnée) ; PR #1 (vitest 4.1.11) : passage de version majeure, voir sécurité plus bas. |
| A31 | Dépôt alourdi par l'historique | **Non fait** : demande une réécriture de l'historique de `main`, exclue. |
| A32 | Topics pauvres, profil communautaire 42 % | **À valider par Anthony** : topics proposés plus bas. SECURITY.md non ajouté : il faudrait une adresse de contact, choix d'Anthony. |
| A33 | Aperçu anglais de moindre qualité | **Non fait** : la source vidéo n'est pas dans le dépôt. |
| A34 | Pas de commande e2e | **Fait** : `pnpm e2e` (build puis `playwright test`) ; non lancée ici en entier (≈ 60 fichiers, plusieurs minutes chacun). |
| A35 | « Vitest, each package » inexact | **Fait** : phrase des tests réécrite. |
| A36 | « Flibuste Online » sur l'écran d'accueil | **À valider par Anthony** : c'est le logo du jeu ; à garder ou à retirer tant que rien n'est hébergé. |
| A37 | `REGLES.md` titre anglais, nom français | **Non fait** : renommer le fichier casse les liens externes (site, partages) ; à faire avec A12. |
| A38 | Français sans accents | **Fait** pour les endroits cités (`judge.sh`, README de l'arène, `seats.ts`, `net.ts`, `hard-pool.ts`, `app.css`). D'autres commentaires sans accents subsistent. |
| A39 | Tickets inexistants cités | **Fait** : « ticket #4 », « rapport #9/#10/#15 » remplacés. |
| A40 | Fichiers géants (`Table.svelte` 1 771 lignes) | **Non fait** : refactoring risqué sans les e2e complets. |
| A41 | Caractères de contrôle bruts dans un test | **Fait** : séquences `\u0000`…, le fichier redevient du texte. |
| A42 | Variables d'environnement non documentées | **Fait** : toutes listées avec leur défaut dans `.env.example`. |
| A43 | Avertissement « Ignored build scripts: esbuild » | **Fait** : `esbuild` dans `onlyBuiltDependencies`. |
| A44 | Ni `engines` ni `.nvmrc` | **Fait**. |
| A45 | Fichiers d'étude et `.gitignore` révélateur | **Fait en partie** : entrées privées retirées du `.gitignore`. **À valider par Anthony** : supprimer `apps/web/e2e/shots.spec.ts`, `table-study.spec.ts`, `playtest-audit.ts` et `history-run2b.jsonl` (peut-être encore utiles). |
| A46 | « Aucun entraînement ici » mais `train.mjs` présent | **Fait** : le README de l'arène présente `train.mjs`. |
| A47 | Jetons des joueurs en clair dans SQLite | **Non fait** : il faut une migration de la base de production (hacher les jetons existants) ; à planifier avec Anthony. |

Ajout hors audit : `pnpm audit` signalait une faille « high » sur `ws` < 8.23.0, dépendance d'exécution du serveur : **fait**, passage à `ws` 8.23.1, 227 tests serveur verts. Les autres alertes (vitest, tinypool, glob/minimatch/cross-spawn via `vite-plugin-pwa`, terser) ne touchent que les outils de développement ; vitest demande un passage en version 4 (PR Dependabot #1), **à valider par Anthony**.

## Réglages GitHub proposés (non appliqués)

- **Description** : `Trick-taking card game with bids for phones: TypeScript rules engine, Monte-Carlo bots tuned by self-play, multiplayer over WebSocket (game in French).`
- **Topics** : ajouter `svelte`, `websocket`, `monte-carlo`, `game-ai`, `multiplayer`, `trick-taking`, `self-play`, `sqlite` (garder `card-game`, `pwa`, `typescript`).
- **Site (homepage)** : `https://ingevision.cloud/?lang=en&p=flibuste`, ou l'adresse de la démo solo si elle est publiée.
- **Release** : tag `v1.1.0` sur le commit de fusion, notes = `CHANGELOG.md`.
- **Branches et PR** : supprimer `refonte` ; décider de la PR #1 (vitest 4).

## Gestes de production à valider

1. Fichiers Google Drive des anciennes vidéos : les passer en privé ou les supprimer (A8).
2. Si `SK_NET_PATH` est défini sur le serveur, le renommer `FLIBUSTE_NET_PATH` avant de déployer cette branche.
3. Le script de démarrage lit maintenant `.env` dans le dossier du dépôt s'il existe : vérifier qu'aucun `.env` oublié sur le serveur ne remplace les variables du conteneur (Docker exclut `.env` de l'image).
4. Démo (A3) : publier le client en mode solo, par exemple sur GitHub Pages, puis mettre le lien en tête du README et dans « homepage ».
5. Fusion : relire la branche, puis fusionner `revue-0212` dans `main` vous-même.
