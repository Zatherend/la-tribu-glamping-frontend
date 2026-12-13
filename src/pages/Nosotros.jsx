import React from 'react';
import { Link } from 'react-router-dom';

export default function Nosotros() {
  return (
    <main className="container my-4">
      <div className="card card-producto p-4 p-md-5 mb-4">
        <div className="text-center mb-4">
          <span className="badge rounded-pill px-3 py-2 mb-2" style={{ backgroundColor: '#B88B58' }}>
            CAJÓN DEL MAIPO · CHILE
          </span>
          <h1 className="display-5">Nuestra Visión</h1>
          <p className="fst-italic text-muted">Una nueva forma de habitar la montaña</p>
        </div>

        <div className="row g-4 align-items-center">
          <div className="col-md-7">
            <p className="lead">
              Queremos ser un espacio de relajo y conexión, donde cada persona pueda habitar un día de calma
              en un entorno cómodo y en armonía con la naturaleza.
            </p>
            <p>
              También queremos ofrecerte una experiencia completa para que puedas sanar a través de la aventura,
              reconectando con tu cuerpo, tu mente y lo esencial. Aquí, la naturaleza se convierte en un refugio
              y cada experiencia en una oportunidad para volver a ti.
            </p>
            <p>
              Creemos que todas las personas merecemos tener estos espacios como una muestra de autocuidado,
              y que sea accesible para todos y todas. Porque todos merecemos vivir y disfrutar de estas experiencias.
            </p>
            <Link to="/experiencias" className="btn btn-tribu mt-2">
              Conoce Nuestras Experiencias
            </Link>
          </div>
          <div className="col-md-5">
            <div className="p-4 rounded text-center" style={{ backgroundColor: '#EDE3D2' }}>
              <h4 className="mb-3">Pilares de La Tribu</h4>
              <ul className="list-unstyled fw-bold mb-0 d-grid gap-2">
                <li><i className="bi bi-stars me-2 text-warning"></i>DESCANSO</li>
                <li><i className="bi bi-heart-fill me-2 text-danger"></i>CONEXIÓN</li>
                <li><i className="bi bi-sun-fill me-2 text-success"></i>BIENESTAR</li>
                <li><i className="bi bi-tree-fill me-2 text-success"></i>NATURALEZA</li>
                <li><i className="bi bi-compass-fill me-2 text-primary"></i>AVENTURA</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
