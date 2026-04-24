import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

export const Curso = sequelize.define('Curso', {
    nome_curso: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    duracao: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    periodo: {
        type: DataTypes.ENUM('Manhã', 'Tarde', 'Noite'),
        allowNull: false,
        defaultValue: 'Manhã'
    },
    vagas: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    descricao: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    estado: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'Ativo'
    }
});

// Sincroniza a tabela
// Nota: Em desenvolvimento, use { alter: true } para atualizar as colunas existentes
