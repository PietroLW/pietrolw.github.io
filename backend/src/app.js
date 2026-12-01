import express from "express";
import cors from "cors"
import atividadeRoutes from "./routes/atividadeRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { publicFolder } from "./config/multer.js";

const app = express();
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/public", express.static(publicFolder));

app.use("/api", atividadeRoutes);
app.use("/api/auth", authRoutes);
app.use(errorHandler);

export default app;