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

module.exports = {
    listarPorTime,
    timeExiste
};
