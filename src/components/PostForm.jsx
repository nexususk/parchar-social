import { useState, useRef } from "react";
import "./PostForm.css";
import "./PostExtras.css";
import { Send, ImagePlus, Star, MapPin, X } from "lucide-react";
import { crearPost, editarPost, subirImagen } from "../services/api";

// Sirve para crear (postInicial = null) y para editar (postInicial = la publicación)
function PostForm({ usuario, postInicial, onClose, onGuardado }) {
  const editando = postInicial !== null;

  const [place, setPlace] = useState(postInicial?.place || "");
  const [zone, setZone] = useState(postInicial?.zone || "");
  const [description, setDescription] = useState(postInicial?.description || "");
  const [score, setScore] = useState(postInicial?.score || 5);
  const [tags, setTags] = useState(postInicial ? postInicial.tags.join(", ") : "");
  const [fotosGuardadas] = useState(postInicial?.images || []); // URLs que ya están en la API
  const [fotosNuevas, setFotosNuevas] = useState([]);           // { archivo, vista }
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const fileInputRef = useRef(null);
  const nombre = usuario.displayName || usuario.username;

  function handleImageUpload(e) {
    const elegidas = Array.from(e.target.files).map((archivo) => ({
      archivo,
      vista: URL.createObjectURL(archivo), // solo para la vista previa
    }));
    setFotosNuevas([...fotosNuevas, ...elegidas].slice(0, 6 - fotosGuardadas.length));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (place.trim() === "" || description.trim() === "") {
      setError("El lugar y la historia son obligatorios.");
      return;
    }

    setEnviando(true);
    setError("");

    try {
      // 1. subir las fotos nuevas y quedarnos con sus URLs
      const urlsNuevas = [];
      for (const foto of fotosNuevas) {
        urlsNuevas.push(await subirImagen(foto.archivo));
      }

      // 2. armar el body con los campos que pide la API
      const datos = {
        place: place.trim(),
        zone: zone.trim() || "Medellín",
        description: description.trim(),
        score: Number(score),
        tags: tags.split(",").map((tag) => tag.trim()).filter((tag) => tag !== ""),
        images: [...fotosGuardadas, ...urlsNuevas],
      };

      // 3. crear o editar
      const post = editando
        ? await editarPost(usuario, postInicial._id, datos)
        : await crearPost(usuario, datos);

      onGuardado(post);
    } catch (e) {
      setError(e.message);
      setEnviando(false);
    }
  }

  const vistas = [...fotosGuardadas, ...fotosNuevas.map((f) => f.vista)];

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{editando ? "Edita tu historia" : "¿Cómo estuvo el parche?"}</h2>
          <button className="close-btn" type="button" onClick={onClose}>
            <X size={28} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="post-form">
          <div className="user-info">
            <div className="avatar-form">{nombre.charAt(0)}</div>
            <div className="user-details">
              <span className="username-form">{nombre}</span>
              <span className="user-location">Publicando para todo Medellín</span>
            </div>
          </div>

          <div className="row-group">
            <div className="input-wrapper with-icon">
              <MapPin size={20} className="input-icon" />
              <input type="text" placeholder="Etiqueta el lugar..." value={place} onChange={(e) => setPlace(e.target.value)} />
            </div>
            <div className="input-wrapper">
              <input type="text" placeholder="Zona (Ej. Centro)" value={zone} onChange={(e) => setZone(e.target.value)} />
            </div>
          </div>

          <div className="input-group">
            <label>CUENTA LA HISTORIA</label>
            <textarea
              placeholder="¿Qué pasó? ¿Con quién fuiste? ¿Qué pedirías otra vez? Los detalles hacen el plan..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={800}
            />
            <span className="char-count">{description.length} / 800</span>
          </div>

          <div className="media-score-row">
            <div className="photo-upload-zone" onClick={() => fileInputRef.current.click()}>
              <input
                type="file"
                multiple
                accept="image/*"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleImageUpload}
              />
              {vistas.length === 0 ? (
                <div className="upload-placeholder">
                  <ImagePlus size={32} />
                  <strong>Agrega fotos del plan</strong>
                  <span>Elige hasta 6 fotos</span>
                </div>
              ) : (
                <div className="image-preview-container">
                  {vistas.map((src, index) => (
                    <img key={index} src={src} alt="Vista previa" className="preview-thumbnail" />
                  ))}
                </div>
              )}
            </div>

            <div className="score-section">
              <label>TU CALIFICACIÓN</label>
              <div className="stars-container">
                {[1, 2, 3, 4, 5].map((starValue) => (
                  <Star
                    key={starValue}
                    size={36}
                    className={`star-icon ${starValue <= score ? 'filled' : ''}`}
                    onClick={() => setScore(starValue)}
                  />
                ))}
              </div>
              <span className="score-hint">Toca para calificar</span>
            </div>
          </div>

          <div className="input-group">
            <label>ETIQUETAS</label>
            <input type="text" placeholder="Ej: Amigos, Nocturno, Barato" value={tags} onChange={(e) => setTags(e.target.value)} />
          </div>

          {error && <p className="error-message">{error}</p>}

          <div className="form-footer">
            <span className="community-note">✓ Tu reseña ayuda a la comunidad</span>
            <button type="submit" className="submit-btn" disabled={enviando}>
              {enviando ? "Guardando..." : editando ? "Guardar cambios" : "Publicar historia"}
              <Send size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PostForm;
