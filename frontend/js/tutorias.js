import React, { useState } from 'react';
import './styles.css';

const Tutorias = () => {
  // Estado para la lista de tutorías
  const [tutorias, setTutorias] = useState([
    { id: 1, familia: 'Familia García (Ana)', fecha: '2026-03-20', motivo: 'Seguimiento trimestral' }
  ]);

  return (
    <div className="contenedor-principal">
      <h1>Gestión de Tutorías</h1>

      {/* Formulario para solicitar nueva tutoría */}
      <div className="formulario-tutoria">
        <h3>Agendar nueva tutoría</h3>
        <form onSubmit={(e) => { e.preventDefault(); alert('Llamar al POST del backend'); }}>
          <select required className="input-form">
            <option value="">Selecciona un alumno...</option>
            <option value="1">Ana García</option>
            <option value="2">Carlos López</option>
          </select>
          <input type="date" required className="input-form" />
          <input type="text" placeholder="Motivo de la reunión" required className="input-form" />
          <button type="submit" className="btn-agendar">Agendar Cita</button>
        </form>
      </div>

      {/* Lista de próximas tutorías al estilo de tu HTML */}
      <div className="lista-tutorias">
        <h3>Próximas reuniones</h3>
        {tutorias.map(tutoria => (
          <div className="tutoria-item" key={tutoria.id}>
            <button className="alumno-btn">{tutoria.familia}</button>
            <div className="info-alumno">
              <p><strong>Fecha:</strong> {tutoria.fecha}</p>
              <p><strong>Motivo:</strong> {tutoria.motivo}</p>
            </div>
          </div>
        ))}
      </div>

      <a href="/" className="back-link">← Volver al inicio</a>
    </div>
  );
};

export default Tutorias;