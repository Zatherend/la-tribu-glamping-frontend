import React from 'react';
import { Link } from 'react-router-dom';

export default function MisReservas({ usuario, reservasConfirmadas }) {
  const misEstadias = usuario
    ? reservasConfirmadas.filter((r) => r.clienteCorreo.toLowerCase() === usuario.correo.toLowerCase())
    : reservasConfirmadas;

  return (
    <main className="container my-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Mis Estadías Reservadas</h2>
          <small className="text-muted">Historial de reservas confirmadas en La Tribu Glamping</small>
        </div>
        <Link to="/experiencias" className="btn btn-tribu">+ Nueva Reserva</Link>
      </div>

      {misEstadias.length === 0 ? (
        <div className="card card-producto p-4 text-center">
          <p className="mb-2">Aún no tienes estadías registradas con este correo.</p>
          <Link to="/experiencias" className="btn btn-outline-tribu">Explorar Experiencias</Link>
        </div>
      ) : (
        <div className="table-responsive card card-producto p-3">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Código</th>
                <th>Experiencia</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Noches</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {misEstadias.map((r) => (
                <tr key={r.codigoReserva}>
                  <td className="fw-bold">{r.codigoReserva}</td>
                  <td>{r.nombreExperiencia}</td>
                  <td>{r.checkIn}</td>
                  <td>{r.checkOut}</td>
                  <td>{r.noches}</td>
                  <td>${r.total.toLocaleString('es-CL')}</td>
                  <td><span className="badge bg-success">{r.estado}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
