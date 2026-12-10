const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

const pastaDados = path.join(__dirname, "data");

if (!fs.existsSync(pastaDados)) {
    fs.mkdirSync(pastaDados, { recursive: true });
}

const caminhoBanco = path.join(pastaDados, "campeonato.db");
const db = new Database(caminhoBanco);

db.pragma("foreign_keys = ON");

db.exec(`
    CREATE TABLE IF NOT EXISTS modalidades (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS times (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL UNIQUE,
        cidade TEXT NOT NULL,
        fundacao INTEGER NOT NULL,
        tecnico TEXT NOT NULL,
        ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0, 1)),
        modalidade_id INTEGER NOT NULL,
        FOREIGN KEY (modalidade_id) REFERENCES modalidades(id)
    );

    CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL COLLATE NOCASE UNIQUE,
        senha_hash TEXT NOT NULL,
        papel TEXT NOT NULL DEFAULT 'user'
            CHECK (papel IN ('user', 'admin'))
    );

    CREATE TABLE IF NOT EXISTS jogadores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        timeId INTEGER NOT NULL,
        nome TEXT NOT NULL,
        numero INTEGER NOT NULL,
        posicao TEXT NOT NULL,
        FOREIGN KEY (timeId) REFERENCES times(id)
    );

    CREATE UNIQUE INDEX IF NOT EXISTS jogadores_time_numero_unico
        ON jogadores(timeId, numero);

    CREATE TABLE IF NOT EXISTS partidas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        mandanteId INTEGER NOT NULL,
        visitanteId INTEGER NOT NULL,
        rodada INTEGER NOT NULL,
        data TEXT NOT NULL,
        golsMandante INTEGER,
        golsVisitante INTEGER,
        status TEXT NOT NULL DEFAULT 'agendada',
        FOREIGN KEY (mandanteId) REFERENCES times(id),
        FOREIGN KEY (visitanteId) REFERENCES times(id)
    );
`);

module.exports = db;
