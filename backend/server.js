require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const express = require("express");
const session = require("express-session");
const cors = require("cors");

const timeRoutes = require("./routes/timeRoutes");
const jogadorRoutes = require("./routes/jogadorRoutes");
const modalidadeRoutes = require("./routes/modalidadeRoutes");
const authRoutes = require("./routes/auth-routes");
const partidaRoutes = require("./routes/partidaRoutes");
const classificacaoRoutes = require("./routes/classificacaoRoutes");

const app = express();
const PORTA = process.env.PORT || 3000;
const ORIGEM_FRONTEND = process.env.FRONTEND_ORIGIN || "http://localhost:5500";
const sessionSecret = process.env.SESSION_SECRET ||
    (process.env.NODE_ENV !== "production" ? "segredo-local-apenas-desenvolvimento" : null);

if (!sessionSecret) {
    throw new Error("SESSION_SECRET precisa estar definido em produção.");
}

app.use(cors({
    origin: ORIGEM_FRONTEND,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

app.use(session({
    name: "connect.sid",
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 24 * 60 * 60 * 1000
    }
}));

app.use((req, res, next) => {
    console.log(`${new Date().toLocaleString()} - ${req.method} ${req.url}`);
    next();
});

app.use("/auth", authRoutes);
app.use("/api/times/:id/jogadores", jogadorRoutes);
app.use("/api/times", timeRoutes);
app.use("/api/modalidades", modalidadeRoutes);
app.use("/api/partidas", partidaRoutes);
app.use("/api/classificacao", classificacaoRoutes);

app.get("/", (req, res) => {
    res.status(200).json({ mensagem: "API do Campeonato funcionando." });
});

app.use((erro, req, res, next) => {
    if (res.headersSent) return next(erro);
    if (erro.status === 400 || erro.type === "entity.parse.failed") {
        return res.status(400).json({ erro: "JSON inválido." });
    }
    console.error(erro);
    return res.status(500).json({ erro: "Erro interno do servidor." });
});

if (require.main === module) {
    app.listen(PORTA, () => {
        console.log(`Servidor rodando em http://localhost:${PORTA}`);
    });
}

module.exports = app;
