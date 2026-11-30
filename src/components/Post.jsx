import './Post.css';
import './PostExtras.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Bookmark, MapPin, Star } from 'lucide-react';
import MenuButton from './MenuButton';
import Carousel from './Carousel';

function tiempoTranscurrido(fecha) {
  const minutos = Math.floor((Date.now() - new Date(fecha)) / 60000);

  if (minutos < 1) return "ahora";
  if (minutos < 60) return minutos + " min";

  const horas = Math.floor(minutos / 60);
  if (horas < 24) return horas + " h";

  const dias = Math.floor(horas / 24);
  return dias + (dias === 1 ? " día" : " días");
}

function iniciales(nombre) {
  return nombre.split(" ").filter((p) => p !== "").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

function Post({ post, usuario, onEditar, onEliminar }) {
  const [meGusta, setMeGusta] = useState(false);
  const [guardado, setGuardado] = useState(false);

  // La API manda el autor dentro de post.author (puede venir null si se borró la cuenta)
  const autor = post.author || {};
  const nombre = autor.displayName || autor.username || "Usuario";
  const esAutor = usuario && autor._id === usuario._id;
  const tags = post.tags || [];
  const images = post.images || [];

  return (
    <article className="post">
      <header className="post-header">
        {autor.avatarUrl ? (
          <img className="avatar" src={autor.avatarUrl} alt={nombre} />
        ) : (
          <div className="avatar">{iniciales(nombre)}</div>
        )}

        <div className="post-info">
          <p className="post-user">
            <strong>
              {autor._id ? (
                <Link className="post-user-link" to={`/perfil/${autor._id}`}>{nombre}</Link>
              ) : (
                nombre
              )}
            </strong>
            <span>@{autor.username} · {tiempoTranscurrido(post.createdAt)}</span>
          </p>
          <p className="post-recomienda">
            recomienda <strong>{post.place}</strong>
          </p>
        </div>

        {esAutor && (
          <MenuButton
            onEditar={() => onEditar(post)}
            onEliminar={() => onEliminar(post)}
          />
        )}
      </header>

      <p className="post-description">{post.description}</p>

      <div className="post-tags">
        {tags.map((tag) => (
          <span key={tag}>#{tag}</span>
        ))}
      </div>

      {images.length > 0 ? (
        <Carousel
          images={images}
          place={post.place}
          zone={post.zone}
          score={post.score}
        />
      ) : (
        <div className="post-resumen">
          <MapPin size={18} />
          {post.place} · {post.zone}
          <Star size={16} fill="currentColor" />
          {post.score} / 5
        </div>
      )}

      <footer className="post-footer">
        <button
          className={meGusta ? "action liked" : "action"}
          type="button"
          onClick={() => setMeGusta(!meGusta)}
        >
          <Heart size={24} fill={meGusta ? "currentColor" : "none"} />
          {post.likes + (meGusta ? 1 : 0)}
        </button>

        <button className="action" type="button">
          <MessageCircle size={22} />
          {post.comments}
        </button>

        <button
          className={guardado ? "action saved" : "action"}
          type="button"
          onClick={() => setGuardado(!guardado)}
        >
          <Bookmark size={22} fill={guardado ? "currentColor" : "none"} />
          Guardar plan
        </button>

        <button className="map-btn" type="button">
          <MapPin size={18} />
          Ver en mapa
        </button>
      </footer>
    </article>
  );
}

export default Post;
