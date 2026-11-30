import { useState } from 'react';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';

// Menú de 3 puntos: solo lo ve el autor de la publicación
function MenuButton({ onEditar, onEliminar }) {
  const [abierto, setAbierto] = useState(false);

  return (
    <div className="menu-wrapper">
      <button
        className="menu-btn"
        type="button"
        aria-label="Más opciones"
        onClick={() => setAbierto(!abierto)}
      >
        <MoreHorizontal size={22} />
      </button>

      {abierto && (
        <div className="menu-dropdown">
          <button type="button" onClick={() => { setAbierto(false); onEditar(); }}>
            <Pencil size={16} /> Editar
          </button>
          <button type="button" className="peligro" onClick={() => { setAbierto(false); onEliminar(); }}>
            <Trash2 size={16} /> Eliminar
          </button>
        </div>
      )}
    </div>
  );
}

export default MenuButton;
