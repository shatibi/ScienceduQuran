# Quiz Sciences du Coran (Niveau 2, Semestre 1)

Quiz de révision de 100 questions, tirées du manuel « Sciences du Coran » (U. Mathieu) et des slides du cours.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | La page du quiz |
| `style.css` | La mise en forme |
| `app.js` | La logique (tirage au hasard, correction, score) |
| `questions.js` | **La banque de questions** : c’est le seul fichier à modifier pour ajouter ou corriger des questions |

## Mettre en ligne sur GitHub Pages

1. Crée un dépôt sur GitHub (par exemple `quiz-sciences-du-coran`).
2. Envoie les 4 fichiers à la racine du dépôt (bouton **Add file → Upload files**).
3. Va dans **Settings → Pages**. Dans « Build and deployment », choisis **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. Après une minute environ, le quiz est en ligne à l’adresse `https://<ton-pseudo>.github.io/quiz-sciences-du-coran/`.

Tu peux aussi ouvrir `index.html` directement sur ton ordinateur : tout fonctionne sans serveur.

## Ajouter une question

Dans `questions.js`, copie une ligne `Q(...)` existante et modifie-la :

```js
Q("1.2", "Énoncé de la question ?",
  ["Choix A", "Choix B", "Choix C", "Choix D"],
  [0, 2],                       // bonnes réponses : 0 = A, 1 = B, 2 = C, 3 = D
  "Explication affichée après la réponse.",
  "Manuel 1.2"),
```

Les identifiants de partie sont listés en haut du fichier (`intro`, `1.1` à `1.6`, `2.0` à `2.5`).
