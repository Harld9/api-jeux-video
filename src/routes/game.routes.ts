import { Router } from 'express';
import { getGames, getGame, postGame, putGame, deleteGame } from '../controllers/game.controller.js';

//crée le routeur qui associe chaque route à sa fonction dans le contrôleur
export const gameRoutes = Router();

//les chemins sont collés au préfixe /api/games défini dans app.ts
gameRoutes.get('/', getGames);
gameRoutes.post('/', postGame);
gameRoutes.get('/:id', getGame);
gameRoutes.put('/:id', putGame);
gameRoutes.delete('/:id', deleteGame);