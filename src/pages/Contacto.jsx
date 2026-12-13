import React, { useState } from 'react';
import { validarCorreoPermitido } from '../utils/validaciones';

export default function Contacto() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [comentario, setComentario] = useState('');
  const [error, setError] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setEnviado(false);

    if (!nombre.trim() || nombre.length > 100) {
      setError('Por favor ingresa tu nombre completo.');
      return;
    }
    if (!validarCorreoPermitido(correo)) {
      setError('Por favor ingresa un correo electrónico válido.');
      return;
    }
    if (!comentario.trim() || comentario.length > 500) {
      setError('Por favor escribe tu consulta (máximo 500 caracteres).');
      return;
    }

    setEnviado(true);
    setNombre('');
    setCorreo('');
    setComentario('');
  };

  return (
    <main className="container my-4">
      <div className="row g-4">
        <div className="col-md-6">
          <div className="card card-producto p-4 h-100">
            <h3>Escríbenos a La Tribu</h3>
            <p className="text-muted small">Consultas por eventos especiales, disponibilidad o indicaciones de ruta.</p>

            {error && <div className="alert alert-danger py-2 small">{error}</div>}
            {enviado && <div className="alert alert-success py-2 small">¡Mensaje enviado! Nos pondremos en contacto contigo a la brevedad.</div>}

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label fw-bold">Nombre Completo *</label>
                <input
                  type="text"
                  className="form-control"
                  maxLength={100}
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-bold">Correo Electrónico *</label>
                <input
                  type="email"
                  className="form-control"
                  maxLength={100}
                  placeholder="tu.correo@ejemplo.com"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-bold">Mensaje ({comentario.length}/500) *</label>
                <textarea
                  className="form-control"
                  rows="4"
                  maxLength={500}
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-tribu w-100 fw-bold">Enviar Mensaje</button>
            </form>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card card-producto p-4 h-100">
            <h3>Ubicación · Cajón del Maipo</h3>
            <p className="small text-muted">
              San José de Maipo, Región Metropolitana de Santiago, Chile.<br />
              Instagram oficial: <strong>@latribu.glamping</strong>
            </p>
            <div className="ratio ratio-4x3 rounded overflow-hidden border">
              <iframe
                title="Mapa Cajón del Maipo"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-70.395%2C-33.665%2C-70.325%2C-33.625&layer=mapnik"
                style={{ border: 0 }}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
