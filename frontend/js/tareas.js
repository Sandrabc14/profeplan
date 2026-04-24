// js/tareas.js

// 1. Estado inicial simulado (luego esto vendrá de tu base de datos)
let tareas = [
    { id: 1, texto: "Subir notas de la 1ª Evaluación al sistema", importante: true, completada: false },
    { id: 2, texto: "Preparar autorizaciones para la excursión", importante: false, completada: false },
    { id: 3, texto: "Hablar con orientación sobre el alumno Carlos", importante: true, completada: false },
    { id: 4, texto: "Imprimir fichas de repaso de lengua", importante: false, completada: false }
];

// 2. Referencias a los elementos del HTML
const inputTarea = document.getElementById('input-tarea');
const checkImportante = document.getElementById('check-importante');
const btnAgregar = document.getElementById('btn-agregar');
const contenedorImportantes = document.getElementById('lista-importantes');
const contenedorPendientes = document.getElementById('lista-pendientes');

// 3. Función principal para pintar las tareas en el HTML
function renderizarTareas() {
    // Limpiamos los contenedores antes de pintar
    contenedorImportantes.innerHTML = '';
    contenedorPendientes.innerHTML = '';

    tareas.forEach(tarea => {
        // Si ya está completada, la ignoramos para que no salga en "sin hacer"
        if (tarea.completada) return; 

        // Creamos la tarjeta de la tarea reutilizando tus clases CSS
        const divTarea = document.createElement('div');
        divTarea.className = 'alumno'; // Usamos tu clase para mantener el diseño
        
        // El contenido del botón: el texto de la tarea y un botón para marcarla como hecha
        divTarea.innerHTML = `
            <div class="alumno-btn" style="display: flex; justify-content: space-between; align-items: center; text-align: left; padding: 15px;">
                <span>${tarea.texto}</span>
                <button onclick="marcarCompletada(${tarea.id})" style="background: #28a745; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">
                    ✔ Hecho
                </button>
            </div>
        `;

        // La metemos en la columna que toque según si es importante o no
        if (tarea.importante) {
            contenedorImportantes.appendChild(divTarea);
        } else {
            contenedorPendientes.appendChild(divTarea);
        }
    });
}

// 4. Evento para añadir una tarea nueva
btnAgregar.addEventListener('click', () => {
    const texto = inputTarea.value.trim();
    const importante = checkImportante.checked;

    if (texto !== '') {
        const nuevaTarea = {
            id: Date.now(), // Generamos un ID único temporal
            texto: texto,
            importante: importante,
            completada: false
        };
        
        tareas.push(nuevaTarea); // Añadimos al array
        
        // Limpiamos el formulario
        inputTarea.value = '';
        checkImportante.checked = false;
        
        // Volvemos a pintar
        renderizarTareas();
    } else {
        alert("Por favor, escribe una tarea.");
    }
});

// 5. Función para marcar una tarea como completada (se llama desde el botón verde)
window.marcarCompletada = function(id) {
    // Buscamos la tarea por su ID y le cambiamos el estado
    tareas = tareas.map(t => t.id === id ? { ...t, completada: true } : t);
    
    // Volvemos a pintar las listas (la tarea desaparecerá porque completada es true)
    renderizarTareas();
};

// 6. Arrancamos la aplicación pintando las tareas iniciales
renderizarTareas();