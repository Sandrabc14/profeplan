const express = require("express");
const router = express.Router();
const notasController = require("../controllers/notasController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/notas", authMiddleware, notasController.guardarNotas);

module.exports = router;