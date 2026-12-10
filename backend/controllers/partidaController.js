const partidaModel = require("../models/partidaModel");

function validarId(id) {
    return /^\d+$/.test(String(id)) && Number(id) > 0;
}
function validarDados(dados) {
    if (!dados || typeof dados !== "object" || Array.isArray(dados)) return "Informe os dados da partida.";
    const mandanteId = dados.mandanteId;
    const visitanteId = dados.visitanteId;
    const rodada = dados.rodada;
    if (!Number.isInteger(mandanteId) || mandanteId <= 0 || !Number.isInteger(visitanteId) || visitanteId <= 0 ||
        !Number.isInteger(rodada) || rodada <= 0 || typeof dados.data !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(dados.data) || Number.isNaN(Date.parse(`${dados.data}T00:00:00`)) || new Date(`${dados.data}T00:00:00`).toISOString().slice(0, 10) !== dados.data) {
        return "Preencha mandante, visitante, rodada e data corretamente.";
    }
    if (mandanteId === visitanteId) return "Um time não pode jogar contra ele mesmo.";
    if (!partidaModel.timeExiste(mandanteId) || !partidaModel.timeExiste(visitanteId)) return "Um ou ambos os times não foram encontrados.";
    return null;
}
function listar(req, res) {
    const { rodada, status } = req.query;
    if (rodada !== undefined && (!/^\d+$/.test(rodada) || Number(rodada) <= 0)) return res.status(400).json({ erro: "Rodada inválida." });
    if (status !== undefined && !["agendada", "finalizada"].includes(status)) return res.status(400).json({ erro: "Status inválido." });
    return res.status(200).json(partidaModel.listar(req.query));
}
function buscarPorId(req, res) {
    if (!validarId(req.params.id)) return res.status(400).json({ erro: "ID da partida inválido." });
    const partida = partidaModel.buscarPorId(Number(req.params.id));
    if (!partida) return res.status(404).json({ erro: "Partida não encontrada." });
    return res.status(200).json(partida);
}
function criar(req, res) {
    const erro = validarDados(req.body);
    if (erro) return res.status(400).json({ erro });
    const resultado = partidaModel.criar(req.body);
    const id = Number(resultado.lastInsertRowid);
    return res.location(`/api/partidas/${id}`).status(201).json({ id });
}
function atualizar(req, res) {
    if (!validarId(req.params.id)) return res.status(400).json({ erro: "ID da partida inválido." });
    const partida = partidaModel.buscarPorId(Number(req.params.id));
    if (!partida) return res.status(404).json({ erro: "Partida não encontrada." });
    if (partida.status === "finalizada") return res.status(409).json({ erro: "Uma partida finalizada não pode ser alterada." });
    const erro = validarDados(req.body);
    if (erro) return res.status(400).json({ erro });
    partidaModel.atualizar(Number(req.params.id), req.body);
    return res.status(200).json({ mensagem: "Partida atualizada com sucesso." });
}
function registrarResultado(req, res) {
    if (!validarId(req.params.id)) return res.status(400).json({ erro: "ID da partida inválido." });
    const partida = partidaModel.buscarPorId(Number(req.params.id));
    if (!partida) return res.status(404).json({ erro: "Partida não encontrada." });
    if (partida.status === "finalizada") return res.status(409).json({ erro: "O resultado desta partida já foi registrado." });
    const { golsMandante, golsVisitante } = req.body || {};
    if (!Number.isInteger(golsMandante) || golsMandante < 0 || !Number.isInteger(golsVisitante) || golsVisitante < 0)
        return res.status(400).json({ erro: "Informe gols inteiros iguais ou maiores que zero." });
    partidaModel.registrarResultado(Number(req.params.id), golsMandante, golsVisitante);
    return res.status(200).json({ mensagem: "Resultado registrado com sucesso." });
}
function remover(req, res) {
    if (!validarId(req.params.id)) return res.status(400).json({ erro: "ID da partida inválido." });
    if (!partidaModel.buscarPorId(Number(req.params.id))) return res.status(404).json({ erro: "Partida não encontrada." });
    partidaModel.remover(Number(req.params.id));
    return res.status(204).send();
}
module.exports = { listar, buscarPorId, criar, atualizar, registrarResultado, remover };
