const express = require("express");
const router = express.Router();

const modalidadeController = require("../controllers/modalidadeController");

router.get("/", modalidadeController.listar);

module.exports = router;
