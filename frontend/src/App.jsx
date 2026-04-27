import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Alumnos from './pages/Alumnos';
import Calendario from './pages/Calendario';
import Notas from './pages/Notas';
import Tareas from './pages/Tareas';
import Tutorias from './pages/Tutorias';

function App() {
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  );
}

export default App;