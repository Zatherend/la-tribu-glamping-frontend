import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Experiencias({ experiencias }) {
  const [filtro, setFiltro] = useState('TODOS');

  const filtradas = experiencias.filter((exp) => {
    if (filtro === 'TINAJA') return exp.incluyeTinaja;
    if (filtro === 'DESAYUNO') return exp.incluyeDesayuno;
    return true;
  });

  return (
    <main className="container my-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h2 className="mb-0">Nuestras Experiencias Glamping</h2>
          <small className="text-muted">Selecciona un programa para revisar fechas disponibles en la agenda</small>
        </div>
        <div className="btn-group" role="group" aria-label="Filtrar experiencias">
          <button
            type="button"
            className={`btn ${filtro === 'TODOS' ? 'btn-tribu' : 'btn-outline-tribu'}`}
            onClick={() => setFiltro('TODOS')}
          >
            Todas (3)
          </button>
          <button
            type="button"
            className={`btn ${filtro === 'TINAJA' ? 'btn-tribu' : 'btn-outline-tribu'}`}
            onClick={() => setFiltro('TINAJA')}
          >
            Con Tinaja Caliente
          </button>
          <button
            type="button"
            className={`btn ${filtro === 'DESAYUNO' ? 'btn-tribu' : 'btn-outline-tribu'}`}
            onClick={() => setFiltro('DESAYUNO')}
          >
            Con Desayuno
          </button>
        </div>
      </div>

      <div className="row g-4">
        {filtradas.map((exp) => (
          <article className="col-md-4" key={exp.id}>
            <div className="card card-producto h-100">
              <img
                src={exp.imagen}
                className="card-img-top"
                alt={exp.nombre}
                style={{ height: '230px', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column">
                <span className="text-uppercase small fw-bold text-muted">{exp.codigo}</span>
                <h3 className="card-title mt-1">{exp.nombre}</h3>
                <p className="fw-semibold" style={{ color: '#8C6239' }}>{exp.subtitulo}</p>
                <p className="card-text flex-grow-1">{exp.descripcion}</p>
                <div className="border-top pt-3 d-flex justify-content-between align-items-center">
                  <div>
                    <small className="text-muted d-block">Valor por noche (2 pers.)</small>
                    <span className="fs-4 fw-bold" style={{ color: '#2E3D29' }}>
                      ${exp.precio.toLocaleString('es-CL')}
                    </span>
                  </div>
                  <Link to={`/experiencias/${exp.id}`} className="btn btn-tribu">
                    Agendar Fechas
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
