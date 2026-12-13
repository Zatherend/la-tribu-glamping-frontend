import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

export default function DetalleExperiencia({ experiencias, reservasConfirmadas, onSeleccionarReserva }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const experiencia = experiencias.find((e) => e.id === Number(id)) || experiencias[0];

  const hoy = new Date().toISOString().split('T')[0];
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [notasEspeciales, setNotasEspeciales] = useState('');
  const [errorFecha, setErrorFecha] = useState('');

  const reservasActivas = useMemo(
    () => reservasConfirmadas.filter((r) => !r.estado || r.estado === 'PAGADA'),
    [reservasConfirmadas]
  );

  const noches = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const inicio = new Date(checkIn + 'T00:00:00');
    const fin = new Date(checkOut + 'T00:00:00');
    const dias = Math.round((fin - inicio) / (1000 * 60 * 60 * 24));
    return dias > 0 ? dias : 0;
  }, [checkIn, checkOut]);

  const disponibilidad = useMemo(() => {
    if (!checkIn || !checkOut || noches <= 0 || !experiencia) {
      return { disponible: false, cuposLibres: experiencia?.stock || 3 };
    }
    const traslapes = reservasActivas.filter(
      (res) => res.checkIn < checkOut && res.checkOut > checkIn
    );
    const cuposLibres = Math.max(0, experiencia.stock - traslapes.length);
    return { disponible: cuposLibres > 0, cuposLibres };
  }, [checkIn, checkOut, noches, reservasActivas, experiencia]);

  if (!experiencia) return null;

  const handleAgendar = (e) => {
    e.preventDefault();
    setErrorFecha('');

    if (!checkIn || !checkOut) {
      setErrorFecha('Debes seleccionar fecha de entrada (Check-in) y salida (Check-out).');
      return;
    }
    if (checkIn < hoy) {
      setErrorFecha('La fecha de Check-in no puede ser anterior a hoy.');
      return;
    }
    if (noches <= 0) {
      setErrorFecha('La fecha de Check-out debe ser al menos 1 noche posterior al Check-in.');
      return;
    }
    if (!disponibilidad.disponible) {
      setErrorFecha('No quedan carpas glamping disponibles para el rango seleccionado. Prueba otras fechas.');
      return;
    }

    onSeleccionarReserva({
      experienciaId: experiencia.id,
      codigo: experiencia.codigo,
      nombre: experiencia.nombre,
      imagen: experiencia.imagen,
      precio: experiencia.precio,
      checkIn,
      checkOut,
      noches,
      huespedes: 2,
      notasEspeciales
    });

    navigate('/checkout');
  };

  return (
    <main className="container my-4">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
          <li className="breadcrumb-item"><Link to="/experiencias">Experiencias</Link></li>
          <li className="breadcrumb-item active">{experiencia.nombre}</li>
        </ol>
      </nav>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card card-producto overflow-hidden">
            <img
              src={experiencia.imagen}
              alt={experiencia.nombre}
              className="w-100"
              style={{ height: '330px', objectFit: 'cover' }}
            />
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h2 className="mb-0">{experiencia.nombre}</h2>
                <span className="badge-tarifa fw-bold">
                  ${experiencia.precio.toLocaleString('es-CL')} / noche
                </span>
              </div>
              <p className="fw-bold" style={{ color: '#8C6239' }}>{experiencia.subtitulo}</p>
              <p>{experiencia.descripcion}</p>
              <ul className="list-group list-group-flush small">
                <li className="list-group-item bg-transparent">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  Capacidad: 2 personas por carpa glamping
                </li>
                <li className="list-group-item bg-transparent">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  Check-in desde 15:00 hrs · Check-out hasta 12:00 hrs
                </li>
                <li className="list-group-item bg-transparent">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  Acceso libre a piscina, terraza, fogón, reposeras y asadera
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card card-producto p-4">
            <h3 className="mb-1">
              <i className="bi bi-calendar-range me-2"></i>Agenda de Disponibilidad
            </h3>
            <p className="text-muted small mb-3">
              Selecciona tus fechas para verificar carpas disponibles en el Cajón del Maipo.
            </p>

            {reservasActivas.length > 0 && (
              <div className="alert alert-warning py-2 small">
                <strong><i className="bi bi-info-circle me-1"></i>Fechas con alta demanda / ocupadas:</strong>
                <ul className="mb-0 mt-1">
                  {reservasActivas.slice(0, 4).map((r, idx) => (
                    <li key={idx}>
                      Del <strong>{r.checkIn}</strong> al <strong>{r.checkOut}</strong> ({r.nombreExperiencia})
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <form onSubmit={handleAgendar} noValidate>
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label htmlFor="checkIn" className="form-label fw-bold">Fecha Check-in *</label>
                  <input
                    type="date"
                    id="checkIn"
                    className="form-control"
                    min={hoy}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="checkOut" className="form-label fw-bold">Fecha Check-out *</label>
                  <input
                    type="date"
                    id="checkOut"
                    className="form-control"
                    min={checkIn || hoy}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="notas" className="form-label fw-bold">
                  Indicaciones para tu estadía (opcional)
                </label>
                <textarea
                  id="notas"
                  className="form-control"
                  rows="2"
                  placeholder="Ej: Celebración de aniversario, horario estimado de llegada..."
                  value={notasEspeciales}
                  onChange={(e) => setNotasEspeciales(e.target.value)}
                />
              </div>

              {noches > 0 && (
                <div className={`alert ${disponibilidad.disponible ? 'alert-success' : 'alert-danger'} py-2`}>
                  {disponibilidad.disponible ? (
                    <>
                      <i className="bi bi-check-circle-fill me-2"></i>
                      <strong>¡Disponible!</strong> Quedan {disponibilidad.cuposLibres} carpa(s) para {noches} noche(s).
                    </>
                  ) : (
                    <>
                      <i className="bi bi-x-circle-fill me-2"></i>
                      <strong>Sin cupos:</strong> Todas las carpas están reservadas en esas fechas.
                    </>
                  )}
                </div>
              )}

              {errorFecha && <div className="alert alert-danger py-2 small">{errorFecha}</div>}

              <div className="p-3 rounded mb-3" style={{ backgroundColor: '#EDE3D2' }}>
                <div className="d-flex justify-content-between">
                  <span>Tarifa por noche (2 personas):</span>
                  <span>${experiencia.precio.toLocaleString('es-CL')}</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Cantidad de noches:</span>
                  <span>{noches}</span>
                </div>
                <hr className="my-2" />
                <div className="d-flex justify-content-between fs-5 fw-bold">
                  <span>Total Estadía:</span>
                  <span>${(experiencia.precio * noches).toLocaleString('es-CL')}</span>
                </div>
              </div>

              <button type="submit" className="btn btn-tribu btn-lg w-100">
                <i className="bi bi-credit-card me-2"></i>Continuar al Portal de Pago
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
