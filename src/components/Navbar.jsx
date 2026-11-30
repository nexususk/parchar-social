import './Navbar.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Search, Plus, User, MapPinned } from 'lucide-react';

function Navbar({ usuario, onOpenForm }) {
  const navigate = useNavigate();
  // sin sesión, "Perfil" y "Nuevo post" llevan al login
  const rutaPerfil = usuario ? `/perfil/${usuario._id}` : '/login';

  function nuevoPost() {
    if (usuario) {
      onOpenForm();
    } else {
      navigate('/login');
    }
  }

  return (
    <nav className="bottom-navbar" aria-label="Navegación principal">
      <div className="brand" aria-label="Marca">
        <div className="brand-mark">P</div>
        <span className="brand-name">Parchar <span className="brand-name-highlight">Social</span></span>
      </div>

      <div className="nav-items">
        <NavLink to="/" end className="nav-item" aria-label="Inicio">
          <Home size={24} />
          <span>Inicio</span>
        </NavLink>

        {/* Mapa y Buscar todavía no tienen página */}
        <button className="nav-item" type="button" aria-label="Mapa">
          <MapPinned size={24} />
          <span>Mapa</span>
        </button>
        <button className="nav-item" type="button" aria-label="Buscar">
          <Search size={24} />
          <span>Buscar</span>
        </button>

        <NavLink to={rutaPerfil} className="nav-item" aria-label="Perfil">
          <User size={24} />
          <span>Perfil</span>
        </NavLink>
      </div>

      <button className="new-post-btn" type="button" onClick={nuevoPost}>
        <Plus size={18} />
        Nuevo post
      </button>
    </nav>
  );
}
export default Navbar;
