require("dotenv").config();

const express = require("express");
const session = require("express-session");
const cors = require("cors");

const timeRoutes = require("./routes/timeRoutes");
const modalidadeRoutes = require("./routes/modalidadeRoutes");
const authRoutes = require("./routes/auth-routes");

const app = express();
const PORTA = process.env.PORT || 3000;
const ORIGEM_FRONTEND = process.env.FRONTEND_ORIGIN || "http://localhost:5500";
const sessionSecret = process.env.SESSION_SECRET ||
    (process.env.NODE_ENV !== "production" ? "segredo-local-apenas-desenvolvimento" : null);

if (!sessionSecret) {
    throw new Error("SESSION_SECRET precisa estar definido em produção.");
}

// CORS precisa permitir a origem exata e credenciais para o navegador enviar cookies.
app.use(cors({
    origin: ORIGEM_FRONTEND,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// A sessão deve ser configurada antes de qualquer rota que leia req.session.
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

// Registro simples de requisições. nunca registrar corpo, senha ou hash.
app.use((req, res, next) => {
    console.log(`${new Date().toLocaleString()} - ${req.method} ${req.url}`);
    next();
});

app.use("/auth", authRoutes);
app.use("/api/times", timeRoutes);
app.use("/api/modalidades", modalidadeRoutes);

app.get("/", (req, res) => {
    res.status(200).json({ mensagem: "API do Campeonato funcionando." });
});

if (require.main === module) {
    app.listen(PORTA, () => {
        console.log(`Servidor rodando em http://localhost:${PORTA}`);
    });
}

module.exports = app;
