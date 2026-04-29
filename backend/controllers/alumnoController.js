const alumnoModel = require("../models/alumnoModel");

// 📌 LISTAR
exports.obtenerAlumnos = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ mensaje: "No autorizado" });
    }

    const usuario_id = req.user.id;

    const alumnos = await alumnoModel.obtenerAlumnosPorProfesor(usuario_id);

    return res.json(alumnos);

  } catch (error) {
    console.error("🔥 ERROR ALUMNOS:", error);
    return res.status(500).json({ mensaje: "Error al obtener alumnos" });
  }
};

// 📌 CREAR
exports.crearAlumno = async (req, res) => {
  try {
    const usuario_id = req.user.id;
    const { nombre, curso, alergia } = req.body;

    await alumnoModel.crearAlumno(nombre, curso, alergia, usuario_id);

    res.status(201).json({ mensaje: "Alumno creado" });

  } catch (error) {
    res.status(500).json({ mensaje: "Error al crear alumno" });
  }
};

// 📌 ACTUALIZAR
exports.actualizarAlumno = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, curso, alergia } = req.body;

    await alumnoModel.actualizarAlumno(id, nombre, curso, alergia);

    res.json({ mensaje: "Alumno actualizado" });

  } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar alumno" });
  }
};

// 📌 BORRAR
exports.eliminarAlumno = async (req, res) => {
  try {
    const { id } = req.params;

    await alumnoModel.eliminarAlumno(id);

    res.json({ mensaje: "Alumno eliminado" });

  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar alumno" });
  }
};