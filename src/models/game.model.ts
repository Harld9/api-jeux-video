export class Game {
    id: number;
    title: string;
    editor: string;
    release_year: number;
    genre: string;
    rating: number;

    constructor(id: number, title: string, editor: string, release_year: number, genre: string, rating: number) {
        this.id = id
        this.title = title
        this.editor = editor
        this.release_year = release_year
        this.genre = genre
        this.rating = rating
    }
}



export interface CreateGameInput {
    title: string;
    editor: string;
    release_year: number;
    genre: string;
    rating: number
}