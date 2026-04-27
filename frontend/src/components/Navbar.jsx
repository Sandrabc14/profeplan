import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [nombre, setNombre] = useState(localStorage.getItem('nombreUsuario') || 'Profe');
  const navigate = useNavigate();

  useEffect(() => {
    // Escuchar cambios en localStorage si es necesario, 
    // pero aquí lo manejaremos validando al montar el componente.
    setToken(localStorage.getItem('token'));
    setNombre(localStorage.getItem('nombreUsuario') || 'Profe');
  }, []);

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.clear();
    setToken(null);
    navigate('/login');
  };

  return (
    <>
      <header className="topbar">
        <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>☰</div>
        <div className="logo">
          <Link to="/">
            <img src="/image/logo.png" alt="ProfePlan Logo" />
          </Link>
        </div>
        
        <div id="user-info" className="user-badge">
          {token ? (
            <span>👨‍🏫 Hola, <b>{nombre}</b></span>
          ) : (
            <span>Invitado 👤</span>
          )}
        </div>
      </header>

      <nav id="nav-menu" className={`nav-menu ${isOpen ? 'active' : ''}`}>
        <Link to="/calendario" onClick={() => setIsOpen(false)}>Calendario</Link>
        <Link to="/alumnos" onClick={() => setIsOpen(false)}>Alumnos</Link>
        <Link to="/notas" onClick={() => setIsOpen(false)}>Notas</Link>
        <Link to="/tareas" onClick={() => setIsOpen(false)}>Tareas</Link>
        <Link to="/tutorias" onClick={() => setIsOpen(false)}>Tutorías</Link>
        {token && (
          <a href="#" onClick={handleLogout} style={{ color: '#ff4b5c' }}>Cerrar Sesión 🚪</a>
        )}
      </nav>
    </>
  );
}
