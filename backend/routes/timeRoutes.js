const express = require("express");
const router = express.Router();

const timeController = require("../controllers/timeController");

router.get("/", timeController.listar);
router.get("/:id", timeController.buscarPorId);

router.post("/", timeController.criar);

router.put("/:id", timeController.atualizar);

router.delete("/:id", timeController.remover);

module.exports = router;