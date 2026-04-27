import { useState, useMemo } from 'react';

export default function Calendario() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDateKey, setSelectedDateKey] = useState('');
  const [eventInput, setEventInput] = useState('');

  const months = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
                  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

  const { days, month, year } = useMemo(() => {
    const m = currentDate.getMonth();
    const y = currentDate.getFullYear();
    const firstDay = new Date(y, m, 1).getDay();
    const startDay = firstDay === 0 ? 6 : firstDay - 1; // Lunes como primer día
    const lastDate = new Date(y, m + 1, 0).getDate();

    const emptyDays = Array(startDay).fill(null);
    const monthDays = Array.from({ length: lastDate }, (_, i) => i + 1);

    return { days: [...emptyDays, ...monthDays], month: m, year: y };
  }, [currentDate]);

  const changeMonth = (offset) => {
    setCurrentDate(prev => {
      const newD = new Date(prev);
      newD.setMonth(newD.getMonth() + offset);
      return newD;
    });
  };

  const openModal = (day) => {
    if (!day) return;
    const dateKey = `${year}-${month + 1}-${day}`;
    setSelectedDateKey(dateKey);
    setEventInput('');
    setModalOpen(true);
  };

  const saveEvent = () => {
    const val = eventInput.trim();
    if (!val) return;
    setEvents(prev => ({
      ...prev,
      [selectedDateKey]: [...(prev[selectedDateKey] || []), val]
    }));
    setEventInput('');
  };

  const today = new Date();

  return (
    <section className="calendario-section" style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
      <div className="header-mes" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', background: '#364f6b', color: 'white', padding: '1rem', borderRadius: '4px' }}>
        <button onClick={() => changeMonth(-1)} style={{ cursor: 'pointer', padding: '0.5rem', background: 'white', border: 'none', borderRadius: '4px' }}>&#10094; Ant.</button>
        <h2 style={{ margin: 0 }}>{months[month]} {year}</h2>
        <button onClick={() => changeMonth(1)} style={{ cursor: 'pointer', padding: '0.5rem', background: 'white', border: 'none', borderRadius: '4px' }}>Sig. &#10095;</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px', textAlign: 'center', fontWeight: 'bold', marginBottom: '10px' }}>
        <div>Lun</div><div>Mar</div><div>Mié</div><div>Jue</div><div>Vie</div><div>Sáb</div><div>Dom</div>
      </div>

      <div id="calendar-days" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px' }}>
        {days.map((day, index) => {
          const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
          const dateKey = day ? `${year}-${month + 1}-${day}` : '';
          const dayEvents = events[dateKey] || [];

          return (
            <div 
              key={index} 
              onClick={() => openModal(day)}
              style={{
                background: day ? (isToday ? '#ff4b5c' : '#f9f9f9') : 'transparent',
                color: isToday ? 'white' : 'black',
                border: day ? '1px solid #ddd' : 'none',
                minHeight: '80px',
                padding: '5px',
                cursor: day ? 'pointer' : 'default',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <span style={{ alignSelf: 'flex-end', fontWeight: 'bold' }}>{day}</span>
              <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px', marginTop: '5px' }}>
                {dayEvents.map((ev, i) => (
                  <span key={i} style={{ background: '#364f6b', color: 'white', fontSize: '0.7rem', padding: '2px', borderRadius: '2px', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                    {ev}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'white', padding: '2rem', borderRadius: '8px', minWidth: '300px' }}>
            <h3>Eventos para {selectedDateKey}</h3>
            
            <ul style={{ margin: '1rem 0', paddingLeft: '1.5rem' }}>
              {(events[selectedDateKey] || []).map((ev, i) => <li key={i}>{ev}</li>)}
            </ul>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <input 
                type="text" 
                value={eventInput} 
                onChange={(e) => setEventInput(e.target.value)} 
                placeholder="Nuevo evento"
                style={{ flex: 1, padding: '0.5rem' }}
              />
              <button onClick={saveEvent} style={{ padding: '0.5rem 1rem', background: '#364f6b', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>Guardar</button>
            </div>

            <button onClick={() => setModalOpen(false)} style={{ marginTop: '1rem', width: '100%', padding: '0.5rem', background: '#ccc', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>Cerrar</button>
          </div>
        </div>
      )}
    </section>
  );
}
