import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Alumnos from './pages/Alumnos';
import Calendario from './pages/Calendario';
import Notas from './pages/Notas';
import Tareas from './pages/Tareas';
import Tutorias from './pages/Tutorias';

import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Routes>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/alumnos" element={<Alumnos />} />
          <Route path="/calendario" element={<Calendario />} />
          <Route path="/notas" element={<Notas />} />
          <Route path="/tareas" element={<Tareas />} />
          <Route path="/tutorias" element={<Tutorias />} />
        </Route>

      </Route>

    </Routes>
  );
}

export default App;