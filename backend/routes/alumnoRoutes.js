const express = require("express");
const router = express.Router();

const alumnoController = require("../controllers/alumnoController");
const auth = require("../middleware/authMiddleware");

// 🔐 PROTEGIDAS
router.get("/", auth, alumnoController.obtenerAlumnos);
router.post("/", auth, alumnoController.crearAlumno);
router.put("/:id", auth, alumnoController.actualizarAlumno);
router.delete("/:id", auth, alumnoController.eliminarAlumno);

module.exports = router;