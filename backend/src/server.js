import "dotenv/config";
import app from "./app.js";
import { conn } from "./config/conn.js";
import "./models/index.js";

const PORT = process.env.PORT || 4011;

const iniciarServidor = async () => {
    try {
        await conn.sync();

        console.log("Banco de dados conectado.");

        app.listen(PORT, () => {
            console.log(`Servidor rodando: http://localhost:${PORT}`);
        });

    } catch (error) {
        console.log("Erro ao iniciar o servidor:", error);
    }
};

iniciarServidor();
