const db = require("../db");

function buscarPorEmail(email) {
    return db.prepare(`
        SELECT id, email, senha_hash, papel
        FROM usuarios
        WHERE email = ? COLLATE NOCASE
    `).get(email.trim().toLowerCase());
}

function buscarPorId(id) {
    return db.prepare(`
        SELECT id, email, senha_hash, papel
        FROM usuarios
        WHERE id = ?
    `).get(id);
}

function criar({ email, senha_hash, papel = "user" }) {
    return db.prepare(`
        INSERT INTO usuarios (email, senha_hash, papel)
        VALUES (?, ?, ?)
    `).run(email.trim().toLowerCase(), senha_hash, papel);
}

module.exports = {
    buscarPorEmail,
    buscarPorId,
    criar
};
