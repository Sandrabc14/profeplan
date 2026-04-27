import { useState } from 'react';

export default function Tareas() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Subir notas de la 1ª Evaluación al sistema", importante: true, completada: false },
    { id: 2, texto: "Preparar autorizaciones para la excursión", importante: false, completada: false },
    { id: 3, texto: "Hablar con orientación sobre el alumno Carlos", importante: true, completada: false },
    { id: 4, texto: "Imprimir fichas de repaso de lengua", importante: false, completada: false }
  ]);

  const [inputTarea, setInputTarea] = useState('');
  const [esImportante, setEsImportante] = useState(false);

  const agregarTarea = () => {
    const texto = inputTarea.trim();
    if (texto !== '') {
      const nuevaTarea = {
        id: Date.now(),
        texto: texto,
        importante: esImportante,
        completada: false
      };
      setTareas([...tareas, nuevaTarea]);
      setInputTarea('');
      setEsImportante(false);
    } else {
      alert("Por favor, escribe una tarea.");
    }
  };

  const marcarCompletada = (id) => {
    setTareas(tareas.map(t => t.id === id ? { ...t, completada: true } : t));
  };

  const importantes = tareas.filter(t => t.importante && !t.completada);
  const pendientes = tareas.filter(t => !t.importante && !t.completada);

  const renderizarLista = (lista, titulo) => (
    <div style={{ flex: '1', minWidth: '300px' }}>
      <h3 style={{ background: '#364f6b', color: 'white', padding: '10px', borderRadius: '4px' }}>{titulo}</h3>
      <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {lista.length === 0 ? <p>No hay tareas aquí.</p> : lista.map(tarea => (
          <div key={tarea.id} className="alumno" style={{ background: '#f5f5f5', border: '1px solid #ddd', borderRadius: '4px' }}>
            <div className="alumno-btn" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left', padding: '15px' }}>
              <span>{tarea.texto}</span>
              <button 
                onClick={() => marcarCompletada(tarea.id)} 
                style={{ background: '#28a745', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
              >
                ✔ Hecho
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section style={{ maxWidth: '900px', margin: '2rem auto', padding: '0 1rem' }}>
      <h2>Gestión de Tareas</h2>

      <div style={{ background: '#f0f0f0', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <input 
          type="text" 
          placeholder="Escribe una nueva tarea..." 
          value={inputTarea}
          onChange={(e) => setInputTarea(e.target.value)}
          style={{ flex: '1', minWidth: '200px', padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
          <input 
            type="checkbox" 
            checked={esImportante} 
            onChange={(e) => setEsImportante(e.target.checked)} 
          />
          Es importante (Urgente)
        </label>
        <button 
          onClick={agregarTarea} 
          style={{ background: '#ff4b5c', color: 'white', border: 'none', padding: '0.8rem 1.5rem', borderRadius: '4px', cursor: 'pointer' }}
        >
          Agregar Tarea
        </button>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        {renderizarLista(importantes, "🔥 Urgentes / Importantes")}
        {renderizarLista(pendientes, "📋 Tareas Pendientes")}
      </div>
    </section>
  );
}
