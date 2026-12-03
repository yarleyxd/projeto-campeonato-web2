const modalidadeModel = require("../models/modalidadeModel");

function listar(req, res) {
    const modalidades = modalidadeModel.listarModalidades();
    res.status(200).json(modalidades);
}

module.exports = {
    listar
};