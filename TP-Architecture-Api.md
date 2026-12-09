# TP noté — Développer une API REST avec TypeScript, Node.js, Express et SQLite

- **Niveau** Extrême
- **Durée indicative** Beaucoup
- **Évaluation** /20
- **Thème** Gestion d'une collection de jeux vidéo

---

# Présentation du TP

Vous allez concevoir et développer une API REST permettant de gérer une collection de jeux vidéo.

Votre API devra permettre de :

- Consulter la liste des jeux.
- Consulter un jeu en particulier.
- Ajouter un nouveau jeu.
- Modifier un jeu existant.
- Supprimer un jeu.

Le projet sera développé avec les technologies suivantes :

| Technologie       | Utilisation                                |
|-------------------|--------------------------------------------|
| TypeScript        | Langage de programmation                   |
| Node.js           | Environnement d'exécution                  |
| Express           | Création du serveur et des routes HTTP     |
| SQLite            | Stockage des données dans un fichier local |
| OpenAPI / Swagger | Documentation de l'API                     |
| Bruno             | Tests des routes de l'API                  |

Une API permet à un client, comme Bruno, de demander une action à un serveur. Une requête HTTP combine une méthode, une URL et, selon l’opération, des données. Le serveur renvoie un code HTTP et, selon le cas, des données au format JSON. CRUD désigne les quatre opérations sur les données : créer, lire, modifier et supprimer.

Le TP est organisé en quatre grandes étapes, précédées d'une étape de préparation de l'environnement. Les commandes sont à saisir dans le terminal et les blocs de code à copier dans les fichiers indiqués.

Vous devez obtenir une API fonctionnelle, comprendre le rôle de chaque composant et pouvoir expliquer vos choix techniques.

> **Votre démarche compte dans la note.** 
> Posez vos questions, montrez vos essais et expliquez ce qui vous bloque. 
> Les questions et les efforts observés pendant le TP seront valorisés. 
> Vous pouvez utiliser l’IA comme outil de travail. Vérifiez ses propositions et assurez-vous de pouvoir expliquer vos choix. 
> Une fois les bases maîtrisées, vous pouvez proposer une amélioration personnelle et la tester. Votre créativité sera également très valorisée.

---

# Travail à rendre

Remettez un dépôt Git contenant les éléments suivants.

1. Le code source TypeScript complet de l’API et ses cinq opérations de gestion des jeux.
2. Les fichiers `package.json`, `package-lock.json` et `tsconfig.json`.
3. La documentation OpenAPI dans `docs/openapi.yaml`.
4. Le schéma `src/database/schema.sql` et le code de connexion à SQLite. Le schéma permet de recréer la table au besoin.
5. Le dossier de la collection Bruno, avec `bruno.json`, les requêtes `.bru` et l’environnement de test.

## Exigences Git

- Faites des commits réguliers au fil du TP, avec des messages qui décrivent les changements.
- Versionnez le fichier `.gitignore` avec les exclusions indiquées à la section 0.6.
- Après une étape qui fonctionne, par exemple après la configuration initiale, utilisez `git add .` puis `git commit -m "Configurer le projet TypeScript"`. `git add .` prépare les fichiers pour le commit, qui enregistre une version du projet.

## Exigences d’architecture

Respectez l’arborescence de la section 0.6 et répartissez le code dans `src/` selon les responsabilités suivantes.

| Fichier ou dossier | Responsabilité                                            |
|--------------------|-----------------------------------------------------------|
| `server.ts`        | Démarrer le serveur HTTP                                  |
| `app.ts`           | Configurer Express, Swagger UI et la gestion des erreurs  |
| `config/`          | Centraliser la configuration du projet                    |
| `routes/`          | Associer les méthodes et les chemins HTTP aux contrôleurs |
| `controllers/`     | Lire les requêtes et construire les réponses HTTP         |
| `services/`        | Appliquer les règles métier et valider les données        |
| `repositories/`    | Exécuter les requêtes SQL                                 |
| `database/`        | Gérer la connexion et l’initialisation de SQLite          |
| `models/`          | Définir le modèle `Game` et le type `CreateGameInput`     |

