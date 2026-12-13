import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-5 py-4 text-light" style={{ backgroundColor: '#2E3D29' }}>
      <div className="container">
        <div className="row gy-3 align-items-center">
          <div className="col-md-4">
            <h5 className="titulo-serif mb-1">LA TRIBU GLAMPING</h5>
            <small className="text-white-50">
              Cajón del Maipo, Región Metropolitana · Chile<br />
              La montaña, como nunca lo imaginaste.
            </small>
          </div>
          <div className="col-md-4 text-md-center">
            <Link to="/experiencias" className="text-white text-decoration-none me-3">Experiencias</Link>
            <Link to="/nosotros" className="text-white text-decoration-none me-3">Nosotros</Link>
            <Link to="/contacto" className="text-white text-decoration-none">Ubicación</Link>
          </div>
          <div className="col-md-4 text-md-end">
            <span className="badge bg-light text-dark me-2">Webpay Plus</span>
            <span className="badge bg-light text-dark">Transferencia</span>
            <div className="mt-2 small text-white-50">
              © 2026 La Tribu Glamping · @latribu.glamping
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
