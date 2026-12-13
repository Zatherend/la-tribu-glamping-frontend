import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { REGIONES, COMUNAS } from '../data/glampingData';
import { validarCorreoPermitido } from '../utils/validaciones';
import api from '../services/api';

export default function CheckoutPago({ reservaActual, usuario, onPagoExitoso }) {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState(usuario?.nombre || '');
  const [apellidos, setApellidos] = useState(usuario?.apellidos || '');
  const [correo, setCorreo] = useState(usuario?.correo || '');
  const [telefono, setTelefono] = useState(usuario?.telefono || '');
  const [regionId, setRegionId] = useState(1000);
  const [comuna, setComuna] = useState(usuario?.comuna || 'La Florida');
  const [direccion, setDireccion] = useState(usuario?.direccion || '');
  const [metodoPago, setMetodoPago] = useState('WEBPAY');
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState('');
  const [procesando, setProcesando] = useState(false);

  if (!reservaActual) {
    return (
      <main className="container my-5 text-center">
        <div className="card card-producto p-5 mx-auto" style={{ maxWidth: '540px' }}>
          <i className="bi bi-calendar-x display-3 text-muted mb-3"></i>
          <h3>No tienes una estadía agendada aún</h3>
          <p className="text-muted">Selecciona una de nuestras experiencias y elige tus fechas en la agenda.</p>
          <Link to="/experiencias" className="btn btn-tribu">Ver Tarifas y Experiencias</Link>
        </div>
      </main>
    );
  }

  const totalPagar = reservaActual.precio * reservaActual.noches;
  const comunasFiltradas = COMUNAS.filter((c) => c.id_region === Number(regionId));

  const validarFormulario = () => {
    const errs = {};
    if (!nombre.trim() || nombre.length > 50) errs.nombre = 'El nombre es obligatorio.';
    if (!apellidos.trim() || apellidos.length > 100) errs.apellidos = 'Los apellidos son obligatorios.';
    if (!validarCorreoPermitido(correo)) {
      errs.correo = 'Ingresa un correo electrónico válido.';
    }
    if (!direccion.trim() || direccion.length > 300) errs.direccion = 'La dirección es obligatoria.';
    setErrores(errs);
    return Object.keys(errs).length === 0;
  };

  const construirReservaPayload = () => {
    const regionObj = REGIONES.find((r) => r.id === Number(regionId));
    return {
      experienciaId: reservaActual.experienciaId,
      nombreExperiencia: reservaActual.nombre,
      precioNoche: reservaActual.precio,
      checkIn: reservaActual.checkIn,
      checkOut: reservaActual.checkOut,
      noches: reservaActual.noches,
      total: totalPagar,
      metodoPago,
      clienteNombre: `${nombre.trim()} ${apellidos.trim()}`,
      clienteCorreo: correo.trim(),
      clienteTelefono: telefono.trim(),
      region: regionObj ? regionObj.nombre : 'Región Metropolitana de Santiago',
      comuna,
      direccion: direccion.trim(),
      notasEspeciales: reservaActual.notasEspeciales || ''
    };
  };

  const redirigirAWebpay = (url, token) => {
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = url;

    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = 'token_ws';
    input.value = token;

    form.appendChild(input);
    document.body.appendChild(form);
    form.submit();
  };

  const handlePagar = async (e) => {
    e.preventDefault();
    setErrorServidor('');
    if (!validarFormulario()) return;

    const reservaPayload = construirReservaPayload();
    setProcesando(true);

    if (metodoPago === 'WEBPAY') {
      try {
        const returnUrl = `${window.location.origin}/webpay-retorno`;
        const res = await api.post('/webpay/iniciar', {
          reserva: reservaPayload,
          returnUrl
        });
        const { url, token } = res.data;
        redirigirAWebpay(url, token);
      } catch (err) {
        setErrorServidor(
          err.response?.data?.mensaje ||
          'No se pudo iniciar la sesión de pago con Transbank Webpay. Intenta nuevamente.'
        );
        setProcesando(false);
      }
      return;
    }

    // Pago por Transferencia Bancaria
    try {
      const res = await api.post('/reservas', {
        ...reservaPayload,
        metodoPago: 'TRANSFERENCIA'
      });
      onPagoExitoso({
        ...res.data,
        fechaEmision: new Date().toLocaleDateString('es-CL')
      });
      navigate('/pago-ok');
    } catch (err) {
      setErrorServidor(
        err.response?.data?.mensaje || 'No se pudo registrar la reserva. Verifica la disponibilidad.'
      );
      setProcesando(false);
    }
  };

  return (
    <main className="container my-4">
      <div className="row g-4">
        <div className="col-lg-5 order-lg-2">
          <div className="card card-producto p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="mb-0">Resumen de Reserva</h4>
              <span className="badge-tarifa fw-bold">${totalPagar.toLocaleString('es-CL')}</span>
            </div>

            <div className="d-flex gap-3 align-items-center mb-3 pb-3 border-bottom">
              <img
                src={reservaActual.imagen}
                alt={reservaActual.nombre}
                className="rounded"
                style={{ width: '85px', height: '70px', objectFit: 'cover' }}
              />
              <div>
                <h5 className="mb-0">{reservaActual.nombre}</h5>
                <small className="text-muted">2 Personas · {reservaActual.codigo}</small>
              </div>
            </div>

            <ul className="list-unstyled small mb-3">
              <li className="d-flex justify-content-between py-1">
                <span className="text-muted">Check-in (15:00 hrs):</span>
                <strong>{reservaActual.checkIn}</strong>
              </li>
              <li className="d-flex justify-content-between py-1">
                <span className="text-muted">Check-out (12:00 hrs):</span>
                <strong>{reservaActual.checkOut}</strong>
              </li>
              <li className="d-flex justify-content-between py-1">
                <span className="text-muted">Noches reservadas:</span>
                <strong>{reservaActual.noches} noche(s)</strong>
              </li>
              <li className="d-flex justify-content-between py-1">
                <span className="text-muted">Valor por noche:</span>
                <span>${reservaActual.precio.toLocaleString('es-CL')}</span>
              </li>
            </ul>

            <div className="p-3 rounded d-flex justify-content-between align-items-center" style={{ backgroundColor: '#EDE3D2' }}>
              <span className="fw-bold">Total a Pagar:</span>
              <span className="fs-4 fw-bold" style={{ color: '#2E3D29' }}>
                ${totalPagar.toLocaleString('es-CL')}
              </span>
            </div>
          </div>
        </div>

        <div className="col-lg-7 order-lg-1">
          <div className="card card-producto p-4">
            <h3 className="mb-1">Portal de Pago y Datos del Huésped</h3>
            <p className="text-muted small mb-3">
              Completa tus datos para confirmar tu estadía y bloquear tus fechas en el Cajón del Maipo.
            </p>

            {errorServidor && <div className="alert alert-danger py-2 small">{errorServidor}</div>}

            <form onSubmit={handlePagar} noValidate>
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label fw-bold">Nombre *</label>
                  <input
                    type="text"
                    className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                  />
                  <div className="invalid-feedback">{errores.nombre}</div>
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-bold">Apellidos *</label>
                  <input
                    type="text"
                    className={`form-control ${errores.apellidos ? 'is-invalid' : ''}`}
                    value={apellidos}
                    onChange={(e) => setApellidos(e.target.value)}
                  />
                  <div className="invalid-feedback">{errores.apellidos}</div>
                </div>
                <div className="col-md-7">
                  <label className="form-label fw-bold">Correo Electrónico *</label>
                  <input
                    type="email"
                    className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
                    placeholder="tu.correo@ejemplo.com"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                  />
                  <div className="invalid-feedback">{errores.correo}</div>
                </div>
                <div className="col-md-5">
                  <label className="form-label fw-bold">Teléfono</label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="+56 9 1234 5678"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                  />
                </div>
              </div>

              <h5 className="mt-3 mb-2">Dirección</h5>
              <div className="row g-3 mb-4">
                <div className="col-md-6">
                  <label className="form-label fw-bold">Región *</label>
                  <select
                    className="form-select"
                    value={regionId}
                    onChange={(e) => {
                      const nuevaRegion = Number(e.target.value);
                      setRegionId(nuevaRegion);
                      const primera = COMUNAS.find((c) => c.id_region === nuevaRegion);
                      if (primera) setComuna(primera.nombre);
                    }}
                  >
                    {REGIONES.map((r) => (
                      <option key={r.id} value={r.id}>{r.nombre}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-bold">Comuna *</label>
                  <select
                    className="form-select"
                    value={comuna}
                    onChange={(e) => setComuna(e.target.value)}
                  >
                    {comunasFiltradas.map((c) => (
                      <option key={c.id} value={c.nombre}>{c.nombre}</option>
                    ))}
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label fw-bold">Calle y Número *</label>
                  <input
                    type="text"
                    className={`form-control ${errores.direccion ? 'is-invalid' : ''}`}
                    placeholder="Ej: Av. Vicuña Mackenna 4917"
                    value={direccion}
                    onChange={(e) => setDireccion(e.target.value)}
                  />
                  <div className="invalid-feedback">{errores.direccion}</div>
                </div>
              </div>

              <h5 className="mb-2">Medio de Pago</h5>
              <div className="row g-2 mb-3">
                <div className="col-6">
                  <div
                    className={`p-3 border rounded text-center ${metodoPago === 'WEBPAY' ? 'border-success bg-success-subtle fw-bold' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setMetodoPago('WEBPAY')}
                  >
                    <i className="bi bi-credit-card-2-front me-2"></i>Webpay Plus (Transbank)
                  </div>
                </div>
                <div className="col-6">
                  <div
                    className={`p-3 border rounded text-center ${metodoPago === 'TRANSFERENCIA' ? 'border-success bg-success-subtle fw-bold' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setMetodoPago('TRANSFERENCIA')}
                  >
                    <i className="bi bi-bank me-2"></i>Transferencia Bancaria
                  </div>
                </div>
              </div>

              {metodoPago === 'WEBPAY' ? (
                <div className="alert alert-light border small mb-4">
                  <i className="bi bi-shield-check text-success me-2"></i>
                  Al continuar, serás redirigido de forma segura al portal oficial de <strong>Transbank Webpay Plus</strong> para pagar con Redcompra (Débito), Tarjeta de Crédito o Prepago.
                </div>
              ) : (
                <div className="alert alert-secondary small mb-4">
                  <strong>Datos Transferencia La Tribu Glamping:</strong><br />
                  Banco Estado · Cuenta Vista · pagos@latribuglamping.cl<br />
                  <small className="text-muted">Envía el comprobante al correo indicando tu código de reserva.</small>
                </div>
              )}

              <button type="submit" disabled={procesando} className="btn btn-success btn-lg w-100 fw-bold">
                <i className="bi bi-shield-lock-fill me-2"></i>
                {procesando
                  ? 'Conectando con Transbank Webpay...'
                  : metodoPago === 'WEBPAY'
                    ? `Continuar a Webpay Plus ($${totalPagar.toLocaleString('es-CL')})`
                    : `Confirmar Reserva ($${totalPagar.toLocaleString('es-CL')})`}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