---

# Étape 0 — Installation et préparation de l'environnement

Cette étape doit être réalisée avant de commencer le développement.

Si certains outils sont déjà installés sur votre machine, vérifiez simplement leur version.

## 0.1 — Installer Node.js et npm

Node.js exécute le JavaScript en dehors du navigateur. npm installe et gère les dépendances du projet.

1. Rendez-vous sur le site officiel : https://nodejs.org/
2. Téléchargez la version **LTS** (version recommandée).
3. Lancez l'installation en conservant les options par défaut.
4. Ouvrez un terminal (PowerShell sous Windows ou Terminal sous macOS/Linux).
5. Vérifiez l'installation :

```bash
node --version
npm --version
```

Les deux commandes doivent afficher un numéro de version.

**À comprendre :**

- `node` permet d'exécuter du code JavaScript côté serveur.
- `npm` permet d'installer et de gérer les dépendances d'un projet.
- Le fichier `package.json` contient les informations et dépendances du projet.

## 0.2 — Installer les outils nécessaires

Installez [DB Browser for SQLite](https://sqlitebrowser.org/dl/) et vérifiez que Git est disponible avec
`git --version`.

Vous utiliserez DB Browser pour :

- Créer et ouvrir votre base de données.
- Visualiser les tables et leurs colonnes.
- Exécuter des requêtes SQL.
- Consulter les données enregistrées.
- Vérifier les résultats des opérations CRUD.

## 0.3 — Créer le projet

Ouvrez un terminal et placez-vous dans le dossier où vous souhaitez créer votre projet.

Exécutez les commandes suivantes :

```bash
mkdir api-jeux-video
cd api-jeux-video
npm init -y
git init
```

`npm init -y` crée le fichier `package.json` et `git init` initialise le dépôt.

Ouvrez le dossier `api-jeux-video` dans votre éditeur. 
Lancez les commandes `npm` et `git` depuis ce dossier, au même niveau que `package.json`. 

## 0.4 — Installer les dépendances

Installez les bibliothèques nécessaires :

```bash
npm install express better-sqlite3 swagger-ui-express yaml
```

Puis installez les dépendances de développement :

```bash
npm install -D typescript tsx @types/node @types/express @types/better-sqlite3 @types/swagger-ui-express
```

Voici le rôle des principales dépendances :

| Dépendance           | Utilité                                                    |
|----------------------|------------------------------------------------------------|
| `express`            | Création du serveur HTTP et des routes                     |
| `better-sqlite3`     | Communication avec la base SQLite                          |
| `swagger-ui-express` | Affichage de Swagger UI                                    |
| `yaml`               | Lecture du fichier OpenAPI YAML                            |
| `typescript`         | Vérification et compilation du code TypeScript             |
| `tsx`                | Exécution des fichiers TypeScript pendant le développement |
| `@types/...`         | Fourniture des types TypeScript des bibliothèques          |

> Si l’installation de `better-sqlite3` échoue sous Windows, vérifiez que vous utilisez une version LTS de Node.js.
> Certaines configurations peuvent nécessiter les outils de compilation C++ de Visual Studio.

## 0.5 — Configurer TypeScript

Créez `tsconfig.json` à la racine du projet avec la configuration suivante.

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": "src",
    "outDir": "dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  },
  "include": [
    "src/**/*.ts"
  ]
}
```

Dans le `package.json` existant, ajoutez la clé `type` et remplacez la valeur de `scripts`. Voici les deux clés à intégrer à l’intérieur des accolades du fichier. Gardez les autres clés, notamment `dependencies` et `devDependencies`, et séparez les propriétés par des virgules.

```json
{
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

**À comprendre :**

- `dev` démarre le serveur en mode développement.
- `build` compile le code TypeScript.
- `start` démarre la version compilée de l’application après un `npm run build`.

## 0.6 — Organiser le projet

Créez l'arborescence suivante :

```text
api-jeux-video/
│
├── src/
│   ├── config/
│   │   └── paths.ts
│   ├── controllers/
│   ├── database/
│   │   ├── database.ts
│   │   └── schema.sql
│   ├── models/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── app.ts
│   └── server.ts
│
├── docs/
│   └── openapi.yaml
│
├── .gitignore
├── package.json
└── tsconfig.json
```

Créez également un fichier `.gitignore` :

```gitignore
node_modules/
dist/
.env
*.db
*.db-wal
*.db-shm
*.sqlite
```

---

# Étape 1 — Concevoir et créer la base de données

## 1.1 — Comprendre le besoin

Votre application doit permettre de gérer une collection de jeux vidéo.

Chaque jeu possède les informations suivantes :

| Champ         | Type attendu   | Contraintes                                |
|---------------|----------------|--------------------------------------------|
| `id`          | Nombre entier  | Identifiant unique, généré automatiquement |
| `title`       | Texte          | Obligatoire                                |
| `editor`      | Texte          | Obligatoire                                |
| `releaseYear` | Nombre entier  | Année de sortie, de 1950 à 2100 inclus     |
| `genre`       | Texte          | Obligatoire                                |
| `rating`      | Nombre décimal | Note comprise entre 0 et 10 inclus         |

> SQLite génère l’identifiant. Avant l’enregistrement, l’API vérifie que le titre est renseigné et que la note est
> comprise entre 0 et 10.

## 1.2 — Créer la base SQLite avec DB Browser

Utilisez **DB Browser for SQLite** pour créer la base `src/database/game.db`.

1. Ouvrez DB Browser for SQLite.
2. Cliquez sur « Nouvelle base de données ».
3. Enregistrez le fichier sous `src/database/game.db`.
4. Créez la table `games` en exécutant le SQL ci-dessous dans l’onglet « Exécuter le SQL ». Le tableau décrit les colonnes que la requête crée.

| Colonne      | Type    | Contraintes                |
|--------------|---------|----------------------------|
| id           | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| title        | TEXT    | NOT NULL                   |
| editor       | TEXT    | NOT NULL                   |
| release_year | INTEGER | NOT NULL                   |
| genre        | TEXT    | NOT NULL                   |
| rating       | REAL    | NOT NULL                   |

Ajoutez une contrainte `CHECK` pour garantir que la note est comprise entre 0 et 10.

Vous pouvez créer la table et ses contraintes en exécutant la requête suivante dans l'onglet « Exécuter le SQL ».
Conservez cette requête dans `src/database/schema.sql` pour pouvoir recréer la table.

```sql
CREATE TABLE IF NOT EXISTS games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    editor TEXT NOT NULL,
    release_year INTEGER NOT NULL,
    genre TEXT NOT NULL,
    rating REAL NOT NULL CHECK (rating >= 0 AND rating <= 10)
);
```

Une fois la table créée, cliquez sur « Enregistrer les modifications » dans DB Browser. L’API ouvre ce même fichier `game.db`.

> La clé primaire identifie chaque jeu, SQLite génère l’identifiant et la contrainte `CHECK` limite la note à
> l’intervalle de 0 à 10.

## 1.3 — Ajouter des données de test

Insérez manuellement dix jeux de démonstration. Voici trois suggestions pour commencer.

| Titre                                   | Éditeur          | Année | Genre           | Note |
|-----------------------------------------|------------------|------:|-----------------|-----:|
| The Legend of Zelda: Breath of the Wild | Nintendo         |  2017 | Action-aventure |  9.7 |
| Minecraft                               | Mojang           |  2011 | Sandbox         |  9.0 |
| Hades                                   | Supergiant Games |  2020 | Roguelike       |  9.2 |

Dans l’onglet « Exécuter le SQL », écrivez et exécutez vos requêtes `INSERT INTO`, puis enregistrez les modifications. 
En SQL, entourez le texte d’apostrophes et écrivez les nombres décimaux avec un point. La colonne `id` est remplie automatiquement.

```sql
INSERT INTO games (title, editor, release_year, genre, rating)
VALUES (...);
```

Exécutez `SELECT COUNT(*) FROM games;` pour vérifier que la table contient dix lignes. Exécutez ensuite `SELECT * FROM games;` pour afficher les jeux.

## 1.4 — Créer le modèle TypeScript

Dans `src/models/game.model.ts`, définissez la classe `Game` avec les propriétés suivantes.

- `id`
- `title`
- `editor`
- `releaseYear`
- `genre`
- `rating`

Créez également une interface ou un type `CreateGameInput` représentant les données nécessaires à la création d'un jeu.

Dans TypeScript, utilisez `number` pour les nombres entiers et décimaux, et `string` pour le texte. SQLite génère l’identifiant à l’insertion. Excluez donc `id` du type `CreateGameInput`.

> Le repository fait la correspondance entre la colonne SQL `release_year` et la propriété TypeScript `releaseYear`.

## 1.5 — Créer le repository

Dans `src/database/database.ts`, ouvrez la base `src/database/game.db` avec `better-sqlite3` et exportez la connexion. 
Utilisez `path.join(projectRoot, 'src/database/game.db')` pour construire le chemin, avec `projectRoot` défini à la section 3.1. 
Pour recréer la base, exécutez `src/database/schema.sql` dans DB Browser, puis saisissez les jeux comme à la section 1.3.

Dans `src/repositories/game.repository.ts`, utilisez cette connexion pour implémenter les opérations suivantes.

- Récupérer tous les jeux.
- Récupérer un jeu à partir de son identifiant.
- Ajouter un jeu.
- Modifier un jeu.
- Supprimer un jeu.

Utilisez des requêtes SQL préparées (*prepared statements*) avec des paramètres.

Par exemple, préparez `SELECT * FROM games WHERE id = ?` avec `db.prepare(...)`, puis passez l’identifiant à la méthode `.get(id)`. `.all()` récupère plusieurs lignes et `.run(...)` exécute une écriture. Le caractère `?` réserve une place pour une valeur. 
Passez cette valeur séparément afin d’éviter de concaténer les données du client dans le SQL.

Exemple : 
```ts
db.prepare('INSERT INTO games (title, editor, release_year, genre, rating) VALUES (@title, @editor, @releaseYear, @genre, @rating)');
```

---

# Étape 2 — Documenter l'API avec OpenAPI / Swagger

## 2.1 — Comprendre OpenAPI et Swagger

OpenAPI est un format permettant de décrire une API.

Il permet notamment de définir :

- Les routes disponibles.
- Les méthodes HTTP.
- Les paramètres attendus.
- Les données envoyées.
- Les réponses possibles.
- Les erreurs pouvant être retournées.

Swagger UI affiche cette documentation dans une interface web et permet de tester les routes depuis le navigateur.

## 2.2 — Créer le fichier OpenAPI

Créez le fichier `docs/openapi.yaml` pour décrire votre API conformément à la spécification OpenAPI.

Votre documentation doit contenir :

- Le titre : `API Jeux Vidéo`.
- Une version.
- Une description.
- L'adresse locale du serveur.
- Les cinq routes CRUD.
- Les schémas `Game` et `CreateGameInput`.
- Les paramètres et les codes de réponse pertinents.

Voici les routes à documenter :

| Méthode | Route             | Rôle                    |
|---------|-------------------|-------------------------|
| GET     | `/api/games`      | Récupérer tous les jeux |
| GET     | `/api/games/{id}` | Récupérer un jeu        |
| POST    | `/api/games`      | Ajouter un jeu          |
| PUT     | `/api/games/{id}` | Modifier un jeu         |
| DELETE  | `/api/games/{id}` | Supprimer un jeu        |

`{id}` en OpenAPI et `:id` en Express désignent le même paramètre d’URL. Pour consulter le jeu numéro 3, le client envoie `GET /api/games/3`.

Pour chaque route, documentez :

- Son objectif.
- Ses paramètres éventuels.
- Son corps de requête, lorsqu'il existe.
- Les réponses de succès.
- Les erreurs possibles (`400`, `404`, `500`).

Copiez ce squelette dans `docs/openapi.yaml`, puis complétez les indications `TODO`.

```yaml
openapi: 3.0.3

info:
  title: API Jeux Vidéo
  version: 1.0.0
  description: API de gestion d'une collection de jeux vidéo.

servers:
  - url: http://localhost:3000

paths:
  /api/games:
    get:
      summary: Récupérer tous les jeux
      responses:
        '200':
          description: Liste des jeux récupérée avec succès.
          # TODO : décrire le tableau JSON d'objets Game.
        # TODO : ajouter les réponses d'erreur pertinentes.
    post:
      summary: Ajouter un jeu
      # TODO : ajouter le corps JSON à partir de CreateGameInput.
      responses:
        '201':
          description: Jeu créé.
          # TODO : décrire le jeu renvoyé.
        # TODO : ajouter les réponses d'erreur pertinentes.

  /api/games/{id}:
    parameters:
      - name: id
        in: path
        required: true
        schema:
          type: integer
    get:
      summary: Récupérer un jeu
      responses:
        '200':
          description: Jeu trouvé.
          # TODO : décrire le jeu renvoyé.
        # TODO : ajouter les réponses d'erreur pertinentes.
    put:
      summary: Modifier un jeu
      # TODO : ajouter le corps JSON à partir de CreateGameInput.
      responses:
        '200':
          description: Jeu modifié.
          # TODO : décrire le jeu renvoyé.
        # TODO : ajouter les réponses d'erreur pertinentes.
    delete:
      summary: Supprimer un jeu
      responses:
        '204':
          description: Jeu supprimé.
        # TODO : ajouter les réponses d'erreur pertinentes.

components:
  schemas:
    Game:
      type: object
      # TODO : définir les propriétés du jeu, y compris son identifiant.
    CreateGameInput:
      type: object
      # TODO : définir les champs attendus et indiquer lesquels sont obligatoires.
```

Pour référencer un schéma dans un corps JSON, utilisez `$ref: '#/components/schemas/Game'` ou
`$ref: '#/components/schemas/CreateGameInput'` selon le cas.

**Attention :** l'indentation est importante en YAML. Une mauvaise indentation peut empêcher la lecture du fichier.

## 2.3 — Afficher Swagger dans Express

Vous devez maintenant configurer Swagger UI dans votre application Express.

La documentation doit être accessible à l’adresse `http://localhost:3000/api/docs`.

Vous devrez :

1. Lire le fichier `docs/openapi.yaml`.
2. Convertir le contenu YAML en objet JavaScript.
3. Transmettre cet objet à `swagger-ui-express`.
4. Exposer l'interface sur la route `/api/docs`.

**Aide :**

Les bibliothèques `yaml` et `swagger-ui-express` sont déjà installées.

> La documentation Swagger doit refléter les paramètres, les données et les codes HTTP réellement utilisés par l’API.

---

# Étape 3 — Développer l'API REST

Vous allez maintenant connecter les différentes parties du projet.

## 3.1 — Configurer l’application et démarrer le serveur Express

Dans `src/app.ts`, vous devez :

- Créer une application Express.
- Activer le middleware permettant de lire les corps de requête JSON.
- Configurer les routes de l'API.
- Configurer Swagger.
- Ajouter une route `GET /` qui confirme que l’API fonctionne.

Dans `src/server.ts`, importez l’application et démarrez le serveur sur le port `3000` par défaut. La route d’accueil
est accessible à l’adresse `http://localhost:3000/`.

Dans `src/config/paths.ts`, exportez le chemin de la racine du projet. Ce chemin permet de retrouver la documentation
OpenAPI et la base SQLite quel que soit le dossier depuis lequel vous lancez le serveur.

```ts
import {fileURLToPath} from 'node:url';

export const projectRoot = fileURLToPath(new URL('../../', import.meta.url));
```

### Démarrage du serveur dans `server.ts`

```ts
// Démarre le serveur HTTP sur le port configuré et signale les erreurs de démarrage.

import {app} from './app.js';

// Utiliser le port 3000, sauf si la variable PORT indique un autre port.
const port = Number(process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error('PORT doit être un entier entre 0 et 65535');
}

// Démarrer le serveur. Cette fonction s'exécute lorsqu'il est prêt.
const server = app.listen(port, () => {
    // Avec PORT=0, Node choisit un port libre pour les tests automatisés.
    const address = server.address();
    if (address === null || typeof address === 'string') return;

    console.log('API : http://localhost:' + address.port + '/api/games');
    console.log('Swagger : http://localhost:' + address.port + '/api/docs');
});

// Afficher un message si le serveur ne peut pas démarrer (port occupé, etc.).
server.on('error', (error) => {
    console.error('Impossible de démarrer le serveur :', error.message);
    process.exitCode = 1;
});
```

### Configuration d’Express dans `app.ts`

L’exemple suivant importe le routeur et la classe `HttpError` que vous définirez dans les sections suivantes. 
Vous pourrez démarrer le serveur une fois ces modules en place.

```ts
// Configure Express, les routes, la documentation Swagger et la gestion des erreurs.

import express from 'express';
import type {Request, Response, NextFunction} from 'express';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yaml';
import fs from 'node:fs';
import path from 'node:path';
import {projectRoot} from './config/paths.js';
import {gameRoutes} from './routes/game.routes.js';
import {HttpError} from './services/game.service.js';

// 1. Créer l'application et lui permettre de lire les requêtes JSON.
export const app = express();
app.use(express.json());

// 2. Ajouter une page d'accueil pour vérifier que l'API fonctionne.
app.get('/', (_req, res) => {
    res.json({message: 'API Jeux Vidéo opérationnelle'});
});

// 3. Lire la documentation et l'afficher avec Swagger.
const swaggerPath = path.join(projectRoot, 'docs/openapi.yaml');
const swaggerText = fs.readFileSync(swaggerPath, 'utf8');
const document = YAML.parse(swaggerText);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(document));

// 4. Brancher les cinq routes de gestion des jeux.
app.use('/api/games', gameRoutes);

// 5. Répondre 404 si aucune route ne correspond à l'URL demandée.
app.use((_req, res) => {
    res.status(404).json({error: 'Route introuvable'});
});

// Certaines erreurs Express contiennent aussi un type et un code HTTP.
interface RequestError extends Error {
    type?: string;
    status?: number;
}

// 6. Gérer les erreurs après les routes.
// Express reconnaît un gestionnaire d'erreurs à ses QUATRE paramètres.
function handleError(err: RequestError, _req: Request, res: Response, _next: NextFunction) {
    if (err instanceof HttpError) {
        res.status(err.status).json({error: err.message, details: err.details});
        return;
    }
    if (err.type === 'entity.parse.failed') {
        res.status(400).json({error: 'JSON invalide'});
        return;
    }
    if (err.status && err.status >= 400 && err.status < 500) {
        let message = 'Requête invalide';
        if (err.status === 413) {
            message = 'Corps de requête trop volumineux';
        }
        res.status(err.status).json({error: message});
        return;
    }
    console.error(err);
    res.status(500).json({error: 'Erreur interne du serveur'});
}

app.use(handleError);
```

## 3.2 — Respecter une architecture claire

Appuyez-vous sur le tableau des exigences d’architecture en début de TP. Dans `src/routes/game.routes.ts`, exportez le
routeur `gameRoutes` et associez les cinq opérations aux fonctions de `src/controllers/game.controller.ts`. Les
contrôleurs appellent le service, qui valide les données avant de déléguer les opérations SQL au repository.

Pour déclarer les routes, créez le routeur avec `Router()` importé depuis `express`. 
Dans ce routeur, utilisez les chemins `/` et `/:id`. `app.use('/api/games', gameRoutes)` ajoute déjà le préfixe `/api/games`. 
Dans un contrôleur, `req.params.id` contient l’identifiant sous forme de texte, `req.body` contient le JSON reçu et `res.status(201).json(game)` envoie une réponse avec le code `201`.

Commencez par une route complète, par exemple la liste des jeux. Vérifiez la chaîne SQLite → repository → service → contrôleur → routeur avant d’ajouter les autres opérations.

## 3.3 — Implémenter les routes CRUD

Vous devez maintenant développer les cinq opérations suivantes.

### A. Lister les jeux — GET `/api/games`

Cette route doit :

- Récupérer tous les jeux présents dans la base.
- Renvoyer un tableau JSON.
- Répondre avec le code HTTP `200`.

Si aucun jeu n'est présent, renvoyez un tableau vide plutôt qu'une erreur.

### B. Récupérer un jeu — GET `/api/games/:id`

Cette route doit :

- Récupérer l'identifiant dans les paramètres de l'URL.
- Vérifier que l’identifiant représente un entier strictement positif.
- Rechercher le jeu correspondant.
- Renvoyer le jeu avec le code `200` s'il existe.
- Renvoyer `404` s'il n'existe pas.
- Renvoyer `400` si l'identifiant fourni n'est pas valide.

### C. Ajouter un jeu — POST `/api/games`

Le client devra envoyer un objet JSON de cette forme :

```json
{
  "title": "Elden Ring",
  "editor": "Bandai Namco",
  "releaseYear": 2022,
  "genre": "Action-RPG",
  "rating": 9.5
}
```

Votre API doit :

- Vérifier la présence des champs obligatoires.
- Vérifier que `title`, `editor` et `genre` sont des textes non vides, y compris après suppression des espaces aux extrémités.
- Vérifier que `rating` est un nombre compris entre 0 et 10 inclus.
- Vérifier que `releaseYear` est un entier compris entre 1950 et 2100 inclus.
- Enregistrer le jeu dans la base.
- Renvoyer le jeu créé avec le code HTTP `201`.

Envoyez le corps de requête avec l’en-tête `Content-Type: application/json`. 
Les types TypeScript aident à écrire le code, tandis que le service doit valider les données réellement reçues. 
Renvoyez `400` si le corps est invalide.

### D. Modifier un jeu — PUT `/api/games/:id`

Cette route doit :

- Vérifier l'identifiant.
- Vérifier que le jeu existe.
- Vérifier les données envoyées.
- Modifier les informations du jeu.
- Renvoyer le jeu modifié avec le code `200`.

Pour ce TP, la méthode `PUT` remplace l’ensemble des informations modifiables du jeu. Le client doit envoyer tous les
champs attendus, y compris ceux dont la valeur reste identique.

Renvoyez `404` si le jeu est absent et `400` si l’identifiant ou les données sont invalides.

### E. Supprimer un jeu — DELETE `/api/games/:id`

Cette route doit :

- Vérifier l'identifiant.
- Vérifier que le jeu existe.
- Supprimer le jeu.
- Renvoyer le code HTTP `204` en cas de succès, sans corps de réponse.

Renvoyez `404` si le jeu est absent et `400` si l’identifiant est invalide.

## 3.4 — Ajouter une gestion cohérente des erreurs

Votre API doit renvoyer des réponses compréhensibles.

Dans `src/services/game.service.ts`, exportez une classe `HttpError` qui étend `Error` et fournit un code HTTP `status`
ainsi qu’un tableau facultatif `details`. Le gestionnaire d’erreurs dans `app.ts` utilise ces informations pour
construire la réponse.

Exemple de réponse en cas de données invalides :

Entrée :

```json
{
  "title": "",
  "editor": "Bandai Namco",
  "releaseYear": 2022,
  "genre": "Action-RPG",
  "rating": 11
}
```

Sortie :

```json
{
  "error": "Données invalides",
  "details": [
    "Le titre est obligatoire",
    "La note doit être comprise entre 0 et 10"
  ]
}
```

Vous pouvez adapter le format, mais conservez une structure cohérente sur l'ensemble de votre API.

> Le serveur renvoie `400` pour une requête invalide, `404` pour un jeu introuvable ou `500` pour une erreur interne.

## 3.5 — Démarrer et vérifier le serveur

Démarrez votre application avec :

```bash
npm run dev
```

Vérifiez les éléments suivants :

- Le serveur démarre sans erreur.
- `http://localhost:3000/` répond correctement.
- `http://localhost:3000/api/games` répond correctement.
- `http://localhost:3000/api/docs` affiche Swagger.

Avant de passer à Bruno, testez au moins une route depuis Swagger UI.

Gardez le terminal ouvert pendant les tests. `localhost` désigne votre ordinateur. 
Pour arrêter le serveur, utilisez `Ctrl+C`. Si le message `EADDRINUSE` apparaît, le port est déjà occupé. 
Si SQLite affiche `no such table: games`, vérifiez que vous avez créé et enregistré la table dans `src/database/game.db`. 
Pour vérifier aussi la version compilée, arrêtez le serveur de développement, puis lancez `npm run build` et `npm start`.

---

# Étape 4 — Tester l'API avec Bruno

Vérifiez que l’API traite les requêtes valides et renvoie les erreurs attendues pour les requêtes invalides.

## 4.1 — Installer Bruno et ouvrir la collection

1. Téléchargez et installez [Bruno](https://www.usebruno.com/downloads).
2. Copiez le dossier `docs/bruno` du projet d’exemple dans votre projet. Dans Bruno, choisissez **Open Collection**, puis sélectionnez le dossier copié.
3. Sélectionnez l’environnement **Local**. Il définit `baseUrl` à `http://localhost:3000`.
4. Si l’API est arrêtée, démarrez-la avec `npm run dev` depuis le dossier du projet.

## 4.2 — Préparer les requêtes

Repérez les requêtes suivantes dans la collection.

| Nom              | Méthode | URL                                |
|------------------|---------|------------------------------------|
| Lister les jeux  | GET     | `{{baseUrl}}/api/games`            |
| Récupérer un jeu | GET     | `{{baseUrl}}/api/games/{{gameId}}` |
| Ajouter un jeu   | POST    | `{{baseUrl}}/api/games`            |
| Modifier un jeu  | PUT     | `{{baseUrl}}/api/games/{{gameId}}` |
| Supprimer un jeu | DELETE  | `{{baseUrl}}/api/games/{{gameId}}` |

La requête **Ajouter un jeu** enregistre automatiquement l’identifiant renvoyé dans la variable temporaire `gameId`. Exécutez donc la création avant la consultation, la modification et la suppression de ce jeu de test.

Pour examiner ou modifier les données envoyées par `POST` et `PUT`, ouvrez l’onglet **Body**. Les requêtes valides
utilisent le format **JSON**. Le scénario de JSON mal formé envoie un corps **Text** avec l’en-tête
`Content-Type: application/json`.

## 4.3 — Réaliser les tests fonctionnels

Lancez la collection avec le **Collection Runner**, ou envoyez les requêtes une à une dans l’ordre indiqué. Consultez
les résultats dans l’onglet **Tests**. La collection couvre les scénarios suivants.

| Test                                    | Résultat attendu              |
|-----------------------------------------|-------------------------------|
| Lister les jeux                         | Réponse `200` et tableau JSON |
| Consulter un jeu existant               | Réponse `200`                 |
| Consulter un identifiant inexistant     | Réponse `404`                 |
| Ajouter un jeu valide                   | Réponse `201`                 |
| Modifier un jeu existant                | Réponse `200`                 |
| Supprimer un jeu existant               | Réponse `204`                 |
| Supprimer une deuxième fois le même jeu | Réponse `404`                 |

## 4.4 — Tester les erreurs

Vous devez également tester les cas suivants :

- Ajouter un jeu sans titre.
- Ajouter un jeu avec une note supérieure à 10.
- Ajouter un jeu avec une année sous forme de texte.
- Envoyer un JSON mal formé.
- Utiliser un identifiant qui n'est pas un nombre.
- Modifier un jeu qui n'existe pas.

Pour chaque cas, vérifiez :

- Le code HTTP.
- Le corps de la réponse.
- La cohérence du message d'erreur.
- L'absence de données incorrectes dans la base.

## 4.5 — Organiser les tests

Gardez votre collection Bruno lisible et versionnez son dossier complet dans Git.

- Donnez un nom explicite à chaque requête.
- Regroupez les requêtes dans la collection.
- Renseignez les corps JSON nécessaires.
- Conservez les tests positifs et négatifs.

