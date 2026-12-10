const test = require("node:test");
const assert = require("node:assert/strict");
const db = require("../db");
const partidaModel = require("../models/partidaModel");
const timeModel = require("../models/timeModel");

test("as cinco tabelas do sistema existem", () => {
    const tabelas = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all().map(item => item.name);
    for (const nome of ["modalidades", "times", "jogadores", "partidas", "usuarios"]) {
        assert.ok(tabelas.includes(nome), `Tabela ${nome} não encontrada`);
    }
});

test("a integridade de chaves estrangeiras está habilitada", () => {
    assert.equal(db.pragma("foreign_keys", { simple: true }), 1);
});

test("o número da camisa possui índice único por time", () => {
    const indices = db.prepare("PRAGMA index_list('jogadores')").all();
    assert.ok(indices.some(indice => indice.name === "jogadores_time_numero_unico" && indice.unique === 1));
});

test("os modelos conseguem consultar times e classificação", () => {
    assert.ok(Array.isArray(timeModel.listar()));
    assert.ok(Array.isArray(partidaModel.classificacao()));
});

test.after(() => db.close());
