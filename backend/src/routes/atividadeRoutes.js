import { Router } from "express";
import { upload } from "../config/multer.js";
import { autenticar } from "../middleware/autenticar.js";

import {
    cadastrarAtividade,
    listarAtividades,
    buscarAtividadePorId,
    atualizarAtividade,
    excluirAtividade
} from "../controllers/atividadeController.js";

const router = Router();

router.post("/atividades", autenticar, upload.single("arquivo"), cadastrarAtividade);
router.get("/atividades", listarAtividades);
router.get("/atividades/:id", buscarAtividadePorId);
router.put("/atividades/:id", autenticar, upload.single("arquivo"), atualizarAtividade);
router.delete("/atividades/:id", autenticar, excluirAtividade);

export default router;