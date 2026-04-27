import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRoute() {
  // Verificamos si existe el token en el LocalStorage
  const token = localStorage.getItem('token');
  
  // Si no hay token, lo mandamos al login al instante
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Si hay token, permitimos que se cargue la página correspondiente
  return <Outlet />;
}
