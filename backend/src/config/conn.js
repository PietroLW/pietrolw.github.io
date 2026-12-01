import { Sequelize } from "sequelize";
import "dotenv/config";

export const conn = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT) || 3306,
        dialect: "mysql",
        dialectOptions: process.env.DB_SSL === "true"
            ? { ssl: { minVersion: "TLSv1.2" } }
            : {},
        logging: false
    }
);