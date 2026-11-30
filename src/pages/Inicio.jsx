import PanelMapa from '../components/PanelMapa';
import PostList from '../components/PostList';

function Inicio({ posts, cargando, error, usuario, onEditar, onEliminar }) {
  return (
    <>
      <h1>Parchar Social</h1>
      <div className="contenido">
        <aside className="columna-izquierda">
          <PanelMapa />
        </aside>
        <section className="columna-centro">
          {cargando && <p>Cargando publicaciones...</p>}
          {error !== "" && <p id="error">{error}</p>}
          {!cargando && error === "" && posts.length === 0 && <p>Aún no hay publicaciones. ¡Sé el primero en contar tu parche!</p>}
          {!cargando && error === "" && (
            <PostList
              posts={posts}
              usuario={usuario}
              onEditar={onEditar}
              onEliminar={onEliminar}
            />
          )}
        </section>
        <aside className="columna-derecha"></aside>
      </div>
    </>
  );
}

export default Inicio;
