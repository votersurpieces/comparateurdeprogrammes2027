# Comparateur de programmes 2027

Site citoyen du collectif **Voter sur pièces** : [comparateurdeprogrammes2027.fr](https://comparateurdeprogrammes2027.fr).

Les programmes des candidatures à la présidentielle 2027 comparés thème par thème, avec les mêmes règles pour toutes et une source pour chaque fait. Le site ne donne aucune consigne de vote.

## Ce que contient ce dépôt

| Fichier | Contenu |
|---|---|
| `data.js` | Toutes les données : positions par thème, votes, budgets, thermomètres, devise. Chaque fait a sa source. |
| `app.js` | L'affichage et les règles de calcul : thermomètres, cocarde, ordre d'affichage. |
| `lfi.js`, `ne.js` | Le détail des programmes de La France insoumise et de Nouvelle Énergie. |
| `index.html`, `app.css`, `favicon.svg` | La page et sa mise en forme. |
| `build.py` | Fabrique le dossier `site/` : une page par adresse, `sitemap.xml`, `robots.txt`. |
| `site/` | La version en ligne, fabriquée par `build.py`. |

## Vérifier notre travail

- Les règles sont expliquées sur la page [Méthode](https://comparateurdeprogrammes2027.fr/a-propos/#methode) du site.
- Les grilles des thermomètres sont dans `data.js` (`TH` pour santé, pouvoir d'achat, services publics et climat, `DEV` pour la devise) et le calcul dans `app.js` (fonction `thOf`).
- Chaque modification est datée dans l'historique de ce dépôt et dans le journal des corrections du site.

## Signaler une erreur, contribuer

Écrivez à **votersurpieces@proton.me** ou ouvrez une *issue* sur ce dépôt. Toute candidature et toute personne citée dispose d'un droit de réponse.

## Fabriquer le site

```
pip install playwright
python3 build.py https://comparateurdeprogrammes2027.fr
```

Il faut Python 3 et Chrome ou Chromium (chemin à donner dans la variable `CHROME` si besoin). Pour regarder le site sans le fabriquer, ouvrez `index.html` dans un navigateur.

## Qui fait ce site

Le collectif Voter sur pièces : des citoyennes et citoyens bénévoles. Le code et la mise en page sont réalisés avec un assistant d'intelligence artificielle (Claude, d'Anthropic) ; le collectif décide de la structure et du contenu, choisit les sources, vérifie et tranche.

## Licences

- Code : licence MIT (fichier `LICENSE`).
- Textes et données : licence Creative Commons BY-SA 4.0.
