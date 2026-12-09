import { db } from '../database/database.js';
import { Game, CreateGameInput } from '../models/game.model.js';

//forme d'une ligne de la table games telle que sqlite la renvoie (avec release_year)
interface GameRow {
    id: number;
    title: string;
    editor: string;
    release_year: number;
    genre: string;
    rating: number;
}

//transforme une ligne sql en vrai objet Game grâce au constructeur, c'est ici que release_year devient releaseYear
function rowToGame(row: GameRow): Game {
    return new Game(row.id, row.title, row.editor, row.release_year, row.genre, row.rating);
}

//récupère la liste de tous les jeux et transforme chaque ligne en Game
export function getAllGames(): Game[] {
    const rows = db.prepare('SELECT * FROM games').all() as GameRow[];
    return rows.map(rowToGame);
}

//récupère les infos d'un jeu en fonction de son id, renvoie undefined si aucune ligne n'est trouvée
export function getGameById(id: number): Game | undefined {
    const row = db.prepare('SELECT * FROM games WHERE id = @id').get({ id }) as GameRow | undefined;
    if (!row) {
        return undefined;
    }
    return rowToGame(row);
}

//insère un jeu en db et stock dans la constante info le renvoi de sqlite 
//on utilise lastInsertRowid qu'on a stocké dans la constante info car il porte l'id du dernier élement créé
export function addGame(input: CreateGameInput): Game | undefined {
    const info = db.prepare('INSERT INTO games (title, editor, release_year, genre, rating) VALUES (@title, @editor, @releaseYear, @genre, @rating)').run(input);
    return getGameById(Number(info.lastInsertRowid))
}

//modifie un jeu en db et on utilise ... pour décomposer input et tout envoyer dans run() en même temps
export function modifyGame(id: number, input: CreateGameInput): Game | undefined {
    db.prepare('UPDATE games SET title = @title, editor = @editor, release_year = @releaseYear, genre = @genre, rating = @rating WHERE id = @id; ').run({ ...input, id });
    return getGameById(id)
}

//supprime un jeu en db et on utilise les données renvoyées par sqlite qu'on stocke dans la constante info
//dont changes (=nombre de lignes effacées par SQLite) donc si > 0 ça veut dire que quelque chose à été supprimé
export function deleteGame(id: number): boolean {
    const info = db.prepare('DELETE FROM games WHERE id = @id;').run({ id });
    return info.changes > 0;
}


