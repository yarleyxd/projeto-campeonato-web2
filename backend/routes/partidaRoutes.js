const express = require("express");
const router = express.Router();
const partidaController = require("../controllers/partidaController");
const { exigirLogin, exigirPapel } = require("../middlewares/authMiddleware");
const exigirOrganizador = [exigirLogin, exigirPapel("admin")];

router.get("/", partidaController.listar);
router.get("/:id", partidaController.buscarPorId);
router.post("/", ...exigirOrganizador, partidaController.criar);
router.put("/:id", ...exigirOrganizador, partidaController.atualizar);
router.patch("/:id", ...exigirOrganizador, partidaController.registrarResultado);
router.delete("/:id", ...exigirOrganizador, partidaController.remover);
module.exports = router;
