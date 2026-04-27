import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [nombre, setNombre] = useState(localStorage.getItem('nombreUsuario') || 'Profe');

  useEffect(() => {
    setToken(localStorage.getItem('token'));
    setNombre(localStorage.getItem('nombreUsuario') || 'Profe');
  }, []);

  return (
    <>
      <section className="content">
          <h1 id="welcome-title">{token ? `¡Hola de nuevo, ${nombre}! 👋` : 'Bienvenido a ProfePlan'}</h1>
          <p>La solución digital para docentes que quieren dejar atrás el papel</p>
          <button 
            id="btn-main-action" 
            onClick={() => navigate(token ? '/alumnos' : '/login')}
            style={{ padding: '0.8rem 1.5rem', marginTop: '1rem', cursor: 'pointer' }}
          >
            {token ? 'Ir a Mis Alumnos' : 'Acceder a la Plataforma'}
          </button>
      </section>

      <section>
          <h2>Funciones Principales</h2>
          <div className="features">
              <div className="card" onClick={() => navigate('/calendario')}>
                  <h3>📅 Calendario</h3>
                  <p>Organización de clases, exámenes y eventos escolares.</p>
              </div>
              <div className="card" onClick={() => navigate('/alumnos')}>
                  <h3>👩‍🎓 Gestión de Alumnos</h3>
                  <p>Listado completo con información personalizada.</p>
              </div>
              <div className="card" onClick={() => navigate('/notas')}>
                  <h3>📝 Notas</h3>
                  <p>Registro de calificaciones y seguimiento del rendimiento académico.</p>
              </div>
              <div className="card" onClick={() => navigate('/tareas')}>
                  <h3>📚 Tareas</h3>
                  <p>Gestión de deberes, trabajos y entregas del alumnado.</p>
              </div>
              <div className="card" onClick={() => navigate('/tutorias')}>
                  <h3>👨‍👩‍👧 Tutorías</h3>
                  <p>Control de reuniones con familias y seguimiento personalizado.</p>
              </div>
          </div>
      </section>
    </>
  );
}
