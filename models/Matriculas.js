import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

export const PeriodoMatricula = sequelize.define('PeriodoMatricula', {
    descricao: {
        type: DataTypes.STRING,
        allowNull: false, // Ex: "Matrículas 1º Semestre 2024"
    },
    data_inicio: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    data_fim: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    estado: {
        type: DataTypes.ENUM('Aberto', 'Fechado', 'Agendado'),
        defaultValue: 'Agendado'
    }
});

