const sequelize = require('sequelize');

const conexao = new sequelize("exemplo_aula", "postgres", "123", {
  host: process.env.DB_HOST || "localhost",
  dialect: "postgres",
  port: 5433,
  logging: false,
});

module.exports = conexao;