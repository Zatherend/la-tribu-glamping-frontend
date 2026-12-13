import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ reservaActual, usuario, onLogout }) {
  const totalReserva = reservaActual
    ? reservaActual.precio * reservaActual.noches
    : 0;

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-tribu py-2">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
            <span className="fw-bold fs-4 titulo-serif" style={{ color: '#2E3D29' }}>
              <i className="bi bi-tree-fill me-2"></i>LA TRIBU GLAMPING
            </span>
          </Link>

          <div className="d-flex align-items-center gap-2">
            <Link to="/reserva" className="btn btn-tribu position-relative">
              <i className="bi bi-calendar-check me-1"></i>
              Mi Reserva {totalReserva > 0 && `($${totalReserva.toLocaleString('es-CL')})`}
            </Link>

            {!usuario ? (
              <>
                <Link to="/iniciar-sesion" className="btn btn-outline-tribu">
                  Iniciar Sesión
                </Link>
                <Link to="/crear-cuenta" className="btn btn-tribu">
                  Crear Cuenta
                </Link>
              </>
            ) : (
              <div className="dropdown">
                <button
                  className="btn btn-outline-tribu dropdown-toggle"
                  type="button"
                  data-bs-toggle="dropdown"
                >
                  <i className="bi bi-person-circle me-1"></i>
                  {usuario.nombre} ({usuario.rol})
                </button>
                <ul className="dropdown-menu dropdown-menu-end">
                  {(usuario.rol === 'ADMIN' || usuario.rol === 'VENDEDOR') && (
                    <li>
                      <Link className="dropdown-item fw-bold" to="/admin">
                        <i className="bi bi-speedometer2 me-2"></i>Panel Administración
                      </Link>
                    </li>
                  )}
                  <li>
                    <Link className="dropdown-item" to="/mis-reservas">
                      Mis Estadías
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item text-danger" onClick={onLogout}>
                      Cerrar Sesión
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </nav>

      <nav className="navbar navbar-expand-lg bg-white border-bottom shadow-sm">
        <div className="container justify-content-center">
          <ul className="navbar-nav gap-lg-3">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/experiencias">Tarifas y Experiencias</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/nosotros">Nosotros</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/blog">Blog Cajón del Maipo</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contacto">Contacto y Ubicación</NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}
