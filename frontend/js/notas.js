import React, { useState } from 'react';
import './styles.css'; // Asumiendo que usas el mismo archivo CSS

const Notas = () => {
  // Estado simulado (luego lo cargarás del backend)
  const [alumnos, setAlumnos] = useState([
    { id: 1, nombre: 'Ana García', notaExamen1: 8, notaExamen2: 7 },
    { id: 2, nombre: 'Carlos López', notaExamen1: 5, notaExamen2: 6 },
    { id: 3, nombre: 'María Sánchez', notaExamen1: 9, notaExamen2: 10 }
  ]);

  // Función para actualizar la nota en el estado local
  const handleNotaChange = (id, campo, valor) => {
    const nuevosAlumnos = alumnos.map(alumno => 
      alumno.id === id ? { ...alumno, [campo]: parseFloat(valor) || 0 } : alumno
    );
    setAlumnos(nuevosAlumnos);
  };

  return (
    <div className="contenedor-principal">
      <h1>Cuaderno de Notas</h1>
      
      <table className="tabla-notas">
        <thead>
          <tr>
            <th>Alumno</th>
            <th>Examen Tema 1</th>
            <th>Examen Tema 2</th>
            <th>Media</th>
          </tr>
        </thead>
        <tbody>
          {alumnos.map((alumno) => (
            <tr key={alumno.id}>
              <td><strong>{alumno.nombre}</strong></td>
              <td>
                <input 
                  type="number" 
                  min="0" max="10" 
                  value={alumno.notaExamen1} 
                  onChange={(e) => handleNotaChange(alumno.id, 'notaExamen1', e.target.value)}
                  className="input-nota"
                />
              </td>
              <td>
                <input 
                  type="number" 
                  min="0" max="10" 
                  value={alumno.notaExamen2} 
                  onChange={(e) => handleNotaChange(alumno.id, 'notaExamen2', e.target.value)}
                  className="input-nota"
                />
              </td>
              <td>
                {((alumno.notaExamen1 + alumno.notaExamen2) / 2).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="btn-guardar" onClick={() => console.log('Guardando en backend...', alumnos)}>
        Guardar Notas
      </button>

      <a href="/" className="back-link">← Volver al inicio</a>
    </div>
  );
};

export default Notas;