
import { DataTypes } from "sequelize";
import { conn } from "../config/conn.js";

export const areaModel = conn.define(
    "areas",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        nome: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true
        }
    },
    {
        tableName: "areas",
        timestamps: true
    }
);
