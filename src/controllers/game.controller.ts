import type { Request, Response } from 'express';
import { listGames, findGame, createGame, updateGame, removeGame } from '../services/game.service.js';

//récupère la liste des jeux grâce au service et la renvoie en json avec le code 200
export function getGames(_req: Request, res: Response) {
    const games = listGames();
    res.status(200).json(games);
}

//récupère un jeu grâce à l'id de l'url et le renvoie avec le code 200
export function getGame(req: Request<{ id: string }>, res: Response) {
    const game = findGame(req.params.id);
    res.status(200).json(game);
}

//crée un jeu avec le json reçu et le renvoie avec le code 201 (créé)
export function postGame(req: Request, res: Response) {
    const game = createGame(req.body);
    res.status(201).json(game);
}

//remplace toutes les infos d'un jeu et renvoie le jeu modifié avec le code 200
export function putGame(req: Request<{ id: string }>, res: Response) {
    const game = updateGame(req.params.id, req.body);
    res.status(200).json(game);
}

//supprime un jeu et répond 204 sans rien dans le corps de la réponse
export function deleteGame(req: Request<{ id: string }>, res: Response) {
    removeGame(req.params.id);
    res.status(204).end();
}