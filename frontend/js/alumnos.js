document.addEventListener('DOMContentLoaded', async () => {
    const listaContenedor = document.querySelector('.lista-alumnos');
    const userInfo = document.getElementById('user-info'); // Para el saludo 👨‍🏫
    
    // 1. Recuperamos los datos del LocalStorage
    const token = localStorage.getItem('token');
    const nombreProfe = localStorage.getItem('nombreUsuario') || 'Profe';

    // 2. Seguridad básica: Si no hay token, al login
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    // 3. Mostrar el saludo arriba (Si tienes el div 'user-info' en el HTML)
    if (userInfo) {
        userInfo.innerHTML = `<span>👨‍🏫 Hola, <b>${nombreProfe}</b></span>`;
    }

    try {
        // 4. Llamada al backend
        const respuesta = await fetch('http://localhost:3000/api/alumnos', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (respuesta.ok) {
            const alumnos = await respuesta.json();
            
            // Limpiamos el diseño estático ("Ana García", etc.)
            listaContenedor.innerHTML = ''; 

            if (alumnos.length === 0) {
                listaContenedor.innerHTML = '<p>No hay alumnos registrados.</p>';
                return;
            }

            // 5. Pintamos los alumnos de la base de datos
            alumnos.forEach(alumno => {
                const div = document.createElement('div');
                div.className = 'alumno';
                div.innerHTML = `
                    <button class="alumno-btn" onclick="toggleInfo(this)">
                        ${alumno.nombre}
                    </button>
                    <div class="info-alumno">
                        <p><strong>Curso:</strong> ${alumno.curso || 'No asignado'}</p>
                        <p><strong>Alergias:</strong> ${alumno.alergias || 'Ninguna'}</p>
                    </div>
                `;
                listaContenedor.appendChild(div);
            });
        } else {
            listaContenedor.innerHTML = '<p>Error al obtener los datos. Prueba a iniciar sesión de nuevo.</p>';
        }
    } catch (error) {
        console.error("Error de red:", error);
        listaContenedor.innerHTML = '<p>No se pudo conectar con el servidor.</p>';
    }
});

// Función extra para que el acordeón funcione al hacer clic
function toggleInfo(boton) {
    const info = boton.nextElementSibling;
    info.classList.toggle('show');
}