import "dotenv/config";
import app from "./app.js";
import { conn } from "./config/conn.js";
import { Sequelize } from "sequelize";
import "./models/index.js";

const PORT = process.env.PORT || 4011;

const iniciarServidor = async () => {
    try {
        // Conecta ao servidor TiDB, inicialmente no banco sys
        const conexaoInicial = new Sequelize(
            "sys",
            process.env.DB_USER,
            process.env.DB_PASSWORD,
            {
                host: process.env.DB_HOST,
                port: Number(process.env.DB_PORT) || 4000,
                dialect: "mysql",
                dialectOptions: {
                    ssl: { minVersion: "TLSv1.2" }
                },
                logging: false
            }
        );

        // Cria o banco caso ainda não exista
        await conexaoInicial.query(
            "CREATE DATABASE IF NOT EXISTS portfolio_db"
        );

        await conexaoInicial.close();

        console.log("Banco portfolio_db disponível.");

        // Cria as tabelas
        await conn.sync();

        console.log("Banco de dados conectado.");

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });

    } catch (error) {
        console.error("Erro ao iniciar o servidor:", error);
    }
};

iniciarServidor();