const db = require("../config/db");

// 📌 OBTENER TODOS (del profesor logueado)
const obtenerAlumnosPorProfesor = async (usuario_id) => {
  const [rows] = await db.execute(
    "SELECT * FROM alumnos WHERE usuario_id = ?",
    [usuario_id]
  );
  return rows;
};

// 📌 CREAR
const crearAlumno = async (nombre, curso, alergia, usuario_id) => {
  const [result] = await db.execute(
    "INSERT INTO alumnos (nombre, curso, alergia, usuario_id) VALUES (?, ?, ?, ?)",
    [nombre, curso, alergia, usuario_id]
  );
  return result;
};

// 📌 ACTUALIZAR
const actualizarAlumno = async (id, nombre, curso, alergia) => {
  const [result] = await db.execute(
    "UPDATE alumnos SET nombre=?, curso=?, alergia=? WHERE id=?",
    [nombre, curso, alergia, id]
  );
  return result;
};

// 📌 BORRAR
const eliminarAlumno = async (id) => {
  const [result] = await db.execute(
    "DELETE FROM alumnos WHERE id=?",
    [id]
  );
  return result;
};

module.exports = {
  obtenerAlumnosPorProfesor,
  crearAlumno,
  actualizarAlumno,
  eliminarAlumno
};