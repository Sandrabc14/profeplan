import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Tutorias() {
  const [tutorias, setTutorias] = useState([
    { id: 1, familia: 'Familia García (Ana)', fecha: '2026-03-20', motivo: 'Seguimiento trimestral' }
  ]);

  return (
    <div className="contenedor-principal" style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
      <h2>Gestión de Tutorías</h2>

      <div className="formulario-tutoria" style={{ background: '#f5f5f5', padding: '2rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid #ddd' }}>
        <h3>Agendar nueva tutoría</h3>
        <form 
          onSubmit={(e) => { e.preventDefault(); alert('Pronto se guardará en base de datos'); }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}
        >
          <select required className="input-form" style={{ padding: '0.8rem' }}>
            <option value="">Selecciona un alumno...</option>
            <option value="1">Ana García</option>
            <option value="2">Carlos López</option>
          </select>
          <input type="date" required className="input-form" style={{ padding: '0.8rem' }} />
          <input type="text" placeholder="Motivo de la reunión" required className="input-form" style={{ padding: '0.8rem' }} />
          <button type="submit" className="btn-agendar" style={{ padding: '1rem', background: '#364f6b', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
            Agendar Cita
          </button>
        </form>
      </div>

      <div className="lista-tutorias">
        <h3>Próximas reuniones</h3>
        <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {tutorias.map(tutoria => (
            <div className="tutoria-item" key={tutoria.id} style={{ border: '1px solid #ddd', background: '#fafafa', borderRadius: '4px' }}>
              <div style={{ background: '#364f6b', color: 'white', padding: '10px 15px', fontWeight: 'bold' }}>
                {tutoria.familia}
              </div>
              <div className="info-alumno" style={{ padding: '15px' }}>
                <p><strong>Fecha:</strong> {tutoria.fecha}</p>
                <p><strong>Motivo:</strong> {tutoria.motivo}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <Link to="/" className="back-link" style={{ padding: '0.8rem 1.5rem', textDecoration: 'none', background: '#ccc', borderRadius: '4px', color: 'black', display: 'inline-block' }}>
          ← Volver al inicio
        </Link>
      </div>
    </div>
  );
}
