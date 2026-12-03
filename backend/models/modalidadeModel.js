const db = require("../db");

function listarModalidades() {
    return db.prepare(`
        SELECT * FROM modalidades
        ORDER BY nome
    `).all();
}

module.exports = {
    listarModalidades
};