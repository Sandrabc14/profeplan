const db = require("../config/db");

const crearUsuario = async (nombre, email, password, rol) => {
  const [result] = await db.execute(
    "INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)",
    [nombre, email, password, rol]
  );
  return result;
};

const buscarPorEmail = async (email) => {
  const [rows] = await db.execute(
    "SELECT * FROM usuarios WHERE email = ?",
    [email]
  );
  return rows[0];
};

module.exports = {
  crearUsuario,
  buscarPorEmail
};