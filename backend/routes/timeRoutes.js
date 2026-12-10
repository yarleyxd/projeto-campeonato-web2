
const express = require("express");
const router = express.Router();
const timeController = require("../controllers/timeController");

const {
    exigirLogin,
    exigirPapel
} = require("../middlewares/authMiddleware");

router.get("/", timeController.listar);

router.get("/:id", timeController.buscarPorId);

router.get("/:id/jogadores", timeController.listarJogadores);

router.post(
    "/",
    exigirLogin,
    timeController.criar
);

router.put(
    "/:id",
    exigirLogin,
    timeController.atualizar
);

router.delete(
    "/:id",
    exigirLogin,
    exigirPapel("admin"),
    timeController.remover
);

module.exports = router;
