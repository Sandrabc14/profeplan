const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const usuarioModel = require("../models/usuarioModel");

/* =========================
   REGISTRO
========================= */
exports.registrar = async (req, res) => {
  const { nombre, email, password, rol } = req.body;

  try {
    console.log("PASSWORD ORIGINAL:", password);

    // ❌ NO HASH AQUÍ
    // 👉 mandamos el password en texto plano al model

    await usuarioModel.crearUsuario(nombre, email, password, rol);

    res.status(201).json({ mensaje: "Usuario creado correctamente" });

  } catch (error) {
    console.error("🔥 ERROR REGISTRO:", error);
    res.status(500).json({ mensaje: "Error en el registro" });
  }
};

/* =========================
   LOGIN
========================= */
exports.login = async (req, res) => {
  let { email, password } = req.body;

  try {
    email = email?.trim();
    password = password?.trim();

    console.log("EMAIL INPUT:", email);
    console.log("PASSWORD INPUT:", password);

    const usuario = await usuarioModel.buscarPorEmail(email);

    console.log("USUARIO BD:", usuario);

    if (!usuario) {
      return res.status(400).json({ mensaje: "Usuario no encontrado" });
    }

    const passwordValida = await bcrypt.compare(password, usuario.password);

    console.log("RESULTADO BCRYPT:", passwordValida);

    if (!passwordValida) {
      return res.status(400).json({ mensaje: "Contraseña incorrecta" });
    }

    const token = jwt.sign(
      { id: usuario.id, rol: usuario.rol },
      process.env.JWT_SECRET || "secretodeseguridad",
      { expiresIn: "1d" }
    );

    return res.json({
      token,
      nombre: usuario.nombre
    });

  } catch (error) {
    console.error("🔥 ERROR LOGIN:", error);
    return res.status(500).json({ mensaje: "Error del servidor" });
  }
};