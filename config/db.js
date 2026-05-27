const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './movies_database.sqlite', // Base de datos exclusiva para esta API
  logging: false
});

module.exports = sequelize;