const alumnoModel = require('../models/alumnoModel');

// Usamos exports.nombre para que el router lo encuentre fácil
exports.obtenerAlumnos = async (req, res) => {
  try {
    // Usamos req.user.id porque así lo guarda el middleware ahora
    const profesorId = req.user.id; 

    console.log("Buscando alumnos para el profesor ID:", profesorId);

    const alumnos = await alumnoModel.obtenerAlumnosPorProfesor(profesorId);
    res.json(alumnos);
  } catch (error) {
    console.error("Error en obtenerAlumnos:", error);
    res.status(500).json({ mensaje: "Error del servidor" });
  }
};