
const partidaModel = require("../models/partidaModel");

function listar(req, res) {
    return res.status(200).json(partidaModel.classificacao());
}

module.exports = {
    listar
};
