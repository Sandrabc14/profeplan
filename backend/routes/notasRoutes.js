const express = require("express");
const router = express.Router();
const notasController = require("../controllers/notasController");

router.post("/notas", notasController.guardarNotas);

module.exports = router;