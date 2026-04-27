import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsj, setErrorMsj] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsj('');

    try {
      const respuesta = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const datos = await respuesta.json();

      if (respuesta.ok) {
        localStorage.setItem('token', datos.token);
        localStorage.setItem('nombreUsuario', datos.nombre);
        // Forzar recarga o navegar al home
        window.location.href = '/';
      } else {
        setErrorMsj(datos.mensaje || "Credenciales incorrectas");
      }
    } catch (error) {
      console.error("Error de conexión:", error);
      setErrorMsj("No se pudo conectar con el servidor. ¿Está encendido el backend?");
    }
  };

  return (
    <section className="login-section" style={{ maxWidth: '400px', margin: '2rem auto', textAlign: 'center' }}>
      <h2>Iniciar Sesión</h2>
      {errorMsj && <p style={{ color: 'red' }}>{errorMsj}</p>}
      <form id="form-login" onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="email"
          id="email"
          placeholder="Correo Electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: '0.8rem' }}
        />
        <input
          type="password"
          id="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: '0.8rem' }}
        />
        <button type="submit" style={{ padding: '1rem', cursor: 'pointer' }}>Entrar</button>
      </form>
      <p style={{ marginTop: '1rem' }}>
        ¿No tienes cuenta?{' '}
        <span
          onClick={() => navigate('/register')}
          style={{ color: 'blue', cursor: 'pointer' }}>
          Regístrate
        </span>
      </p>
    </section>
  );
}
