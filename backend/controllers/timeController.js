const timeModel = require("../models/timeModel");

function listar(req, res) {
    const times = timeModel.listar(req.query);
    res.status(200).json(times);
}

function buscarPorId(req, res) {
    const time = timeModel.buscarPorId(req.params.id);

    if (!time) {
        return res.status(404).json({
            erro: "Time não encontrado"
        });
    }

    res.status(200).json(time);
}

function criar(req, res) {
    const {
        nome,
        cidade,
        fundacao,
        tecnico,
        ativo,
        modalidade_id
    } = req.body;

    if (
        !nome ||
        !cidade ||
        !fundacao ||
        !tecnico ||
        modalidade_id === undefined
    ) {
        return res.status(400).json({
            erro: "Campos obrigatórios não informados"
        });
    }

    const resultado = timeModel.criar({
        nome,
        cidade,
        fundacao,
        tecnico,
        ativo: ativo ? 1 : 0,
        modalidade_id
    });

    res.status(201).json({
        id: resultado.lastInsertRowid
    });
}

function atualizar(req, res) {
    const existente = timeModel.buscarPorId(req.params.id);

    if (!existente) {
        return res.status(404).json({
            erro: "Time não encontrado"
        });
    }

    const {
        nome,
        cidade,
        fundacao,
        tecnico,
        ativo,
        modalidade_id
    } = req.body;

    timeModel.atualizar(req.params.id, {
        nome,
        cidade,
        fundacao,
        tecnico,
        ativo: ativo ? 1 : 0,
        modalidade_id
    });

    res.status(200).json({
        mensagem: "Time atualizado"
    });
}

function remover(req, res) {
    const existente = timeModel.buscarPorId(req.params.id);

    if (!existente) {
        return res.status(404).json({
            erro: "Time não encontrado"
        });
    }

    timeModel.remover(req.params.id);

    res.status(204).send();
}

module.exports = {
    listar,
    buscarPorId,
    criar,
    atualizar,
    remover
};