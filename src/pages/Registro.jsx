import './Auth.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registrar } from '../services/api';

function Registro({ onLogin }) {
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (email.trim() === "" || username.trim() === "" || password === "") {
      setError("Correo, usuario y contraseña son obligatorios.");
      return;
    }
    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    setEnviando(true);
    setError("");

    try {
      // la API devuelve el usuario creado: se deja la sesión iniciada
      const usuario = await registrar({
        email: email.trim(),
        username: username.trim(),
        password,
        displayName: displayName.trim(),
      });
      onLogin(usuario);
      navigate("/");
    } catch (e) {
      setError(e.message);
      setEnviando(false);
    }
  }

  return (
    <div className="auth-card">
      <h2>Crea tu cuenta</h2>
      <p className="auth-subtitle">Cuéntale a Medellín cómo estuvo tu parche.</p>

      <form onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="displayName">Nombre</label>
          <input id="displayName" type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
        </div>

        <div className="auth-field">
          <label htmlFor="username">Usuario</label>
          <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>

        <div className="auth-field">
          <label htmlFor="email">Correo</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="auth-field">
          <label htmlFor="password">Contraseña (mínimo 8 caracteres)</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        {error && <p className="error-message">{error}</p>}

        <button className="auth-btn" type="submit" disabled={enviando}>
          {enviando ? "Creando cuenta..." : "Crear cuenta"}
        </button>
      </form>

      <p className="auth-link">
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </div>
  );
}

export default Registro;
