{
  alumnos.map(alumno => (
    <div key={alumno.id} className="alumno">

      <button
        onClick={() => toggleInfo(alumno.id)}
      >
        {alumno.nombre}
      </button>

      {expanded[alumno.id] && (
        <div>
          <p>Curso: {alumno.curso}</p>
          <p>Alergias: {alumno.alergias}</p>
        </div>
      )}

    </div>
  ))
}