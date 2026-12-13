import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import api from '../services/api';
import {
  exportarReservasCSV,
  exportarReporteAdministrativoPDF,
  imprimirBoletaIndividualPDF
} from '../utils/exportarDocumentos';

export default function AdminDashboard({
  usuario,
  experiencias,
  setExperiencias,
  reservasConfirmadas,
  setReservasConfirmadas,
  usuarios,
  setUsuarios
}) {
  const [vista, setVista] = useState('RESERVAS');
  const [filtroEstado, setFiltroEstado] = useState('TODAS');
  const [editandoExp, setEditandoExp] = useState(null);
  const [mensajeError, setMensajeError] = useState('');
  const [nuevoUsuario, setNuevoUsuario] = useState({
    run: '198765432',
    nombre: '',
    apellidos: 'Staff',
    correo: '',
    password: '',
    rol: 'VENDEDOR'
  });

  if (!usuario || (usuario.rol !== 'ADMIN' && usuario.rol !== 'VENDEDOR')) {
    return <Navigate to="/iniciar-sesion" replace />;
  }

  const esAdmin = usuario.rol === 'ADMIN';
  const ingresosTotales = reservasConfirmadas
    .filter((r) => r.estado === 'PAGADA')
    .reduce((acc, r) => acc + (r.total || 0), 0);

  const reservasFiltradas = reservasConfirmadas.filter((r) => {
    if (filtroEstado === 'TODAS') return true;
    return r.estado === filtroEstado;
  });

  const handleGuardarExp = async (e) => {
    e.preventDefault();
    setMensajeError('');
    try {
      const res = await api.put(`/experiencias/${editandoExp.id}`, editandoExp);
      setExperiencias(experiencias.map((exp) => (exp.id === editandoExp.id ? res.data : exp)));
      setEditandoExp(null);
    } catch (err) {
      const status = err.response?.status || 'Sin conexión';
      setMensajeError(`Error al guardar en backend (HTTP ${status}).`);
    }
  };

  const handleCancelarReserva = async (reserva) => {
    if (!esAdmin) return;
    setMensajeError('');
    try {
      const res = await api.put(`/reservas/${reserva.id}/cancelar`);
      setReservasConfirmadas(
        reservasConfirmadas.map((r) => (r.id === reserva.id ? res.data : r))
      );
    } catch (err) {
      const status = err.response?.status || 'Sin conexión';
      setMensajeError(`Error al cancelar reserva (HTTP ${status}).`);
    }
  };

  const handleCrearUsuarioAdmin = async (e) => {
    e.preventDefault();
    if (!esAdmin || !nuevoUsuario.nombre || !nuevoUsuario.correo) return;
    setMensajeError('');
    const payload = {
      ...nuevoUsuario,
      run: nuevoUsuario.run || '198765432',
      apellidos: nuevoUsuario.apellidos || 'La Tribu',
      region: 'Región Metropolitana de Santiago',
      comuna: 'San José de Maipo',
      direccion: 'Cajón del Maipo'
    };

    try {
      const res = await api.post('/usuarios', payload);
      setUsuarios([...usuarios, res.data]);
      setNuevoUsuario({ run: '198765432', nombre: '', apellidos: 'Staff', correo: '', password: '', rol: 'VENDEDOR' });
    } catch (err) {
      const status = err.response?.status || 'Sin conexión';
      setMensajeError(`Error al crear usuario (HTTP ${status}).`);
    }
  };

  return (
    <main className="container my-4">
      <div className="row g-4">
        <aside className="col-md-3">
          <div className="card card-producto p-3">
            <h5 className="mb-1">Panel {esAdmin ? 'Administrador' : 'Recepción'}</h5>
            <small className="text-muted mb-3 d-block">Rol activo: <strong>{usuario.rol}</strong></small>
            <div className="list-group">
              <button
                className={`list-group-item list-group-item-action ${vista === 'RESERVAS' ? 'active' : ''}`}
                onClick={() => setVista('RESERVAS')}
              >
                <i className="bi bi-calendar2-check me-2"></i>Agenda y Boletas
              </button>
              <button
                className={`list-group-item list-group-item-action ${vista === 'EXPERIENCIAS' ? 'active' : ''}`}
                onClick={() => setVista('EXPERIENCIAS')}
              >
                <i className="bi bi-tent me-2"></i>Experiencias y Tarifas
              </button>
              {esAdmin && (
                <button
                  className={`list-group-item list-group-item-action ${vista === 'USUARIOS' ? 'active' : ''}`}
                  onClick={() => setVista('USUARIOS')}
                >
                  <i className="bi bi-people me-2"></i>Gestión de Usuarios
                </button>
              )}
            </div>
          </div>
        </aside>

        <section className="col-md-9">
          {mensajeError && <div className="alert alert-danger py-2">{mensajeError}</div>}

          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div className="p-3 rounded text-white" style={{ backgroundColor: '#2E3D29' }}>
                <small>Reservas Registradas</small>
                <h3 className="mb-0">{reservasConfirmadas.length}</h3>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3 rounded text-white" style={{ backgroundColor: '#B88B58' }}>
                <small>Experiencias Activas</small>
                <h3 className="mb-0">{experiencias.length}</h3>
              </div>
            </div>
            {esAdmin && (
              <div className="col-md-4">
                <div className="p-3 rounded bg-success text-white">
                  <small>Ingresos Confirmados</small>
                  <h3 className="mb-0">${ingresosTotales.toLocaleString('es-CL')}</h3>
                </div>
              </div>
            )}
          </div>

          {vista === 'RESERVAS' && (
            <div className="card card-producto p-4">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <h4 className="mb-0">Agenda Maestra de Reservas y Boletas</h4>
                <div className="d-flex flex-wrap gap-2 align-items-center">
                  <select
                    className="form-select form-select-sm"
                    style={{ width: 'auto' }}
                    value={filtroEstado}
                    onChange={(e) => setFiltroEstado(e.target.value)}
                  >
                    <option value="TODAS">Todas ({reservasConfirmadas.length})</option>
                    <option value="PAGADA">Confirmadas (Pagadas)</option>
                    <option value="CANCELADA">Canceladas</option>
                  </select>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    onClick={() =>
                      exportarReporteAdministrativoPDF({
                        reservas: reservasFiltradas,
                        usuario,
                        filtroEstado
                      })
                    }
                  >
                    <i className="bi bi-file-earmark-pdf me-1"></i>Exportar PDF
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-success"
                    onClick={() => exportarReservasCSV(reservasFiltradas)}
                  >
                    <i className="bi bi-file-earmark-spreadsheet me-1"></i>Exportar Excel
                  </button>
                </div>
              </div>

              <div className="table-responsive">
                <table className="table table-hover align-middle small">
                  <thead>
                    <tr>
                      <th>Orden</th>
                      <th>Huésped</th>
                      <th>Experiencia</th>
                      <th>Check-in / Out</th>
                      <th>Total</th>
                      <th>Estado</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservasFiltradas.map((r) => (
                      <tr key={r.codigoReserva || r.id}>
                        <td className="fw-bold">{r.codigoReserva}</td>
                        <td>{r.clienteNombre}<br /><span className="text-muted">{r.clienteCorreo}</span></td>
                        <td>{r.nombreExperiencia} ({r.noches}n)</td>
                        <td>{r.checkIn} → {r.checkOut}</td>
                        <td>${(r.total || 0).toLocaleString('es-CL')}</td>
                        <td>
                          <span className={`badge ${r.estado === 'PAGADA' ? 'bg-success' : 'bg-secondary'}`}>
                            {r.estado}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex gap-1">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-dark"
                              title="Imprimir o guardar boleta individual en PDF"
                              onClick={() => imprimirBoletaIndividualPDF(r)}
                            >
                              <i className="bi bi-printer me-1"></i>Boleta
                            </button>
                            {esAdmin && r.estado === 'PAGADA' && (
                              <button
                                type="button"
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleCancelarReserva(r)}
                              >
                                Liberar
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {vista === 'EXPERIENCIAS' && (
            <div className="card card-producto p-4">
              <h4>Catálogo de Experiencias Glamping</h4>
              {editandoExp && esAdmin && (
                <form onSubmit={handleGuardarExp} className="p-3 mb-3 rounded border bg-light">
                  <h6>Editando: {editandoExp.nombre}</h6>
                  <div className="row g-2">
                    <div className="col-md-5">
                      <label className="form-label small">Nombre</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={editandoExp.nombre}
                        onChange={(e) => setEditandoExp({ ...editandoExp, nombre: e.target.value })}
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label small">Precio Noche ($)</label>
                      <input
                        type="number"
                        className="form-control form-control-sm"
                        value={editandoExp.precio}
                        onChange={(e) => setEditandoExp({ ...editandoExp, precio: Number(e.target.value) })}
                      />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label small">Carpas (Stock)</label>
                      <input
                        type="number"
                        className="form-control form-control-sm"
                        value={editandoExp.stock}
                        onChange={(e) => setEditandoExp({ ...editandoExp, stock: Number(e.target.value) })}
                      />
                    </div>
                  </div>
                  <div className="mt-2 d-flex gap-2">
                    <button type="submit" className="btn btn-sm btn-tribu">Guardar en BD</button>
                    <button type="button" className="btn btn-sm btn-secondary" onClick={() => setEditandoExp(null)}>Cancelar</button>
                  </div>
                </form>
              )}

              <table className="table align-middle mt-2">
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Experiencia</th>
                    <th>Tarifa Noche</th>
                    <th>Carpas Disponibles</th>
                    {esAdmin && <th>Acciones</th>}
                  </tr>
                </thead>
                <tbody>
                  {experiencias.map((exp) => (
                    <tr key={exp.id}>
                      <td>{exp.codigo}</td>
                      <td>{exp.nombre}</td>
                      <td>${exp.precio.toLocaleString('es-CL')}</td>
                      <td>{exp.stock}</td>
                      {esAdmin && (
                        <td>
                          <button
                            className="btn btn-sm btn-outline-tribu"
                            onClick={() => setEditandoExp(exp)}
                          >
                            Editar Tarifa/Stock
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {vista === 'USUARIOS' && esAdmin && (
            <div className="card card-producto p-4">
              <h4>Administración de Usuarios y Roles</h4>
              <form onSubmit={handleCrearUsuarioAdmin} className="row g-2 mb-4 p-3 rounded bg-light border">
                <div className="col-md-3">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Nombre"
                    value={nuevoUsuario.nombre}
                    onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, nombre: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <input
                    type="email"
                    className="form-control form-control-sm"
                    placeholder="correo@latribuglamping.cl"
                    value={nuevoUsuario.correo}
                    onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, correo: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-3">
                  <select
                    className="form-select form-select-sm"
                    value={nuevoUsuario.rol}
                    onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, rol: e.target.value })}
                  >
                    <option value="ADMIN">ADMIN</option>
                    <option value="VENDEDOR">VENDEDOR</option>
                    <option value="CLIENTE">CLIENTE</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <button type="submit" className="btn btn-sm btn-tribu w-100">Crear</button>
                </div>
              </form>

              <table className="table table-sm align-middle">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Rol</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.map((u) => (
                    <tr key={u.id}>
                      <td>{u.nombre} {u.apellidos}</td>
                      <td>{u.correo}</td>
                      <td><span className="badge bg-dark">{u.rol}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
