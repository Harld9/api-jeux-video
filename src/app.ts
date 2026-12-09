//configure express, les routes, la doc swagger et la gestion des erreurs

import express from 'express';
import type {Request, Response, NextFunction} from 'express';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yaml';
import fs from 'node:fs';
import path from 'node:path';
import {projectRoot} from './config/paths.js';
import {gameRoutes} from './routes/game.routes.js';
import {HttpError} from './services/game.service.js';

//crée l'application et lui permet de lire le json envoyé dans les requêtes
export const app = express();
app.use(express.json());

//page d'accueil qui sert juste à vérifier que l'api tourne
app.get('/', (_req, res) => {
    res.json({message: 'API Jeux Vidéo opérationnelle'});
});

//lit le fichier openapi.yaml, le transforme en objet js et l'affiche avec swagger sur /api/docs
const swaggerPath = path.join(projectRoot, 'docs/openapi.yaml');
const swaggerText = fs.readFileSync(swaggerPath, 'utf8');
const document = YAML.parse(swaggerText);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(document));

//branche toutes les routes des jeux sur /api/games
app.use('/api/games', gameRoutes);

//si aucune route n'a répondu on renvoie une 404
app.use((_req, res) => {
    res.status(404).json({error: 'Route introuvable'});
});

//certaines erreurs d'express ont en plus un type et un code http donc on les décrit ici
interface RequestError extends Error {
    type?: string;
    status?: number;
}

//gère toutes les erreurs, il doit être placé après les routes
//express sait que c'est un gestionnaire d'erreurs parce qu'il a 4 paramètres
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
