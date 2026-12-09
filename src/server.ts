//démarre le serveur http sur le bon port et affiche un message si le démarrage plante

import { app } from './app.js';

//on prend le port 3000 sauf si la variable d'environnement PORT en donne un autre, puis on vérifie que c'est un vrai numéro de port
const port = Number(process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error('PORT doit être un entier entre 0 et 65535');
}

//lance le serveur, la fonction à l'intérieur s'exécute quand il est prêt à recevoir des requêtes
const server = app.listen(port, () => {
    //si PORT vaut 0 node choisit un port libre tout seul (utile pour les tests automatiques) donc on récupère le vrai port ici
    const address = server.address();
    if (address === null || typeof address === 'string') return;

    console.log('API : http://localhost:' + address.port + '/api/games');
    console.log('Swagger : http://localhost:' + address.port + '/api/docs');
});

//affiche un message si le serveur n'arrive pas à démarrer (par exemple si le port est déjà utilisé)
server.on('error', (error) => {
    console.error('Impossible de démarrer le serveur :', error.message);
    process.exitCode = 1;
});
