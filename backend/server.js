
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();



app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// RUTAS SIEMPRE ARRIBA
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/notas", require("./routes/notasRoutes"));
app.use("/api/alumnos", require("./routes/alumnoRoutes"));

const PORT = process.env.PORT || 3000;


app.listen(PORT, () => {
  console.log(`Servidor funcionando en puerto ${PORT}`);
});