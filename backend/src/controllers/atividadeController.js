
import { atividadeModel } from "../models/atividadeModel.js";
import { areaModel, secaoModel, usuarioModel } from "../models/index.js";
import { Op } from "sequelize";

// Relacionamentos que serão retornados nas consultas
const relacionamentos = [
    { model: areaModel, as: "area" },
    { model: secaoModel, as: "secao" },
    {
        model: usuarioModel,
        as: "usuario",
        attributes: ["id", "nome", "email"]
    }
];

// RF01 — Cadastrar atividade
export const cadastrarAtividade = async (req, res) => {

    const {
        titulo,
        conteudo_texto,
        tipo_registro,
        bimestre,
        instituicao,
        area_id,
        secao_id
    } = req.body;

    // Verifica se um arquivo foi enviado
    const arquivo_url = req.file
        ? `/public/${req.file.filename}`
        : null;

    const novaAtividade = await atividadeModel.create({
        titulo,
        conteudo_texto,
        tipo_registro,
        bimestre: bimestre ? Number(bimestre) : null,
        arquivo_url,
        instituicao,
        usuario_id: req.usuarioId,
        area_id: Number(area_id),
        secao_id: Number(secao_id)
    });

    return res.status(201).json({
        mensagem: "Atividade cadastrada com sucesso!",
        atividade: novaAtividade
    });
};

// RF02 e RF04 — Listar e filtrar atividades
export const listarAtividades = async (req, res) => {
    const { instituicao, area_id, bimestre } = req.query;

    const filtros = {};

    if (instituicao) filtros.instituicao = instituicao;
    if (area_id) filtros.area_id = area_id;

    if (bimestre) {
        filtros.bimestre = bimestre;
    }

    const atividades = await atividadeModel.findAll({
        where: filtros,
        include: relacionamentos,
        order: [["createdAt", "DESC"]]
    });

    return res.status(200).json(atividades);
};

// RF03 — Consultar atividade por ID
export const buscarAtividadePorId = async (req, res) => {
    const { id } = req.params;

    const atividade = await atividadeModel.findByPk(id, {
        include: relacionamentos
    });

    if (!atividade) {
        return res.status(404).json({
            mensagem: "Atividade não encontrada."
        });
    }

    return res.status(200).json(atividade);
};

// RF05 — Atualizar atividade
export const atualizarAtividade = async (req, res) => {
    const { id } = req.params;

    const atividade = await atividadeModel.findByPk(id);

    if (!atividade) {
        return res.status(404).json({
            mensagem: "Atividade não encontrada."
        });
    }

    const camposPermitidos = [
        "titulo",
        "conteudo_texto",
        "tipo_registro",
        "bimestre",
        "arquivo_url",
        "instituicao",
        "usuario_id",
        "area_id",
        "secao_id"
    ];

    const dadosAtualizados = {};

    camposPermitidos.forEach(campo => {
        if (req.body[campo] !== undefined) {
            dadosAtualizados[campo] = req.body[campo];
        }
    });

  // Converte os campos numéricos
    if (dadosAtualizados.bimestre !== undefined) {
        dadosAtualizados.bimestre = dadosAtualizados.bimestre
            ? Number(dadosAtualizados.bimestre)
            : null;
    }

    ["usuario_id", "area_id", "secao_id"].forEach(campo => {
        if (dadosAtualizados[campo] !== undefined) {
            dadosAtualizados[campo] = Number(dadosAtualizados[campo]);
        }
    });

    // Atualiza o arquivo somente se um novo for enviado
    if (req.file) {
        dadosAtualizados.arquivo_url = `/public/${req.file.filename}`;
    }

    await atividade.update(dadosAtualizados);

    return res.status(200).json({
        mensagem: "Atividade atualizada com sucesso!",
        atividade
    });
};

// RF06 — Excluir atividade
export const excluirAtividade = async (req, res) => {
    const { id } = req.params;

    const atividade = await atividadeModel.findByPk(id);

    if (!atividade) {
        return res.status(404).json({
            mensagem: "Atividade não encontrada."
        });
    }

    await atividade.destroy();

    return res.status(204).send();
};
