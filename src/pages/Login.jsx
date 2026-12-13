import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { validarCorreoPermitido, validarPassword } from '../utils/validaciones';
import GoogleAuthButton from '../components/GoogleAuthButton';
import api from '../services/api';

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validarCorreoPermitido(correo)) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }
    if (!validarPassword(password)) {
      setError('Ingresa tu contraseña (mínimo 6 caracteres).');
      return;
    }

    setCargando(true);
    try {
      const res = await api.post('/auth/login', {
        correo: correo.trim(),
        password
      });
      const { token, usuario } = res.data;
      localStorage.setItem('tribu_token', token);
      localStorage.setItem('tribu_usuario', JSON.stringify(usuario));
      onLogin(usuario);

      if (usuario.rol === 'ADMIN' || usuario.rol === 'VENDEDOR') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      if (err.response?.status === 401) {
        setError('Correo o contraseña incorrectos.');
      } else {
        setError('No se pudo conectar con el servidor. Intenta nuevamente en unos segundos.');
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="container my-5">
      <div className="card card-producto p-4 mx-auto" style={{ maxWidth: '460px' }}>
        <div className="text-center mb-3">
          <i className="bi bi-tree-fill fs-1" style={{ color: '#2E3D29' }}></i>
          <h2 className="mt-1">Iniciar Sesión</h2>
          <p className="text-muted small">Bienvenido a La Tribu Glamping</p>
        </div>

        <GoogleAuthButton onLogin={onLogin} />

        <div className="d-flex align-items-center my-3">
          <hr className="flex-grow-1" />
          <span className="px-2 text-muted small">o ingresa con tu correo</span>
          <hr className="flex-grow-1" />
        </div>

        {error && <div className="alert alert-danger py-2 small">{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="loginCorreo" className="form-label fw-bold">Correo Electrónico</label>
            <input
              type="email"
              id="loginCorreo"
              className="form-control"
              maxLength={100}
              placeholder="tu.correo@ejemplo.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="loginPass" className="form-label fw-bold">Contraseña</label>
            <input
              type="password"
              id="loginPass"
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" disabled={cargando} className="btn btn-tribu w-100 fw-bold">
            {cargando ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>

        <div className="text-center mt-3 small">
          ¿Aún no tienes cuenta? <Link to="/crear-cuenta">Regístrate aquí</Link>
        </div>
      </div>
    </main>
  );
}
