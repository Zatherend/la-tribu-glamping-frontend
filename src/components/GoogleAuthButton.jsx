import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function GoogleAuthButton({ onLogin }) {
  const buttonRef = useRef(null);
  const navigate = useNavigate();
  const [errorGoogle, setErrorGoogle] = useState('');

  const clientId = process.env.REACT_APP_GOOGLE_CLIENT_ID;
  const configurado = clientId && !clientId.startsWith('TU_CLIENT_ID');

  useEffect(() => {
    if (!configurado) return;

    const inicializarGoogle = () => {
      if (!window.google?.accounts?.id || !buttonRef.current) return;

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async (response) => {
          setErrorGoogle('');
          try {
            const res = await api.post('/auth/google', {
              credential: response.credential
            });
            const { token, usuario } = res.data;
            localStorage.setItem('tribu_token', token);
            localStorage.setItem('tribu_usuario', JSON.stringify(usuario));
            if (onLogin) onLogin(usuario);

            if (usuario.rol === 'ADMIN' || usuario.rol === 'VENDEDOR') {
              navigate('/admin');
            } else {
              navigate('/');
            }
          } catch (err) {
            setErrorGoogle(
              err.response?.data?.mensaje || 'No se pudo iniciar sesión con Google.'
            );
          }
        }
      });

      buttonRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(buttonRef.current, {
        theme: 'outline',
        size: 'large',
        text: 'continue_with',
        shape: 'rectangular',
        locale: 'es',
        width: 360
      });
    };

    if (window.google?.accounts?.id) {
      inicializarGoogle();
      return;
    }

    const scriptId = 'google-gsi-client';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = inicializarGoogle;
      document.body.appendChild(script);
    } else {
      script.addEventListener('load', inicializarGoogle);
    }
  }, [clientId, configurado, navigate, onLogin]);

  if (!configurado) {
    return (
      <div className="alert alert-warning py-2 small text-center mb-3">
        Configura <code>REACT_APP_GOOGLE_CLIENT_ID</code> en el archivo <code>.env</code> para activar el botón de Google.
      </div>
    );
  }

  return (
    <div className="mb-3">
      {errorGoogle && <div className="alert alert-danger py-2 small">{errorGoogle}</div>}
      <div ref={buttonRef} className="d-flex justify-content-center"></div>
    </div>
  );
}
