
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { usuarioModel } from "../models/index.js";

export const login = async (req, res) => {
    const { email, senha } = req.body;

    const usuario = await usuarioModel.findOne({
        where: { email }
    });

    if (!usuario) {
        return res.status(401).json({
            mensagem: "E-mail ou senha incorretos."
        });
    }

    const senhaCorreta = await bcrypt.compare(
        senha,
        usuario.senha_hash
    );

    if (!senhaCorreta) {
        return res.status(401).json({
            mensagem: "E-mail ou senha incorretos."
        });
    }

    const token = jwt.sign(
        { id: usuario.id },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
    );

    return res.status(200).json({
        mensagem: "Login realizado com sucesso!",
        token,
        usuario: {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email
        }
    });
};
