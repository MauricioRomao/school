import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Aluno = sequelize.define("Aluno", {
  nomeCompleto: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  dataNascimento: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },

  numeroBi: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isEmail: true,
    },
  },

  telefone: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  endereco: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  curso: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  periodo: {
    type: DataTypes.ENUM("Manhã", "Tarde", "Noite"),
    allowNull: false,
  },

  senha: {
    type: DataTypes.STRING,
    allowNull: false, 
  },
});

