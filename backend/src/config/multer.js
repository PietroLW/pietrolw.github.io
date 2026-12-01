import multer from "multer";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { mkdirSync } from "node:fs";

// Descobrindo o caminho atual do arquivo
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Caminho da pasta public
export const publicFolder = path.resolve(__dirname, "../../public");
console.log("PASTA DE DESTINO DO MULTER:", publicFolder);

// Cria a pasta caso ela não exista
mkdirSync(publicFolder, { recursive: true });

// Configuração do armazenamento
const storage = multer.diskStorage({
    destination: (request, file, cb) => {
        cb(null, publicFolder);
    },

    filename: (request, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.random();
        const extensao = path.extname(file.originalname);

        cb(null, `${file.fieldname}-${uniqueSuffix}${extensao}`);
    }
});

// Middleware do Multer
export const upload = multer({ storage });
