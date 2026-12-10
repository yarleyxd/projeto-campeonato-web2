const jogadorModel = require("../models/jogadorModel");
const db = require("../db");

function listar(filtros = {}) {
    let sql = `
        SELECT
            t.id,
            t.nome,
            t.cidade,
            t.fundacao,
            t.tecnico,
            t.ativo,
            m.nome AS modalidade
        FROM times t
        INNER JOIN modalidades m
            ON t.modalidade_id = m.id
        WHERE 1=1
    `;

    const params = [];

    if (filtros.cidade) {
        sql += " AND t.cidade = ?";
        params.push(filtros.cidade);
    }

    if (filtros.modalidade) {
        sql += " AND m.nome = ?";
        params.push(filtros.modalidade);
    }

    if (filtros.ativo !== undefined) {
        sql += " AND t.ativo = ?";
        params.push(Number(filtros.ativo));
    }

    if (filtros.fundacaoMin) {
        sql += " AND t.fundacao >= ?";
        params.push(Number(filtros.fundacaoMin));
    }

    return db.prepare(sql).all(...params);
}

function buscarPorId(id) {
    return db.prepare(`
        SELECT *
        FROM times
        WHERE id = ?
    `).get(id);
}

function buscarPorNome(nome, idIgnorado = null) {
    if (idIgnorado === null) {
        return db.prepare(`
            SELECT id FROM times
            WHERE LOWER(nome) = LOWER(?)
        `).get(nome);
    }

    return db.prepare(`
        SELECT id FROM times
        WHERE LOWER(nome) = LOWER(?) AND id != ?
    `).get(nome, idIgnorado);
}

function modalidadeExiste(id) {
    return Boolean(db.prepare(`
        SELECT id FROM modalidades WHERE id = ?
    `).get(id));
}

function criar(dados) {
    return db.prepare(`
        INSERT INTO times
        (nome,cidade,fundacao,tecnico,ativo,modalidade_id)
        VALUES (?,?,?,?,?,?)
    `).run(
        dados.nome,
        dados.cidade,
        dados.fundacao,
        dados.tecnico,
        dados.ativo,
        dados.modalidade_id
    );
}

function atualizar(id, dados) {
    return db.prepare(`
        UPDATE times
        SET nome=?,
            cidade=?,
            fundacao=?,
            tecnico=?,
            ativo=?,
            modalidade_id=?
        WHERE id=?
    `).run(
        dados.nome,
        dados.cidade,
        dados.fundacao,
        dados.tecnico,
        dados.ativo,
        dados.modalidade_id,
        id
    );
}

function possuiPartidas(id) {
    return Boolean(db.prepare("SELECT id FROM partidas WHERE mandanteId = ? OR visitanteId = ? LIMIT 1").get(id, id));
}

function possuiJogadores(id) {
    return Boolean(db.prepare("SELECT id FROM jogadores WHERE timeId = ? LIMIT 1").get(id));
}

function remover(id) {
    return db.prepare(`
        DELETE FROM times
        WHERE id=?
    `).run(id);
}

module.exports = {
    listar,
    buscarPorId,
    buscarPorNome,
    modalidadeExiste,
    criar,
    atualizar,
    remover,
    possuiPartidas,
    possuiJogadores
};