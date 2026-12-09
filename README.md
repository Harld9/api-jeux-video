# TP-Architecture-Api

# TP - API REST Jeux Vidéo

TP réalisé dans le cadre du cours Yboost.

L'objectif était de créer une API REST en TypeScript avec Node.js et Express pour gérer une collection de jeux vidéo, en suivant un pattern repository. Les données sont stockées dans SQLite, les routes sont documentées avec OpenAPI (Swagger) et testées avec Bruno.

## Architecture

Une requête passe par : route → contrôleur → service → repository → base SQLite.

- `routes/` : associe chaque route à son contrôleur
- `controllers/` : lit la requête et renvoie la réponse HTTP
- `services/` : vérifie les données et gère les erreurs
- `repositories/` : exécute les requêtes SQL
- `models/` : classe `Game` et interface `CreateGameInput`
- `database/` : connexion à SQLite et schéma de la base

Le pattern repository sépare les requêtes SQL du reste du code.

## Lancer le projet

```bash
npm install
npm run dev
```

La base `src/database/game.db` n'est pas versionnée : pour la recréer, il faut exécuter `src/database/schema.sql` dans DB Browser for SQLite.

- API : http://localhost:3000/api/games
- Swagger : http://localhost:3000/api/docs

## Routes

| Méthode | Route             | Rôle                    |
|---------|-------------------|-------------------------|
| GET     | `/api/games`      | Récupérer tous les jeux |
| GET     | `/api/games/{id}` | Récupérer un jeu        |
| POST    | `/api/games`      | Ajouter un jeu          |
| PUT     | `/api/games/{id}` | Modifier un jeu         |
| DELETE  | `/api/games/{id}` | Supprimer un jeu        |

Les erreurs renvoient `400` (données invalides), `404` (jeu introuvable) ou `500` (erreur serveur). La documentation complète est dans `docs/openapi.yaml`.

## Tests avec Bruno

La collection est dans `docs/bruno`. Il faut l'ouvrir dans Bruno, sélectionner l'environnement **Local** puis lancer la collection avec le Runner (serveur démarré).

La requête « Ajouter un jeu » enregistre l'id du jeu créé dans la variable `gameId`, utilisée ensuite pour récupérer, modifier et supprimer ce jeu. Les cas d'erreur sont aussi testés (sans titre, note trop grande, année en texte, JSON mal formé, id invalide, jeu inexistant).

## Difficultés rencontrées

- La correspondance entre `release_year` et `releaseYear` : au début, l'API renvoyait directement les noms des colonnes SQL.
