import './Auth.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { iniciarSesion } from '../services/api';

function Login({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (email.trim() === "" || password === "") {
      setError("Escribe tu correo y tu contraseña.");
      return;
    }

    setEnviando(true);
    setError("");

    try {
      const usuario = await iniciarSesion({ email: email.trim(), password });
      onLogin(usuario);
      navigate("/"); // la navegación es consecuencia de una acción: useNavigate
    } catch (e) {
      setError(e.message);
      setEnviando(false);
    }
  }

  return (
    <div className="auth-card">
      <h2>Inicia sesión</h2>
      <p className="auth-subtitle">Entra para publicar tus planes.</p>

      <form onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="email">Correo</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="auth-field">
          <label htmlFor="password">Contraseña</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        {error && <p className="error-message">{error}</p>}

        <button className="auth-btn" type="submit" disabled={enviando}>
          {enviando ? "Entrando..." : "Iniciar sesión"}
        </button>
      </form>

      <p className="auth-link">
        ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
      </p>
    </div>
  );
}

export default Login;
