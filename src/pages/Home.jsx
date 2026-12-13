import React from 'react';
import { Link } from 'react-router-dom';

export default function Home({ experiencias }) {
  return (
    <main className="container my-4">
      <header className="hero-glamping p-5 mb-5 text-center shadow">
        <span className="badge rounded-pill mb-3 px-3 py-2" style={{ backgroundColor: '#B88B58' }}>
          CAJÓN DEL MAIPO · CHILE
        </span>
        <h1 className="display-4 fw-bold mb-3">La montaña, como nunca lo imaginaste</h1>
        <p className="lead mx-auto mb-4" style={{ maxWidth: '680px' }}>
          Glamping · Camping · Tinajas de agua caliente al aire libre.
          Un espacio de relajo, conexión y bienestar en medio de la naturaleza.
        </p>
        <Link to="/experiencias" className="btn btn-lg px-4 fw-bold text-white" style={{ backgroundColor: '#B88B58' }}>
          <i className="bi bi-calendar2-week me-2"></i>Reservar Estadía
        </Link>
      </header>

      <section className="mb-5">
        <div className="text-center mb-4">
          <h2 className="display-6">Tarifas y Experiencias</h2>
          <p className="text-muted">
            Todas nuestras tarifas están diseñadas para <strong>2 personas</strong> e incluyen acceso a piscina y áreas verdes.
          </p>
        </div>

        <div className="row g-4">
          {experiencias.map((exp) => (
            <article className="col-md-4" key={exp.id}>
              <div className="card card-producto h-100">
                <img
                  src={exp.imagen}
                  className="card-img-top"
                  alt={exp.nombre}
                  style={{ height: '220px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h4 className="card-title titulo-serif mb-0">{exp.nombre}</h4>
                    <span className="badge-tarifa fw-bold">
                      ${exp.precio.toLocaleString('es-CL')}
                    </span>
                  </div>
                  <p className="small fw-bold mb-2" style={{ color: '#8C6239' }}>
                    {exp.subtitulo}
                  </p>
                  <p className="card-text text-muted small flex-grow-1">
                    {exp.descripcion}
                  </p>
                  <div className="d-flex gap-2 mb-3">
                    <span className="badge bg-secondary-subtle text-dark">
                      <i className="bi bi-people-fill me-1"></i>2 Personas
                    </span>
                    {exp.incluyeTinaja && (
                      <span className="badge bg-info-subtle text-dark">
                        <i className="bi bi-water me-1"></i>Tinaja
                      </span>
                    )}
                    {exp.incluyeDesayuno && (
                      <span className="badge bg-warning-subtle text-dark">
                        <i className="bi bi-cup-hot-fill me-1"></i>Desayuno
                      </span>
                    )}
                  </div>
                  <Link to={`/experiencias/${exp.id}`} className="btn btn-tribu w-100">
                    Ver Disponibilidad y Reservar
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
