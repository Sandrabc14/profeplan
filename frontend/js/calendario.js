const monthYear = document.getElementById("month-year");
const calendarDays = document.getElementById("calendar-days");
const prevMonth = document.getElementById("prev-month");
const nextMonth = document.getElementById("next-month");

const modal = document.getElementById("event-modal");
const closeModal = document.getElementById("close-modal");
const modalDate = document.getElementById("modal-date");
const eventInput = document.getElementById("event-input");
const saveEventBtn = document.getElementById("save-event");
const eventList = document.getElementById("event-list");

let currentDate = new Date();
let events = {}; // Guardar eventos { "2026-03-09": ["Evento1", "Evento2"] }

function renderCalendar(date) {
  const month = date.getMonth();
  const year = date.getFullYear();
  const months = ["Enero","Febrero","Marzo","Abril","Mayo","Junio",
                  "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
  monthYear.textContent = `${months[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay(); // Domingo=0
  const lastDate = new Date(year, month + 1, 0).getDate();

  calendarDays.innerHTML = "";
  let startDay = firstDay === 0 ? 6 : firstDay - 1;

  for(let i=0; i<startDay; i++){
    const emptyDiv = document.createElement("div");
    calendarDays.appendChild(emptyDiv);
  }

  for(let day=1; day<=lastDate; day++){
    const dayDiv = document.createElement("div");
    dayDiv.textContent = day;

    const today = new Date();
    if(day === today.getDate() && month === today.getMonth() && year === today.getFullYear()){
      dayDiv.classList.add("today");
    }

    const dateKey = `${year}-${month+1}-${day}`;
    if(events[dateKey]){
      events[dateKey].forEach(ev => {
        const evDiv = document.createElement("span");
        evDiv.classList.add("event");
        evDiv.textContent = ev;
        dayDiv.appendChild(evDiv);
      });
    }

    dayDiv.addEventListener("click", () => openModal(dateKey));
    calendarDays.appendChild(dayDiv);
  }
}

// Modal
function openModal(dateKey){
  modal.style.display = "flex";
  modalDate.textContent = `Eventos para ${dateKey}`;
  eventInput.value = "";
  eventList.innerHTML = "";
  if(events[dateKey]){
    events[dateKey].forEach(ev=>{
      const li = document.createElement("li");
      li.textContent = ev;
      eventList.appendChild(li);
    });
  }
  saveEventBtn.onclick = ()=>{
    const val = eventInput.value.trim();
    if(!val) return;
    if(!events[dateKey]) events[dateKey] = [];
    events[dateKey].push(val);
    renderCalendar(currentDate);
    openModal(dateKey);
  };
}

closeModal.onclick = () => { modal.style.display = "none"; };
window.onclick = (e) => { if(e.target === modal) modal.style.display = "none"; };

prevMonth.addEventListener("click", ()=>{
  currentDate.setMonth(currentDate.getMonth()-1);
  renderCalendar(currentDate);
});
nextMonth.addEventListener("click", ()=>{
  currentDate.setMonth(currentDate.getMonth()+1);
  renderCalendar(currentDate);
});

renderCalendar(currentDate);