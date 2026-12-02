# Réseaux de neurones (`@flibuste/nn`)

Deux réseaux, entraînés sur des parties d'auto-jeu générées par les bots du dépôt.

| réseau | question | étiquette | pourquoi |
|---|---|---|---|
| `pari` | combien de plis cette main prendra-t-elle ? | les plis **réellement** pris à la fin de la manche | c'est la décision qui coûte le plus de points, et son étiquette est gratuite et objective |
| `coup` | quelle carte poser ? | la carte choisie par un bot Monte-Carlo cher | de l'**imitation** : jouer aussi bien pour un millième du coût — le défaut mesuré sur le serveur (les bots figeaient les tables en calculant sur la boucle d'événements) |

## 1. Générer les données

```bash
node tools/nn/build.mjs                       # bundle le générateur
node tools/nn/dist/generer.mjs --parties 2000 --graine nuit1 --sortie tools/nn/donnees \
     --niveau ruthless --echantillons 400
```

Le parallélisme se fait en **processus**, un par tranche de graines — le générateur est mono-thread et
Monte-Carlo est ce qui coûte :

```bash
for i in $(seq 0 29); do
  node tools/nn/dist/generer.mjs --parties 30000 --parts 30 --part $i --sortie donnees &
done
```

Chaque processus écrit ses propres fichiers (`pari.7.bin`, …) ; l'entraîneur les recolle tout seul.

## 2. Entraîner

Python 3.10+ avec PyTorch et NumPy (GPU conseillé) :

```bash
pip install -r tools/nn/requirements.txt
python tools/nn/entrainer.py --donnees tools/nn/donnees --sortie tools/nn/modeles --epoques 12
```

## Ce qu'il ne faut PAS casser

`src/encode.ts` fixe la traduction cartes → nombres. Si l'ordre des cases change entre l'entraînement et
l'usage, le modèle continue de tourner et dit n'importe quoi, **sans aucune erreur**. D'où
`VERSION_ENCODAGE`, écrite dans les données et dans le point de contrôle : à l'usage, on la compare.

## Résultats mesurés

Les deux réseaux entraînés sont dans `modeles/` (`pari.pt`, `coup.pt`) ; `modeles/resultats.json` garde les
chiffres de l'entraînement retenu. Ce que ce fichier prouve, et ce qu'il ne prouve pas :

- Le **coup** choisit la même carte que le bot Monte-Carlo imité (niveau Impitoyable) dans **51,3 %** des
  positions de validation (`"coup": 0.5126`). Ce n'est PAS « il joue aussi bien » : les coups où le maître
  hésite entre deux cartes équivalentes comptent comme des erreurs. La seule mesure qui tranche est un duel
  à l'arène (`tools/bots`).
- Ce point de contrôle vient d'un petit jeu de données : **57 parties** (2 650 lignes de pari, 10 220 de
  coup), loin des 2 000 à 30 000 parties des commandes ci-dessus.
- La mesure du réseau **pari** n'est pas enregistrée dans `resultats.json` : aucun chiffre n'est donc
  annoncé pour lui.

## Limites connues

- Le jeu ne lit pas les fichiers `.pt` : il attend un fichier binaire exporté (`FLIBUSTE_NET_PATH`, format
  décrit dans `packages/bots/src/net.ts`). Le script d'export n'est pas dans ce dépôt ; sans ce fichier, les
  bots jouent sans réseau (recherche Monte-Carlo seule), ce qui est le comportement par défaut.
- Les versions exactes de PyTorch et NumPy utilisées pour les points de contrôle publiés n'ont pas été notées.
