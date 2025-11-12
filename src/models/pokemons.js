/* L’API Rest et la Base de données : Créer un modèle Sequelize */
module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Pokemon', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        msg: "Le nom du pokémon est déjà pris."
      },
      validate : {
        notEmpty: { msg: "Le nom ne peut pas être vide." },
        notNull: { msg: "Le nom est une propriété requise." }
      }
    },
    hp: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate : {
        isInt: { msg: "Utilisez uniquement des nombres entiers pour les points de vie." },
        min: { args: [0], msg: "Les points de vie doivent être supérieurs ou égaux à 0." },
        max : { args: [999], msg: "Les points de vie doivent être inférieurs ou égaux à 999." },
        notNull: { msg: "Les points de vie sont une propriété requise." }
      }
    },
    cp: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate : {
        isInt: { msg: "Utilisez uniquement des nombres entiers pour les points de dégât." },
        min: { args: [0], msg: "Les points de dégât doivent être supérieurs ou égaux à 0." },
        max : { args: [99], msg: "Les points de dégât doivent être inférieurs ou égaux à 99." },
        notNull: { msg: "Les points de dégât sont une propriété requise." }
      }
    },
    picture: {
      type: DataTypes.STRING,
      allowNull: false,
      validate : {
        isUrl: { msg: "Utilisez uniquement une URL valide pour l'image." },
        notNull: { msg: "L'image est une propriété requise." }
      }
    },
    types: {
      type: DataTypes.STRING,
      allowNull: false,
      get() {
        return this.getDataValue('types').split(',')
      },
      set(types) {
        this.setDataValue('types', types.join())
      }
    }
  }, {
    timestamps: true,
    createdAt: 'created',
    updatedAt: false
  })
}