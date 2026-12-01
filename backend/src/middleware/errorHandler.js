import {
    ValidationError,
    ForeignKeyConstraintError,
    DatabaseError
} from "sequelize";

export const errorHandler = (error, req, res, next) => {

    if (error instanceof ValidationError) {
        return res.status(400).json({
            mensagem: "Dados inválidos.",
            erros: error.errors.map(erro => erro.message)
        });
    }

    if (error instanceof ForeignKeyConstraintError) {
        return res.status(400).json({
            mensagem: "Um dos relacionamentos informados não existe."
        });
    }

    if (error instanceof DatabaseError) {
        console.error(error);

        return res.status(500).json({
            mensagem: "Erro ao executar operação no banco de dados."
        });
    }

    console.error(error);

    return res.status(500).json({
        mensagem: "Erro interno do servidor."
    });
};
