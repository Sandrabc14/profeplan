const db = require("../config/db");

exports.guardarNotas = async (req, res) => {
  try {
    const notas = req.body;

    for (const nota of notas) {
      await db.execute(
        "INSERT INTO notas (alumno, nota1, nota2, media) VALUES (?, ?, ?, ?)",
        [nota.alumno, nota.nota1, nota.nota2, nota.media]
      );
    }

    res.json({ mensaje: "Notas guardadas correctamente" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al guardar notas" });
  }
};