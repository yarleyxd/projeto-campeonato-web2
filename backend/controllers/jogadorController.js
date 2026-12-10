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

function criar(req, res) {
    const timeId = Number(req.params.id);

    if (!Number.isInteger(timeId) || timeId <= 0) {
        return res.status(400).json({ erro: "ID do time inválido." });
    }

    if (!jogadorModel.timeExiste(timeId)) {
        return res.status(404).json({ erro: "Time não encontrado." });
    }

    const dadosRecebidos = req.body;
    if (
        !dadosRecebidos || typeof dadosRecebidos !== "object" || Array.isArray(dadosRecebidos) ||
        typeof dadosRecebidos.nome !== "string" || !dadosRecebidos.nome.trim() ||
        !Number.isInteger(dadosRecebidos.numero) || dadosRecebidos.numero <= 0 ||
        typeof dadosRecebidos.posicao !== "string" || !dadosRecebidos.posicao.trim()
    ) {
        return res.status(400).json({
            erro: "Informe nome, número inteiro positivo e posição do jogador."
        });
    }

    const dados = {
        timeId,
        nome: dadosRecebidos.nome.trim(),
        numero: dadosRecebidos.numero,
        posicao: dadosRecebidos.posicao.trim()
    };

    if (jogadorModel.buscarPorNumero(timeId, dados.numero)) {
        return res.status(409).json({
            erro: "Já existe um jogador com esse número neste time."
        });
    }

    try {
        const resultado = jogadorModel.criar(dados);
        const id = Number(resultado.lastInsertRowid);
        return res.location(`/api/times/${timeId}/jogadores`).status(201).json({
            id,
            timeId,
            nome: dados.nome,
            numero: dados.numero,
            posicao: dados.posicao
        });
    } catch (erro) {
        if (erro.code === "SQLITE_CONSTRAINT_UNIQUE") {
            return res.status(409).json({
                erro: "Já existe um jogador com esse número neste time."
            });
        }
        throw erro;
    }
}

function atualizar(req, res) {
    const timeId = Number(req.params.id);
    const jogadorId = Number(req.params.jogadorId);

    if (!Number.isInteger(timeId) || timeId <= 0 ||
        !Number.isInteger(jogadorId) || jogadorId <= 0) {
        return res.status(400).json({ erro: "ID do time ou do jogador inválido." });
    }

    if (!jogadorModel.timeExiste(timeId)) {
        return res.status(404).json({ erro: "Time não encontrado." });
    }

    const jogadorExistente = jogadorModel.buscarPorId(timeId, jogadorId);
    if (!jogadorExistente) {
        return res.status(404).json({ erro: "Jogador não encontrado neste time." });
    }

    const dadosRecebidos = req.body;
    if (
        !dadosRecebidos || typeof dadosRecebidos !== "object" || Array.isArray(dadosRecebidos) ||
        typeof dadosRecebidos.nome !== "string" || !dadosRecebidos.nome.trim() ||
        !Number.isInteger(dadosRecebidos.numero) || dadosRecebidos.numero <= 0 ||
        typeof dadosRecebidos.posicao !== "string" || !dadosRecebidos.posicao.trim()
    ) {
        return res.status(400).json({
            erro: "Informe nome, número inteiro positivo e posição do jogador."
        });
    }

    const dados = {
        nome: dadosRecebidos.nome.trim(),
        numero: dadosRecebidos.numero,
        posicao: dadosRecebidos.posicao.trim()
    };

    if (jogadorModel.buscarPorNumero(timeId, dados.numero, jogadorId)) {
        return res.status(409).json({
            erro: "Já existe outro jogador com esse número neste time."
        });
    }

    try {
        jogadorModel.atualizar(timeId, jogadorId, dados);
        return res.status(200).json({
            id: jogadorId,
            timeId,
            ...dados
        });
    } catch (erro) {
        if (erro.code === "SQLITE_CONSTRAINT_UNIQUE") {
            return res.status(409).json({
                erro: "Já existe outro jogador com esse número neste time."
            });
        }
        throw erro;
    }
}

module.exports = {
    listarPorTime,
    criar,
    atualizar
};
