
import { DataTypes } from "sequelize";
import { conn } from "../config/conn.js";

export const secaoModel = conn.define(
    "secoes",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        nome: {
            type: DataTypes.STRING(100),
            allowNull: false
        },

        instituicao: {
            type: DataTypes.ENUM("SESI", "SENAI"),
            allowNull: false
        },

        periodicidade: {
            type: DataTypes.ENUM("ANUAL", "BIMESTRAL"),
            allowNull: false
        }
    },
    {
        tableName: "secoes",
        timestamps: true
    }
);
