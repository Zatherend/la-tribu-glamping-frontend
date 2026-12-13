import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';

export default function PagoOk({ ultimaOrden }) {
  const [enviadoEmail, setEnviadoEmail] = useState(false);

  const orden = ultimaOrden || (() => {
    const guardada = sessionStorage.getItem('tribu_ultima_orden_ok');
    return guardada ? JSON.parse(guardada) : null;
  })();

  if (!orden) return <Navigate to="/" replace />;

  return (
    <main className="container my-4">
      <div className="card card-producto comprobante-imprimible p-4 p-md-5 mx-auto" style={{ maxWidth: '820px' }}>
        <div className="d-flex justify-content-between align-items-start border-bottom pb-3 mb-4">
          <div>
            <div className="fw-bold fs-4" style={{ color: '#2E3D29', letterSpacing: '0.5px' }}>
              <i className="bi bi-tree-fill me-2 no-print"></i>LA TRIBU GLAMPING
            </div>
            <div className="small text-muted">Camino al Volcán, San José de Maipo · Cajón del Maipo, Chile</div>
          </div>
          <div className="text-end border rounded px-3 py-2" style={{ borderColor: '#2E3D29' }}>
            <div className="small text-uppercase text-muted" style={{ fontSize: '0.7rem' }}>Folio Comprobante</div>
            <div className="fw-bold" style={{ color: '#2E3D29' }}>{orden.codigoReserva}</div>
            <span className="badge bg-success">{orden.estado}</span>
          </div>
        </div>

        <div className="text-center mb-4">
          <i className="bi bi-check-circle-fill text-success display-4 no-print"></i>
          <h2 className="mt-2 mb-1">¡Reserva Confirmada en La Tribu Glamping!</h2>
          <p className="text-muted small mb-0">
            Tu estadía ha quedado bloqueada en nuestra agenda del Cajón del Maipo.
          </p>
        </div>

        <div className="row g-3 mb-4 p-3 rounded bloque-resumen-impresion" style={{ backgroundColor: '#EDE3D2' }}>
          <div className="col-md-6 small">
            <strong>Huésped Titular:</strong> {orden.clienteNombre}<br />
            <strong>Correo:</strong> {orden.clienteCorreo}<br />
            {orden.clienteTelefono && <><strong>Teléfono:</strong> {orden.clienteTelefono}<br /></>}
            <strong>Comuna / Región:</strong> {orden.comuna}, {orden.region}
          </div>
          <div className="col-md-6 text-md-end small">
            <strong>Fecha Emisión:</strong> {orden.fechaEmision}<br />
            <strong>Medio de Pago:</strong> {orden.metodoPago}<br />
            {orden.codigoAutorizacion && (
              <>
                <strong>Cód. Autorización Webpay:</strong> {orden.codigoAutorizacion}<br />
              </>
            )}
            {orden.ultimosDigitosTarjeta && (
              <>
                <strong>Tarjeta:</strong> •••• {orden.ultimosDigitosTarjeta}<br />
              </>
            )}
            <strong>Horarios:</strong> Check-in 15:00 · Check-out 12:00
          </div>
        </div>

        <div className="table-responsive mb-4">
          <table className="table table-bordered align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Experiencia</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Noches</th>
                <th>Valor Noche</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>{orden.nombreExperiencia}</strong><br />
                  <small className="text-muted">Tarifa 2 personas</small>
                </td>
                <td>{orden.checkIn}</td>
                <td>{orden.checkOut}</td>
                <td>{orden.noches}</td>
                <td>${(orden.precioNoche || 0).toLocaleString('es-CL')}</td>
                <td className="fw-bold">${(orden.total || 0).toLocaleString('es-CL')}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-between align-items-center border-top pt-3 flex-wrap gap-2">
          <h4 className="mb-0" style={{ color: '#2E3D29' }}>
            Total Pagado: ${(orden.total || 0).toLocaleString('es-CL')}
          </h4>
          <div className="d-flex gap-2 no-print">
            <button
              className="btn btn-outline-tribu"
              onClick={() => setEnviadoEmail(true)}
            >
              <i className="bi bi-envelope-check me-1"></i>Enviar comprobante por email
            </button>
            <button className="btn btn-tribu" onClick={() => window.print()}>
              <i className="bi bi-printer me-1"></i>Imprimir / Guardar PDF
            </button>
          </div>
        </div>

        <div className="mt-4 pt-3 border-top small text-muted">
          <strong>Indicaciones de ingreso:</strong> Presenta este comprobante al llegar a recepción en San José de Maipo. Check-in desde las 15:00 hrs y Check-out hasta las 12:00 hrs.
        </div>

        {enviadoEmail && (
          <div className="alert alert-success mt-3 mb-0 py-2 no-print">
            Comprobante <strong>{orden.codigoReserva}</strong> enviado a <strong>{orden.clienteCorreo}</strong>.
          </div>
        )}

        <div className="text-center mt-4 no-print">
          <Link to="/" className="btn btn-link text-decoration-none">← Volver al inicio</Link>
        </div>
      </div>
    </main>
  );
}
