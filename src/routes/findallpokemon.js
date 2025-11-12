const { Pokemon } = require('../db/sequelize')
const { Op } = require('sequelize')
const auth = require('../auth/auth')
  
module.exports = (app) => {
  app.get('/api/pokemons', (req, res) => {
    if(req.query.name) {
      const name = req.query.name
      return Pokemon.findAndCountAll({
        where: {
          name: {
            [Op.like]: `%${name}%`
          }
        },
        order : [['name', 'ASC']],
        limit : 5
      })
      .then(({ count, rows }) => {
        const message = `il ya ${count} pokémons correspondant au nom ${name} a bien été récupérée.`
        res.json({ message, data: rows, count })
      })
    } else {
    return Pokemon.findAll(({
      order : [['name', 'ASC']]
    }))
      .then(pokemons => {
        const message = 'La liste des pokémons a bien été récupérée.'
        res.json({ message, data: pokemons })
      })
      .catch(error => {
        const message = "La liste des pokémons n'a pas pu être récupérée. Réessayez dans quelques instants."
        res.status(500).json({ message, data: error })
      })
    }
  })
}