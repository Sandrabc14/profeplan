const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

router.post("/registrar", authController.registrar);
router.post("/login", authController.login);
console.log("🔥 AUTH CONTROLLER CARGADO");

module.exports = router;