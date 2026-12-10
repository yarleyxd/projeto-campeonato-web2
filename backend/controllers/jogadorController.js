const jogadorModel = require("../models/jogadorModel");

function listarPorTime(req, res) {
    const timeId = Number(req.params.id);

    if (!Number.isInteger(timeId) || timeId <= 0) {
        return res.status(400).json({ erro: "ID do time inválido." });
    }

    if (!jogadorModel.timeExiste(timeId)) {
        return res.status(404).json({ erro: "Time não encontrado." });
    }

    return res.status(200).json(jogadorModel.listarPorTime(timeId));
}

module.exports = {
    listarPorTime
};
