import React from 'react';
import { Link, Navigate } from 'react-router-dom';

export default function PagoError({ ordenFallida }) {
  const orden = ordenFallida || (() => {
    const guardada = sessionStorage.getItem('tribu_orden_fallida');
    return guardada ? JSON.parse(guardada) : null;
  })();

  if (!orden) return <Navigate to="/checkout" replace />;

  return (
    <main className="container my-4">
      <div className="card card-producto p-4 p-md-5 mx-auto border-danger" style={{ maxWidth: '760px' }}>
        <div className="text-center mb-4">
          <i className="bi bi-x-circle-fill text-danger display-3"></i>
          <h2 className="text-danger mt-2">
            No se pudo completar el pago · Orden #{orden.codigoReserva}
          </h2>
          <p className="text-muted">
            La transacción fue rechazada o anulada en Webpay. Tus fechas aún no han sido bloqueadas.
          </p>
          <Link to="/checkout" className="btn btn-success btn-lg fw-bold mt-2">
            <i className="bi bi-arrow-repeat me-2"></i>Intentar Nuevamente
          </Link>
        </div>

        {orden.total > 0 && (
          <div className="p-3 rounded bg-light small">
            <strong>Detalle del intento de reserva:</strong><br />
            Experiencia: {orden.nombreExperiencia} ({orden.noches} noche/s: {orden.checkIn} al {orden.checkOut})<br />
            Titular: {orden.clienteNombre} ({orden.clienteCorreo})<br />
            Monto pendiente: <strong>${orden.total.toLocaleString('es-CL')}</strong>
          </div>
        )}
      </div>
    </main>
  );
}
