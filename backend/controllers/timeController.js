
const timeModel = require("../models/timeModel");
const jogadorModel = require("../models/jogadorModel");

function validarId(id) {
    return Number.isInteger(Number(id)) && Number(id) > 0;
}

function validarDados(dados) {
    const {
        nome,
        cidade,
        fundacao,
        tecnico,
        ativo,
        modalidade_id
    } = dados;

    if (
        typeof nome !== "string" || !nome.trim() ||
        typeof cidade !== "string" || !cidade.trim() ||
        typeof tecnico !== "string" || !tecnico.trim() ||
        !Number.isInteger(fundacao) ||
        fundacao < 1800 ||
        fundacao > new Date().getFullYear() ||
        typeof ativo !== "boolean" ||
        !Number.isInteger(modalidade_id) ||
        modalidade_id <= 0
    ) {
        return "Preencha todos os campos corretamente.";
    }

    if (!timeModel.modalidadeExiste(modalidade_id)) {
        return "Modalidade não encontrada.";
    }

    return null;
}

function listar(req, res) {
    const filtros = req.query;

    if (
        (filtros.cidade !== undefined && typeof filtros.cidade !== "string") ||
        (filtros.modalidade !== undefined && typeof filtros.modalidade !== "string") ||
        (filtros.ativo !== undefined && !["0", "1"].includes(filtros.ativo)) ||
        (filtros.fundacaoMin !== undefined &&
            (!/^\d+$/.test(filtros.fundacaoMin) ||
            Number(filtros.fundacaoMin) < 1800 ||
            Number(filtros.fundacaoMin) > new Date().getFullYear()))
    ) {
        return res.status(400).json({
            erro: "Filtros inválidos."
        });
    }

    const times = timeModel.listar(filtros);
    res.status(200).json(times);
}

function buscarPorId(req, res) {
    if (!validarId(req.params.id)) {
        return res.status(400).json({
            erro: "ID inválido."
        });
    }

    const time = timeModel.buscarPorId(req.params.id);

    if (!time) {
        return res.status(404).json({
            erro: "Time não encontrado"
        });
    }

    res.status(200).json(time);
}

function listarJogadores(req, res) {
    if (!validarId(req.params.id)) {
        return res.status(400).json({
            erro: "ID inválido."
        });
    }

    if (!jogadorModel.timeExiste(Number(req.params.id))) {
        return res.status(404).json({
            erro: "Time não encontrado."
        });
    }

    const jogadores = jogadorModel.listarPorTime(Number(req.params.id));

    res.status(200).json(jogadores);
}

function criar(req, res) {
    const dadosRecebidos = req.body || {};
    const erro = validarDados(dadosRecebidos);

    if (erro) {
        return res.status(400).json({ erro });
    }

    const dados = {
        ...dadosRecebidos,
        nome: dadosRecebidos.nome.trim(),
        cidade: dadosRecebidos.cidade.trim(),
        tecnico: dadosRecebidos.tecnico.trim(),
        ativo: dadosRecebidos.ativo ? 1 : 0
    };

    if (timeModel.buscarPorNome(dados.nome)) {
        return res.status(409).json({
            erro: "Já existe um time com esse nome."
        });
    }

    const resultado = timeModel.criar(dados);
    const id = Number(resultado.lastInsertRowid);
    res.location(`/api/times/${id}`).status(201).json({ id });
}

function atualizar(req, res) {
    if (!validarId(req.params.id)) {
        return res.status(400).json({
            erro: "ID inválido."
        });
    }

    const existente = timeModel.buscarPorId(req.params.id);

    if (!existente) {
        return res.status(404).json({
            erro: "Time não encontrado"
        });
    }

    const dadosRecebidos = req.body || {};
    const erro = validarDados(dadosRecebidos);

    if (erro) {
        return res.status(400).json({ erro });
    }

    const dados = {
        ...dadosRecebidos,
        nome: dadosRecebidos.nome.trim(),
        cidade: dadosRecebidos.cidade.trim(),
        tecnico: dadosRecebidos.tecnico.trim(),
        ativo: dadosRecebidos.ativo ? 1 : 0
    };

    if (timeModel.buscarPorNome(dados.nome, Number(req.params.id))) {
        return res.status(409).json({
            erro: "Já existe um time com esse nome."
        });
    }

    timeModel.atualizar(req.params.id, dados);

    res.status(200).json({
        mensagem: "Time atualizado"
    });
}

function remover(req, res) {
    if (!validarId(req.params.id)) {
        return res.status(400).json({
            erro: "ID inválido."
        });
    }

    const existente = timeModel.buscarPorId(req.params.id);

    if (!existente) {
        return res.status(404).json({
            erro: "Time não encontrado"
        });
    }

    if (timeModel.possuiPartidas(req.params.id) || timeModel.possuiJogadores(req.params.id)) {
        return res.status(409).json({
            erro: "Não é possível excluir um time que possui jogadores ou partidas cadastradas."
        });
    }

    timeModel.remover(req.params.id);
    res.status(204).send();
}

module.exports = {
    listar,
    buscarPorId,
    listarJogadores,
    criar,
    atualizar,
    remover
};
