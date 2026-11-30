import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

// El menú de abajo se escribe una vez; cada página entra por el Outlet.
function Layout({ usuario, onOpenForm }) {
  return (
    <main>
      <Outlet />
      <Navbar usuario={usuario} onOpenForm={onOpenForm} />
    </main>
  );
}

export default Layout;
