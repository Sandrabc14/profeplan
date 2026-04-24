const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  let token = req.header("Authorization");

  if (!token) {
    return res.status(401).json({ mensaje: "Acceso denegado" });
  }

  // Quitamos "Bearer "
  if (token.startsWith("Bearer ")) {
    token = token.slice(7);
  }

  try {
    const verificado = jwt.verify(token, process.env.JWT_SECRET || 'secretodeseguridad');

    // 👇 IMPORTANTE: usamos SIEMPRE req.user
    req.user = verificado;

    next();
  } catch (error) {
    console.error("Error token:", error);
    res.status(403).json({ mensaje: "Token inválido" });
  }
};