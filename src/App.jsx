import './App.css'
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { listarPosts, eliminarPost } from './services/api'
import Layout from './components/Layout'
import PostForm from './components/PostForm'
import Inicio from './pages/Inicio'
import Login from './pages/Login'
import Registro from './pages/Registro'
import Perfil from './pages/Perfil'

function App() {
  const [posts, setPosts] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // formulario (crear o editar)
  const [showPopup, setShowPopup] = useState(false);
  const [postEditando, setPostEditando] = useState(null);

  // el usuario vive en App (no se desmonta al navegar) y se guarda en el navegador
  const [usuario, setUsuario] = useState(() => {
    const guardado = localStorage.getItem("usuario");
    return guardado ? JSON.parse(guardado) : null;
  });

  useEffect(() => {
    async function cargarPosts() {
      try {
        setPosts(await listarPosts());
      } catch (e) {
        setError("Error al cargar las publicaciones: " + e.message);
      } finally {
        setCargando(false);
      }
    }
    cargarPosts();
  }, []);

  function guardarUsuario(nuevoUsuario) {
    setUsuario(nuevoUsuario);
    localStorage.setItem("usuario", JSON.stringify(nuevoUsuario));
  }

  function cerrarSesion() {
    setUsuario(null);
    localStorage.removeItem("usuario");
  }

  function abrirFormulario(post = null) {
    setPostEditando(post);
    setShowPopup(true);
  }

  function cerrarFormulario() {
    setShowPopup(false);
    setPostEditando(null);
  }

  function handlePostGuardado(post) {
    if (postEditando) {
      setPosts(posts.map((p) => (p._id === post._id ? post : p)));
    } else {
      setPosts([post, ...posts]);
    }
    cerrarFormulario();
  }

  async function handleEliminar(post) {
    if (!window.confirm("¿Eliminar esta publicación?")) return;
    try {
      await eliminarPost(usuario, post._id);
      setPosts(posts.filter((p) => p._id !== post._id));
    } catch (e) {
      alert(e.message);
    }
  }

  return (
    <>
      <Routes>
        <Route element={<Layout usuario={usuario} onOpenForm={abrirFormulario} />}>
          <Route
            path="/"
            element={
              <Inicio
                posts={posts}
                cargando={cargando}
                error={error}
                usuario={usuario}
                onEditar={abrirFormulario}
                onEliminar={handleEliminar}
              />
            }
          />
          <Route path="login" element={<Login onLogin={guardarUsuario} />} />
          <Route path="registro" element={<Registro onLogin={guardarUsuario} />} />
          <Route
            path="perfil/:id"
            element={
              <Perfil
                posts={posts}
                usuario={usuario}
                onActualizarUsuario={guardarUsuario}
                onLogout={cerrarSesion}
                onEditar={abrirFormulario}
                onEliminar={handleEliminar}
              />
            }
          />
          <Route path="*" element={<p>Esta página no existe.</p>} />
        </Route>
      </Routes>

      {showPopup && usuario && (
        <PostForm
          usuario={usuario}
          postInicial={postEditando}
          onClose={cerrarFormulario}
          onGuardado={handlePostGuardado}
        />
      )}
    </>
  )
}
export default App
