const db = require("../db");

function listarPorTime(timeId) {
    return db.prepare(`
        SELECT id, timeId, nome, numero, posicao
        FROM jogadores
        WHERE timeId = ?
        ORDER BY numero
    `).all(timeId);
}

function timeExiste(timeId) {
    return Boolean(db.prepare("SELECT id FROM times WHERE id = ?").get(timeId));
}

function buscarPorNumero(timeId, numero, jogadorId = null) {
    if (jogadorId === null) {
        return db.prepare(`
            SELECT id
            FROM jogadores
            WHERE timeId = ? AND numero = ?
        `).get(timeId, numero);
    }

    return db.prepare(`
        SELECT id
        FROM jogadores
        WHERE timeId = ? AND numero = ? AND id != ?
    `).get(timeId, numero, jogadorId);
}

function buscarPorId(timeId, jogadorId) {
    return db.prepare(`
        SELECT id, timeId, nome, numero, posicao
        FROM jogadores
        WHERE timeId = ? AND id = ?
    `).get(timeId, jogadorId);
}

function atualizar(timeId, jogadorId, dados) {
    return db.prepare(`
        UPDATE jogadores
        SET nome = ?, numero = ?, posicao = ?
        WHERE timeId = ? AND id = ?
    `).run(dados.nome, dados.numero, dados.posicao, timeId, jogadorId);
}

function criar(dados) {
    return db.prepare(`
        INSERT INTO jogadores (timeId, nome, numero, posicao)
        VALUES (?, ?, ?, ?)
    `).run(dados.timeId, dados.nome, dados.numero, dados.posicao);
}

module.exports = {
    listarPorTime,
    timeExiste,
    buscarPorNumero,
    buscarPorId,
    criar,
    atualizar
};
