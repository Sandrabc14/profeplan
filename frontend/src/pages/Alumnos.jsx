import { useState, useEffect } from "react";

export default function Alumnos() {
  const [alumnos, setAlumnos] = useState([]);
  const [expanded, setExpanded] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:3000/api/alumnos", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(async (res) => {
        const data = await res.json();

        console.log("STATUS:", res.status);
        console.log("DATA:", data);

        if (!res.ok) {
          throw new Error(data.mensaje || "Error al cargar alumnos");
        }

        // Asegura que siempre sea array
        setAlumnos(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.log("ERROR:", err.message);
        setError(err.message);
        setAlumnos([]);
      });
  }, []);

  const toggleInfo = (id) => {
    setExpanded(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div style={{ padding: "1rem" }}>

      {/* ERROR CONTROLADO */}
      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      {/* SI NO HAY ALUMNOS */}
      {!error && alumnos.length === 0 && (
        <p>No hay alumnos para mostrar</p>
      )}

      {/* LISTA */}
      {alumnos.map(alumno => (
        <div key={alumno.id} className="alumno">

          <button onClick={() => toggleInfo(alumno.id)}>
            {alumno.nombre}
          </button>

          {expanded[alumno.id] && (
            <div>
              <p>Curso: {alumno.curso}</p>
              <p>Alergia: {alumno.alergia}</p>
            </div>
          )}

        </div>
      ))}

    </div>
  );
}