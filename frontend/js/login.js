// js/login.js

const formLogin = document.getElementById('form-login');

if (formLogin) {
    formLogin.addEventListener('submit', async (e) => {
        e.preventDefault(); // IMPORTANTE: evita que la página se recargue

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        console.log("Enviando datos a:", email);

        try {
            // Usamos fetch, NO 'app'
            const respuesta = await fetch('http://localhost:3000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email, password: password })
            });

            const datos = await respuesta.json();

            if (respuesta.ok) {
                console.log("¡Login correcto!");
                localStorage.setItem('token', datos.token); // Guardamos la llave
               localStorage.setItem('nombreUsuario', datos.nombre);
                window.location.href = 'index.html'; // Saltamos al inicio
            } else {
                // Si el backend responde con error (ej: contraseña mal)
                alert("Error: " + (datos.mensaje || "Credenciales incorrectas"));
            }
        } catch (error) {
            console.error("Error de conexión:", error);
            alert("No se pudo conectar con el servidor. ¿Está encendido el backend?");
        }
    });
}