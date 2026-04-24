const express = require('express');
const router = express.Router();

const alumnoController = require('../controllers/alumnoController');
const authMiddleware = require('../middleware/authMiddleware'); // 👈 Middleware de seguridad

// Ruta protegida → solo usuarios logueados
router.get('/', authMiddleware, alumnoController.obtenerAlumnos);

module.exports = router;