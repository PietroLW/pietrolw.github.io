import { atividadeModel } from "./atividadeModel.js";
import { areaModel } from "./areaModel.js";
import { secaoModel } from "./secaoModel.js";
import { usuarioModel } from "./usuarioModel.js";

usuarioModel.hasMany(atividadeModel, {
    foreignKey: "usuario_id",
    as: "atividades"
});

atividadeModel.belongsTo(usuarioModel, {
    foreignKey: "usuario_id",
    as: "usuario"
});

areaModel.hasMany(atividadeModel, {
    foreignKey: "area_id",
    as: "atividades"
});

atividadeModel.belongsTo(areaModel, {
    foreignKey: "area_id",
    as: "area"
});

secaoModel.hasMany(atividadeModel, {
    foreignKey: "secao_id",
    as: "atividades"
});

atividadeModel.belongsTo(secaoModel, {
    foreignKey: "secao_id",
    as: "secao"
});

export {
    atividadeModel,
    areaModel,
    secaoModel,
    usuarioModel
};