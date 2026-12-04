const bcrypt = require("bcrypt");
const usuarioModel = require("../models/usuario-model");

const ROUNDS_BCRYPT = 10;
const MENSAGEM_LOGIN_INVALIDO = "E-mail ou senha incorretos.";

function usuarioPublico(usuario) {
    // Nunca devolve senha_hash ao navegador nem guarda o hash na sessão.
    return {
        id: usuario.id,
        email: usuario.email,
        papel: usuario.papel
    };
}

function validarCredenciaisCadastro(body) {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return "Informe um e-mail e uma senha válidos.";
    }

    const { email, senha } = body;

    if (typeof email !== "string" || !email.trim().includes("@")) {
        return "Informe um e-mail válido.";
    }

    if (typeof senha !== "string" || senha.length < 6) {
        return "A senha deve ter pelo menos 6 caracteres.";
    }

    return null;
}

function registrar(req, res) {
    // A validação acontece antes da operação assíncrona.
    const erro = validarCredenciaisCadastro(req.body);
    if (erro) {
        return res.status(400).json({ erro });
    }

    const email = req.body.email.trim().toLowerCase();
    const existente = usuarioModel.buscarPorEmail(email);

    if (existente) {
        return res.status(409).json({ erro: "Este e-mail já está cadastrado." });
    }

    // O papel recebido do cliente é ignorado: cadastro público é user.
    const senha_hash = bcrypt.hashSync(req.body.senha, ROUNDS_BCRYPT);
    const resultado = usuarioModel.criar({
        email,
        senha_hash,
        papel: "user"
    });

    return res.status(201).json({
        id: Number(resultado.lastInsertRowid),
        email,
        papel: "user"
    });
}

function login(req, res) {
    // A validação vem antes da consulta e da comparação do hash.
    const body = req.body;
    if (
        !body || typeof body !== "object" || Array.isArray(body) ||
        typeof body.email !== "string" || !body.email.trim() ||
        typeof body.senha !== "string" || !body.senha
    ) {
        return res.status(400).json({ erro: "Informe e-mail e senha." });
    }

    const usuario = usuarioModel.buscarPorEmail(body.email);

    // A resposta é a mesma para e-mail inexistente e senha incorreta.
    if (!usuario || !bcrypt.compareSync(body.senha, usuario.senha_hash)) {
        return res.status(401).json({ erro: MENSAGEM_LOGIN_INVALIDO });
    }

    const dadosSessao = usuarioPublico(usuario);

    // Regenerar o identificador reduz o risco de session fixation.
    req.session.regenerate((erroSessao) => {
        if (erroSessao) {
            return res.status(500).json({ erro: "Não foi possível iniciar a sessão." });
        }

        req.session.usuario = dadosSessao;
        return req.session.save((erroSalvamento) => {
            if (erroSalvamento) {
                return res.status(500).json({ erro: "Não foi possível salvar a sessão." });
            }
            return res.status(200).json(dadosSessao);
        });
    });
}

function me(req, res) {
    if (!req.session || !req.session.usuario) {
        return res.status(401).json({ erro: "Você não está autenticado." });
    }

    return res.status(200).json(req.session.usuario);
}

function logout(req, res) {
    if (!req.session) {
        res.clearCookie("connect.sid", {
            httpOnly: true,
            sameSite: "lax",
            path: "/"
        });
        return res.status(204).send();
    }

    req.session.destroy((erro) => {
        if (erro) {
            return res.status(500).json({ erro: "Não foi possível encerrar a sessão." });
        }

        res.clearCookie("connect.sid", {
            httpOnly: true,
            sameSite: "lax",
            path: "/"
        });
        return res.status(204).send();
    });
}

module.exports = {
    registrar,
    login,
    me,
    logout
};
