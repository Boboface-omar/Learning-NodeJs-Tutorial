const express = require('express'); //Bases
// const morgan = require('morgan') //Morgan middleware
const favicon = require('serve-favicon') //Favicon middleware
const bodyParser = require('body-parser') //Body Porser middleware
const sequelize = require('./src/db/sequelize') //File



const app = express(); //Bases
// const port = 3000; //Bases
const port = process.env.PORT || 3000;  


//Utilisation des Middlewares
app
.use(favicon(__dirname + '/favicon.ico'))
// .use(morgan('dev'))
.use(bodyParser.json())

sequelize.initDb(); //Initialisation de la base de donnée


app.get('/', (req, res) =>{
  res.json('Hello HEROKU !!!')
})
//Importation des routes
require('./src/routes/findallpokemon')(app);
require('./src/routes/findpokemonbypk')(app);
require('./src/routes/createpokemon')(app);
require('./src/routes/updatepokemon')(app);
require('./src/routes/deletepokemon')(app);
require('./src/routes/login')(app);

// Ajout de la gestion des erreurs 404
app.use(({res}) => {
  const message = "Impossible de trouver la ressource demandée ! Vous pouvez essayer une autre URL."
  res.status(404).json({message})
});




//Lancement du serveur
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

/* ------------------------------------------------ Base de donnée et Sequelize (Apprentissage des Bases)  ---------------------------------------------------------- */
// const {Sequelize, DataTypes} = require('sequelize') //Sequelize ORM Bases de données
// const {success, getUniqueId} = require('./helper.js') //File
// let pokemons = require('./mock-pokemon.js') //File
// const PokemonModel = require('./src/models/pokemons.js') //File Importation du modèle Sequelize


//Connexion a la Base de donnée
// const sequelize = new Sequelize({
//   database: 'pokedex',
//   username: 'root',
//   password: '',
//   host: 'localhost',
//   dialect: 'mariadb',
//   dialectOptions: {
//     timezone: 'Etc/GMT-2',
//   },
//   logging: false
// }
// );
//Verification de la connexion
// sequelize.authenticate()
//   .then(() => {
//     console.log('Connexion à la base de donnée établie avec succès.');
//   })
//   .catch(err => {
//     console.error('Impossible de se connecter à la base de donnée :', err);
//   });

//Définition du modèle Pokemon
  // const Pokemon = PokemonModel(sequelize, DataTypes);
//Synchronisation des modèles avec la base de donnée
  // sequelize.sync({ force: true })
  //   .then(() => {
  //     console.log('Les modèles ont été synchronisés avec la base de donnée.');

      // Ajout des 12 Pokemons initiaux dans la base de donnée (Tout)
      // pokemons.forEach(pokemon => {
      //   Pokemon.create({
      //     name: pokemon.name,
      //     hp: pokemon.hp,
      //     cp: pokemon.cp,
      //     picture: pokemon.picture,
      //     types: pokemon.types.join(',')
      //   }).then(() => {
      //     console.log(`Pokémon ${pokemon.name} inséré dans la base de donnée.`);
      //   });
      // });

      //Insertion d'un Pokémon dans la table Pokemon
      // Pokemon.create({
      //   name: 'Bulbasaur',
      //   hp: 45,
      //   cp: 49,
      //   picture: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
      //   types: 'Grass,Poison'
      // }).then(bulbasaur => {
      //   console.log('Pokémon initial inséré :', bulbasaur.toJSON());
      // })
    // })
    // .catch(err => {
    //   console.error('Erreur lors de la synchronisation des modèles :', err);
    // });

/* ------------------------------------------------ ROUTES (Apprentissage des Bases)  ---------------------------------------------------------- */
// Premiere Point de terminaison
// app.get('/', (req, res) => {
//   res.send('Hello World !!!');
// });

// Declaration de new point de terminaison = Route / JSON
// app.get('/api/pokemons/:id', (req, res) => {
//   const id = parseInt(req.params.id);
  // const name = req.params.id;
  // const pokemon = pokemons.find(pokemon => pokemon.id === id)
  // res.send(`Vous avez demandé le pokemon ${pokemon.name}.`);
//   const message = "Pokemon bien Trouvé"
//   res.json(success(message,pokemon));
// })

/* Une API Rest Complète : Ajouter un nouveau Pokémon */
// Utilisatoion de POST avec insomnia et Création de new pokemon
// app.post('/api/pokemons', (req, res) => {
//   const id = getUniqueId(pokemons)
//   const pokemonCreated = { ...req.body, ...{id: id, created: new Date()}}
//   pokemons.push(pokemonCreated)
//   const message = `Le pokémon ${pokemonCreated.name} a bien été crée.`
//   res.json(success(message, pokemonCreated))
// })

/* Une API Rest Complète : Modifier un Pokémon */
// app.put('/api/pokemons/:id', (req, res) => {
//  const id = parseInt(req.params.id);
//  const pokemonUpdated = { ...req.body, id: id }
//  pokemons = pokemons.map(pokemon => {
//   return pokemon.id === id ? pokemonUpdated : pokemon
//  })
//  const message = `Le pokémon ${pokemonUpdated.name} a bien été modifié.`
//  res.json(success(message, pokemonUpdated))
// });

/* Une API Rest Complète : Supprimer un Pokémon */
// app.delete('/api/pokemons/:id', (req, res) => {
//   const id = parseInt(req.params.id)
//   const pokemonDeleted = pokemons.find(pokemon => pokemon.id === id)
//   pokemons = pokemons.filter(pokemon => pokemon.id !== id)
//   const message = `Le pokémon ${pokemonDeleted.name} a bien été supprimé.`
//   res.json(success(message, pokemonDeleted))
// });

// Exo01
// app.get('/api/pokemons', (req, res) => {
//   res.send(`Nombre Total de Pokedex : ${pokemons.length} Pokedex.`);
// });

// Exo02
// On retourne la liste des pokémons au format JSON, avec un message :
// app.get('/api/pokemons', (req, res) => {
//   const message = "Liste Pokemons bien Trouvé";
//   res.json(success(message,pokemons));
// });

// app.listen(port, () => {
//   console.log(`Server is running at http://localhost:${port}`);
// }); //Bases
