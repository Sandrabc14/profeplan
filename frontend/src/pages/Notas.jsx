import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Notas() {
  const [alumnos, setAlumnos] = useState([
    { id: 1, nombre: 'Ana García', notaExamen1: 8, notaExamen2: 7 },
    { id: 2, nombre: 'Carlos López', notaExamen1: 5, notaExamen2: 6 },
    { id: 3, nombre: 'María Sánchez', notaExamen1: 9, notaExamen2: 10 }
  ]);

  const handleNotaChange = (id, campo, valor) => {
    const nuevosAlumnos = alumnos.map(alumno => 
      alumno.id === id ? { ...alumno, [campo]: parseFloat(valor) || 0 } : alumno
    );
    setAlumnos(nuevosAlumnos);
  };

  return (
    <div className="contenedor-principal" style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
      <h2>Cuaderno de Notas</h2>
      
      <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
        <table className="tabla-notas" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
          <thead>
            <tr style={{ background: '#f5f5f5' }}>
              <th style={{ border: '1px solid #ddd', padding: '0.8rem' }}>Alumno</th>
              <th style={{ border: '1px solid #ddd', padding: '0.8rem' }}>Examen Tema 1</th>
              <th style={{ border: '1px solid #ddd', padding: '0.8rem' }}>Examen Tema 2</th>
              <th style={{ border: '1px solid #ddd', padding: '0.8rem' }}>Media</th>
            </tr>
          </thead>
          <tbody>
            {alumnos.map((alumno) => (
              <tr key={alumno.id}>
                <td style={{ border: '1px solid #ddd', padding: '0.5rem' }}><strong>{alumno.nombre}</strong></td>
                <td style={{ border: '1px solid #ddd', padding: '0.5rem' }}>
                  <input 
                    type="number" 
                    min="0" max="10" 
                    value={alumno.notaExamen1} 
                    onChange={(e) => handleNotaChange(alumno.id, 'notaExamen1', e.target.value)}
                    className="input-nota"
                    style={{ width: '60px', padding: '0.2rem' }}
                  />
                </td>
                <td style={{ border: '1px solid #ddd', padding: '0.5rem' }}>
                  <input 
                    type="number" 
                    min="0" max="10" 
                    value={alumno.notaExamen2} 
                    onChange={(e) => handleNotaChange(alumno.id, 'notaExamen2', e.target.value)}
                    className="input-nota"
                    style={{ width: '60px', padding: '0.2rem' }}
                  />
                </td>
                <td style={{ border: '1px solid #ddd', padding: '0.5rem' }}>
                  {((alumno.notaExamen1 + alumno.notaExamen2) / 2).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        <button 
          className="btn-guardar" 
          onClick={() => console.log('Guardando en backend...', alumnos)}
          style={{ padding: '0.8rem 1.5rem', cursor: 'pointer', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          Guardar Notas
        </button>

        <Link to="/" className="back-link" style={{ padding: '0.8rem 1.5rem', textDecoration: 'none', background: '#ccc', borderRadius: '4px', color: 'black' }}>
          ← Volver al inicio
        </Link>
      </div>
    </div>
  );
}
