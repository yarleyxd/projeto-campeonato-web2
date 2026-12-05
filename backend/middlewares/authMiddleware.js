function exigirLogin(req, res, next) {
    if (!req.session || !req.session.usuario) {
        return res.status(401).json({
            erro: "Usuário não autenticado."
        });
    }

    next();
}

function exigirPapel(...papeisPermitidos) {
    return (req, res, next) => {
        if (!req.session || !req.session.usuario) {
            return res.status(401).json({
                erro: "Usuário não autenticado."
            });
        }

        if (!papeisPermitidos.includes(req.session.usuario.papel)) {
            return res.status(403).json({
                erro: "Acesso negado."
            });
        }

        next();
    };
}

module.exports = {
    exigirLogin,
    exigirPapel
};