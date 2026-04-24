const db = require("../config/db");

const crearAlumno = async (nombre, curso, alergias, profesor_id) => {
  const [result] = await db.execute(
    "INSERT INTO alumnos (nombre, curso, alergias, profesor_id) VALUES (?, ?, ?, ?)",
    [nombre, curso, alergias, profesor_id]
  );
  return result;
};

const obtenerAlumnosPorProfesor = async (profesor_id) => {
  const [rows] = await db.execute(
    "SELECT * FROM alumnos WHERE profesor_id = ?",
    [profesor_id]
  );
  return rows;
};

module.exports = {
  crearAlumno,
  obtenerAlumnosPorProfesor
};

