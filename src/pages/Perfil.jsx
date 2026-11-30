import './Auth.css';
import './Perfil.css';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LogOut, Pencil } from 'lucide-react';
import { verUsuario, actualizarUsuario } from '../services/api';
import PostList from '../components/PostList';

function Perfil({ posts, usuario, onActualizarUsuario, onLogout, onEditar, onEliminar }) {
  const { id } = useParams(); // llega como texto, que es justo lo que necesitamos
  const navigate = useNavigate();

  const [perfil, setPerfil] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [editando, setEditando] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [errorForm, setErrorForm] = useState("");

  // Cada vez que cambia el id de la URL se vuelve a pedir el usuario
  useEffect(() => {
    async function cargar() {
      try {
        setCargando(true);
        setError("");
        setPerfil(await verUsuario(id));
      } catch (e) {
        setError(e.message);
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, [id]);

  const esMio = usuario && usuario._id === id;
  // Las publicaciones ya están en App: solo se filtran las de este usuario
  const susPosts = posts.filter((p) => p.author?._id === id);

  function empezarEdicion() {
    setDisplayName(perfil.displayName || "");
    setAvatarUrl(perfil.avatarUrl || "");
    setErrorForm("");
    setEditando(true);
  }

  async function guardar(event) {
    event.preventDefault();
    try {
      const actualizado = await actualizarUsuario(id, {
        displayName: displayName.trim(),
        avatarUrl: avatarUrl.trim(),
      });
      setPerfil(actualizado);
      onActualizarUsuario(actualizado); // mantiene la sesión al día
      setEditando(false);
    } catch (e) {
      setErrorForm(e.message);
    }
  }

  function cerrarSesion() {
    onLogout();
    navigate("/");
  }

  if (cargando) return <p>Cargando perfil...</p>;
  if (error !== "") return <p id="error">{error}</p>;

  const nombre = perfil.displayName || perfil.username;

  return (
    <div className="perfil">
      <section className="perfil-cabecera">
        {perfil.avatarUrl ? (
          <img className="perfil-avatar" src={perfil.avatarUrl} alt={nombre} />
        ) : (
          <div className="perfil-avatar">{nombre.charAt(0).toUpperCase()}</div>
        )}

        <div className="perfil-datos">
          <h2>{nombre}</h2>
          <p>@{perfil.username}</p>
          <p>{susPosts.length} {susPosts.length === 1 ? "publicación" : "publicaciones"}</p>
        </div>

        {esMio && !editando && (
          <div className="perfil-acciones">
            <button type="button" className="perfil-btn" onClick={empezarEdicion}>
              <Pencil size={16} /> Editar perfil
            </button>
            <button type="button" className="perfil-btn secundario" onClick={cerrarSesion}>
              <LogOut size={16} /> Cerrar sesión
            </button>
          </div>
        )}
      </section>

      {esMio && editando && (
        <form className="perfil-form" onSubmit={guardar}>
          <div className="auth-field">
            <label htmlFor="displayName">Nombre</label>
            <input id="displayName" type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
          </div>
          <div className="auth-field">
            <label htmlFor="avatarUrl">Enlace de tu foto de perfil</label>
            <input id="avatarUrl" type="url" value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} />
          </div>

          {errorForm && <p className="error-message">{errorForm}</p>}

          <div className="perfil-acciones">
            <button type="submit" className="perfil-btn">Guardar cambios</button>
            <button type="button" className="perfil-btn secundario" onClick={() => setEditando(false)}>Cancelar</button>
          </div>
        </form>
      )}

      <h3>Publicaciones</h3>
      {susPosts.length === 0 ? (
        <p>{esMio ? "Todavía no has publicado nada. Toca «Nuevo post» para empezar." : "Este usuario aún no ha publicado."}</p>
      ) : (
        <PostList posts={susPosts} usuario={usuario} onEditar={onEditar} onEliminar={onEliminar} />
      )}
    </div>
  );
}

export default Perfil;
