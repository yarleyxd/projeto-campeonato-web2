
require("dotenv").config({
    path: require("path").join(__dirname, ".env")
});

const bcrypt = require("bcrypt");
const db = require("./db");

const senhaAdmin = process.env.SEED_ADMIN_PASSWORD;
const senhaUser = process.env.SEED_USER_PASSWORD;

if (!senhaAdmin || !senhaUser) {
    console.error("Defina SEED_ADMIN_PASSWORD e SEED_USER_PASSWORD no arquivo .env.");
    process.exitCode = 1;
    db.close();
} else {
    const modalidades = ["Futebol", "Futsal", "Voleibol", "Basquete", "Handebol"];

    const times = [
        { nome: "Corinthians", cidade: "São Paulo", fundacao: 1910, tecnico: "Clarence Seedorf", ativo: 1, modalidade: "Futebol" },
        { nome: "Ceará", cidade: "Capital do Ceará", fundacao: 1914, tecnico: "Anderson Batatais", ativo: 1, modalidade: "Futebol" },
        { nome: "Flamengo", cidade: "Rio de Janeiro", fundacao: 1895, tecnico: "Leonardo Jardim", ativo: 1, modalidade: "Futebol" },
        { nome: "São Paulo", cidade: "São Paulo", fundacao: 1930, tecnico: "Dorival Júnior", ativo: 1, modalidade: "Futebol" },
        { nome: "Fortaleza", cidade: "Fortaleza", fundacao: 1918, tecnico: "Juan Pablo Vojvoda", ativo: 1, modalidade: "Futebol" },
        { nome: "Palmeiras", cidade: "São Paulo", fundacao: 1914, tecnico: "Abel Ferreira", ativo: 1, modalidade: "Futebol" },
        { nome: "Santos", cidade: "Santos", fundacao: 1912, tecnico: "Cuca", ativo: 1, modalidade: "Futebol" },
        { nome: "Grêmio", cidade: "Porto Alegre", fundacao: 1903, tecnico: "Renato Portaluppi", ativo: 1, modalidade: "Futebol" },
        { nome: "Sada Cruzeiro", cidade: "Betim", fundacao: 2006, tecnico: "Filipe Ferraz", ativo: 1, modalidade: "Voleibol" },
        { nome: "Bauru Basket", cidade: "Bauru", fundacao: 1994, tecnico: "Paulo Jaú", ativo: 1, modalidade: "Basquete" }
    ];

    const inserirModalidade = db.prepare(
        "INSERT OR IGNORE INTO modalidades (nome) VALUES (?)"
    );

    const buscarModalidade = db.prepare(
        "SELECT id FROM modalidades WHERE nome = ?"
    );

    const inserirTime = db.prepare(`
        INSERT OR IGNORE INTO times
        (nome, cidade, fundacao, tecnico, ativo, modalidade_id)
        VALUES (?, ?, ?, ?, ?, ?)
    `);

    const inserirUsuario = db.prepare(`
        INSERT INTO usuarios (email, senha_hash, papel)
        VALUES (?, ?, ?)
        ON CONFLICT(email) DO UPDATE SET
            senha_hash = excluded.senha_hash,
            papel = excluded.papel
    `);

    const buscarTime = db.prepare(
        "SELECT id FROM times WHERE nome = ?"
    );

    const inserirJogador = db.prepare(`
        INSERT INTO jogadores (timeId, nome, numero, posicao)
        SELECT ?, ?, ?, ?
        WHERE NOT EXISTS (
            SELECT 1 FROM jogadores
            WHERE timeId = ? AND nome = ?
        )
    `);

    const inserirPartida = db.prepare(`
        INSERT INTO partidas
        (mandanteId, visitanteId, rodada, data, golsMandante, golsVisitante, status)
        SELECT ?, ?, ?, ?, ?, ?, ?
        WHERE NOT EXISTS (
            SELECT 1 FROM partidas
            WHERE mandanteId = ?
            AND visitanteId = ?
            AND rodada = ?
            AND data = ?
        )
    `);

    const executarSeed = db.transaction(() => {
        for (const nome of modalidades) {
            inserirModalidade.run(nome);
        }

        for (const time of times) {
            const modalidade = buscarModalidade.get(time.modalidade);

            inserirTime.run(
                time.nome,
                time.cidade,
                time.fundacao,
                time.tecnico,
                time.ativo,
                modalidade.id
            );
        }

        // Mantém a cidade correta do Corinthians em bancos já existentes.
        db.prepare("UPDATE times SET cidade = ? WHERE nome = ?").run("São Paulo", "Corinthians");

        inserirUsuario.run(
            "admin@campeonato.com",
            bcrypt.hashSync(senhaAdmin, 10),
            "admin"
        );

        inserirUsuario.run(
            "usuario@campeonato.com",
            bcrypt.hashSync(senhaUser, 10),
            "user"
        );

        const corinthians = buscarTime.get("Corinthians").id;
        const ceara = buscarTime.get("Ceará").id;
        const flamengo = buscarTime.get("Flamengo").id;
        const saoPaulo = buscarTime.get("São Paulo").id;
        const fortaleza = buscarTime.get("Fortaleza").id;
        const palmeiras = buscarTime.get("Palmeiras").id;
        const santos = buscarTime.get("Santos").id;
        const gremio = buscarTime.get("Grêmio").id;
        const cruzeiro = buscarTime.get("Sada Cruzeiro").id;
        const bauru = buscarTime.get("Bauru Basket").id;

        // Remove os jogadores fictícios da versão anterior do seed.
        db.prepare(`
            DELETE FROM jogadores
            WHERE nome LIKE 'Atleta %'
        `).run();

        // Jogadores reais dos elencos de 2026.
        // Estrutura: [timeId, nome, numero, posição]

        const jogadores = [
            // Corinthians
            [corinthians, "Hugo Souza", 1, "Goleiro"],
            [corinthians, "Rodrigo Garro", 8, "Meio-campista"],
            [corinthians, "Yuri Alberto", 9, "Atacante"],

            // Ceará
            [ceara, "Renzo López", 9, "Atacante"],
            [ceara, "Lucas Mugni", 10, "Meio-campista"],
            [ceara, "Matheus Araújo", 8, "Meio-campista"],
            [ceara, "Zanocelo", 25, "Meio-campista"],

            // Flamengo
            [flamengo, "Agustín Rossi", 1, "Goleiro"],
            [flamengo, "Giorgian de Arrascaeta", 10, "Meio-campista"],
            [flamengo, "Pedro", 9, "Atacante"],

            // São Paulo
            [saoPaulo, "Rafael", 23, "Goleiro"],
            [saoPaulo, "Jonathan Calleri", 9, "Atacante"],
            [saoPaulo, "Luciano", 10, "Atacante"],

            // Fortaleza
            [fortaleza, "João Ricardo", 1, "Goleiro"],
            [fortaleza, "Maílton", 22, "Defensor"],
            [fortaleza, "Juan Martín Miritello", 9, "Atacante"],
            [fortaleza, "Vitinho", 11, "Atacante"],

            // Palmeiras
            [palmeiras, "Carlos Miguel", 1, "Goleiro"],
            [palmeiras, "Gustavo Gómez", 15, "Defensor"],
            [palmeiras, "Andreas Pereira", 8, "Meio-campista"],
            [palmeiras, "Vitor Roque", 9, "Atacante"],

            // Santos
            [santos, "Gabriel Brazão", 77, "Goleiro"],
            [santos, "Neymar", 10, "Atacante"],
            [santos, "Gabigol", 9, "Atacante"],
            [santos, "Philippe Coutinho", 11, "Meio-campista"],

            // Grêmio
            [gremio, "Weverton", 1, "Goleiro"],
            [gremio, "Walter Kannemann", 4, "Defensor"],
            [gremio, "Mathías Villasanti", 20, "Meio-campista"],
            [gremio, "Carlos Vinícius", 95, "Atacante"],

            // Sada Cruzeiro - Voleibol
            [cruzeiro, "Welinton Oppenkoski", 1, "Oposto"],
            [cruzeiro, "Bruno Teixeira", 2, "Central"],
            [cruzeiro, "Gustavo Campelo", 3, "Levantador"],
            [cruzeiro, "Yoandy Leal", 9, "Ponteiro"],

            // Bauru Basket - Basquete
            [bauru, "Harris", 1, "Armador"],
            [bauru, "Vieta", 2, "Ala"],
            [bauru, "Bennett", 3, "Ala/Armador"],
            [bauru, "Caio", 5, "Armador"]
        ];

        for (const jogador of jogadores) {
            inserirJogador.run(
                ...jogador,
                jogador[0],
                jogador[1]
            );
        }

        // Partidas do campeonato: oito times de futebol.
        const partidas = [
            // Primeira rodada
            [corinthians, ceara, 1, "2026-12-01", 2, 1, "finalizada"],
            [flamengo, fortaleza, 1, "2026-12-01", 1, 2, "finalizada"],
            [palmeiras, santos, 1, "2026-12-01", 2, 0, "finalizada"],
            [gremio, saoPaulo, 1, "2026-12-01", 0, 1, "finalizada"],

            // Segunda rodada
            [flamengo, saoPaulo, 2, "2026-12-08", 1, 1, "finalizada"],
            [corinthians, palmeiras, 2, "2026-12-08", 2, 1, "finalizada"],
            [ceara, santos, 2, "2026-12-08", 1, 0, "finalizada"],
            [fortaleza, gremio, 2, "2026-12-08", 3, 0, "finalizada"],

            // Terceira rodada
            [fortaleza, santos, 3, "2026-12-15", null, null, "agendada"],
            [corinthians, saoPaulo, 3, "2026-12-15", null, null, "agendada"],
            [ceara, flamengo, 3, "2026-12-15", null, null, "agendada"],
            [palmeiras, gremio, 3, "2026-12-15", null, null, "agendada"]
        ];

        for (const partida of partidas) {
            inserirPartida.run(
                ...partida,
                partida[0],
                partida[1],
                partida[2],
                partida[3]
            );
        }
    });

    try {
        executarSeed();

        console.log(
            "Seed executado: modalidades, times, usuários, jogadores e partidas cadastrados."
        );
    } finally {
        db.close();
    }
}
