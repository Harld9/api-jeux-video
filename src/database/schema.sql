CREATE TABLE
    IF NOT EXISTS games (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        editor TEXT NOT NULL,
        release_year INTEGER NOT NULL CHECK (
            release_year >= 1950
            AND release_year <= 2100
        ),
        genre TEXT NOT NULL,
        rating REAL NOT NULL CHECK (
            rating >= 0
            AND rating <= 10
        )
    );

INSERT INTO
    games (title, editor, release_year, genre, rating)
VALUES
    (
        'The Legend of Zelda: Breath of the Wild',
        'Nintendo',
        2017,
        'Action-aventure',
        9.7
    );

INSERT INTO
    games (title, editor, release_year, genre, rating)
VALUES
    ('Minecraft', 'Mojang', 2011, 'Sandbox', 9.0);

INSERT INTO
    games (title, editor, release_year, genre, rating)
VALUES
    (
        'Hades',
        'Supergiant Games',
        2020,
        'Roguelike',
        9.2
    );

INSERT INTO
    games (title, editor, release_year, genre, rating)
VALUES
    (
        'The Witcher 3: Wild Hunt',
        'CD Projekt',
        2015,
        'RPG',
        9.3
    );

INSERT INTO
    games (title, editor, release_year, genre, rating)
VALUES
    (
        'Red Dead Redemption 2',
        'Rockstar Games',
        2018,
        'Action-aventure',
        9.7
    );

INSERT INTO
    games (title, editor, release_year, genre, rating)
VALUES
    (
        'Hollow Knight',
        'Team Cherry',
        2017,
        'Metroidvania',
        9.4
    );

INSERT INTO
    games (title, editor, release_year, genre, rating)
VALUES
    (
        'Baldur''s Gate 3',
        'Larian Studios',
        2023,
        'RPG',
        9.6
    );

INSERT INTO
    games (title, editor, release_year, genre, rating)
VALUES
    ('Portal 2', 'Valve', 2011, 'Puzzle', 9.5);

INSERT INTO
    games (title, editor, release_year, genre, rating)
VALUES
    (
        'Stardew Valley',
        'ConcernedApe',
        2016,
        'Simulation',
        9.1
    );

INSERT INTO
    games (title, editor, release_year, genre, rating)
VALUES
    (
        'Elden Ring',
        'Bandai Namco',
        2022,
        'Action-RPG',
        9.6
    );