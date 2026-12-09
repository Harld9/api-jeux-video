export class Game {
    id: number | undefined;
    title: string | undefined;
    editor: string | undefined;
    releaseYear: number | undefined;
    genre: string | undefined;
    rating: number | undefined
}



export interface CreateGameInput {
    id: number;
    title: string;
    editor: string;
    releaseYear: number;
    genre: string;
    rating: number
}