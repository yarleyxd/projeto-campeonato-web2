const express = require("express");

const timeRoutes = require("./routes/timeRoutes");
const modalidadeRoutes = require("./routes/modalidadeRoutes");

const app = express();

app.use(express.json());


app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

// Registro das requisições
app.use((req, res, next) => {
    console.log(`${new Date().toLocaleString()} - ${req.method} ${req.url}`);
    next();
});

// Registro das rotas
app.use("/api/times", timeRoutes);
app.use("/api/modalidades", modalidadeRoutes);


// Iniciar servidor
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});