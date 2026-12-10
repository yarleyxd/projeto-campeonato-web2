
const db = require("../db");

function listar(filtros = {}) {
    let sql = `
        SELECT p.id, p.mandanteId, mandante.nome AS mandante,
            p.visitanteId, visitante.nome AS visitante, p.rodada, p.data,
            p.golsMandante, p.golsVisitante, p.status
        FROM partidas p
        INNER JOIN times mandante ON mandante.id = p.mandanteId
        INNER JOIN times visitante ON visitante.id = p.visitanteId
        WHERE 1 = 1
    `;

    const params = [];

    if (filtros.rodada !== undefined) {
        sql += " AND p.rodada = ?";
        params.push(Number(filtros.rodada));
    }

    if (filtros.status !== undefined) {
        sql += " AND p.status = ?";
        params.push(filtros.status);
    }

    sql += " ORDER BY p.rodada, p.data, p.id";

    return db.prepare(sql).all(...params);
}

function buscarPorId(id) {
    return db.prepare("SELECT * FROM partidas WHERE id = ?").get(id);
}

function timeExiste(id) {
    return Boolean(db.prepare("SELECT id FROM times WHERE id = ?").get(id));
}

function criar(dados) {
    return db.prepare(`
        INSERT INTO partidas (mandanteId, visitanteId, rodada, data)
        VALUES (?, ?, ?, ?)
    `).run(dados.mandanteId, dados.visitanteId, dados.rodada, dados.data);
}

function atualizar(id, dados) {
    return db.prepare(`
        UPDATE partidas
        SET mandanteId=?, visitanteId=?, rodada=?, data=?
        WHERE id=?
    `).run(dados.mandanteId, dados.visitanteId, dados.rodada, dados.data, id);
}

function registrarResultado(id, golsMandante, golsVisitante) {
    return db.prepare(`
        UPDATE partidas
        SET golsMandante=?, golsVisitante=?, status='finalizada'
        WHERE id=?
    `).run(golsMandante, golsVisitante, id);
}

function remover(id) {
    return db.prepare("DELETE FROM partidas WHERE id = ?").run(id);
}

function timePossuiPartidas(id) {
    return Boolean(
        db.prepare(`
            SELECT id FROM partidas
            WHERE mandanteId=? OR visitanteId=?
            LIMIT 1
        `).get(id, id)
    );
}

function classificacao() {
    return db.prepare(`
        SELECT t.id AS timeId, t.nome AS time,
            COALESCE(SUM(CASE
                WHEN p.id IS NULL THEN 0
                WHEN (p.mandanteId=t.id AND p.golsMandante>p.golsVisitante)
                  OR (p.visitanteId=t.id AND p.golsVisitante>p.golsMandante) THEN 3
                WHEN p.golsMandante=p.golsVisitante THEN 1 ELSE 0 END), 0) AS pontos,
            COALESCE(SUM(CASE WHEN p.id IS NULL THEN 0
                WHEN p.mandanteId=t.id THEN p.golsMandante-p.golsVisitante
                ELSE p.golsVisitante-p.golsMandante END), 0) AS saldoGols
        FROM times t
        INNER JOIN modalidades m ON m.id = t.modalidade_id
        LEFT JOIN partidas p
            ON (p.mandanteId=t.id OR p.visitanteId=t.id)
            AND p.status='finalizada'
        WHERE m.nome = 'Futebol'
        GROUP BY t.id, t.nome
        ORDER BY pontos DESC, saldoGols DESC, t.nome ASC
    `).all();
}

module.exports = {
    listar,
    buscarPorId,
    timeExiste,
    criar,
    atualizar,
    registrarResultado,
    remover,
    timePossuiPartidas,
    classificacao
};
