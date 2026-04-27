const db = require("../config/db");
const bcrypt = require('bcrypt');

const crearUsuario = async (nombre, email, password, rol) => {
  const hash = await bcrypt.hash(password, 10);

  const [result] = await db.execute(
    "INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)",
    [nombre, email, hash, rol]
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

