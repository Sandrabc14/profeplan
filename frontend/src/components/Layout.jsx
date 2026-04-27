import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <footer>
          <p>© 2026 ProfePlan - Proyecto Final DAW</p>
      </footer>
    </>
  );
}
