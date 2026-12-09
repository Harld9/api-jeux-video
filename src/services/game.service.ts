import { Game, CreateGameInput } from '../models/game.model.js';
import { getAllGames, getGameById, addGame, modifyGame, deleteGame } from '../repositories/game.repository.js';

//erreur qui contient en plus un code http et une liste de détails, utilisée par le gestionnaire d'erreurs de app.ts
export class HttpError extends Error {
    status: number;
    details?: string[];

    constructor(status: number, message: string, details?: string[]) {
        super(message);
        this.status = status;
        this.details = details;
    }
}

//vérifie que l'id reçu dans l'url (toujours du texte) est un entier strictement positif et le renvoie en nombre
function parseId(rawId: string): number {
    if (!/^[1-9][0-9]*$/.test(rawId) || !Number.isSafeInteger(Number(rawId))) {
        throw new HttpError(400, 'Identifiant invalide', ["L'identifiant doit être un entier strictement positif"]);
    }
    return Number(rawId);
}

//vérifie les données envoyées par le client, garde toutes les erreurs trouvées et renvoie un objet propre
function validateGameInput(body: unknown): CreateGameInput {
    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
        throw new HttpError(400, 'Données invalides', ['Le corps de la requête doit être un objet JSON']);
    }
    const data = body as Record<string, unknown>;
    const errors: string[] = [];

    if (typeof data.title !== 'string' || data.title.trim() === '') {
        errors.push('Le titre est obligatoire');
    }
    if (typeof data.editor !== 'string' || data.editor.trim() === '') {
        errors.push("L'éditeur est obligatoire");
    }
    if (typeof data.genre !== 'string' || data.genre.trim() === '') {
        errors.push('Le genre est obligatoire');
    }
    if (typeof data.releaseYear !== 'number' || !Number.isInteger(data.releaseYear) || data.releaseYear < 1950 || data.releaseYear > 2100) {
        errors.push("L'année de sortie doit être un entier compris entre 1950 et 2100");
    }
    if (typeof data.rating !== 'number' || !Number.isFinite(data.rating) || data.rating < 0 || data.rating > 10) {
        errors.push('La note doit être comprise entre 0 et 10');
    }

    if (errors.length > 0) {
        throw new HttpError(400, 'Données invalides', errors);
    }

    return {
        title: (data.title as string).trim(),
        editor: (data.editor as string).trim(),
        releaseYear: data.releaseYear as number,
        genre: (data.genre as string).trim(),
        rating: data.rating as number,
    };
}

//renvoie la liste de tous les jeux
export function listGames(): Game[] {
    return getAllGames();
}

//renvoie un jeu à partir de son id, ou une erreur 404 s'il n'existe pas
export function findGame(rawId: string): Game {
    const id = parseId(rawId);
    const game = getGameById(id);
    if (!game) {
        throw new HttpError(404, 'Jeu introuvable');
    }
    return game;
}

//vérifie les données puis ajoute le jeu en base
export function createGame(body: unknown): Game {
    const input = validateGameInput(body);
    const game = addGame(input);
    if (!game) {
        throw new HttpError(500, 'Erreur lors de la création du jeu');
    }
    return game;
}

//vérifie l'id, que le jeu existe, puis les données, et remplace toutes les infos du jeu
export function updateGame(rawId: string, body: unknown): Game {
    const id = parseId(rawId);
    if (!getGameById(id)) {
        throw new HttpError(404, 'Jeu introuvable');
    }
    const input = validateGameInput(body);
    const game = modifyGame(id, input);
    if (!game) {
        throw new HttpError(404, 'Jeu introuvable');
    }
    return game;
}

//vérifie l'id puis supprime le jeu, ou renvoie une 404 si rien n'a été supprimé
export function removeGame(rawId: string): void {
    const id = parseId(rawId);
    if (!deleteGame(id)) {
        throw new HttpError(404, 'Jeu introuvable');
    }
}