const express = require("express");
const router = express.Router({ mergeParams: true });
const jogadorController = require("../controllers/jogadorController");
const { exigirLogin } = require("../middlewares/authMiddleware");

router.get("/", jogadorController.listarPorTime);
router.post("/", exigirLogin, jogadorController.criar);
router.put("/:jogadorId", exigirLogin, jogadorController.atualizar);

module.exports = router;
