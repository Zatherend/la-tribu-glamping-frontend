import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { REGIONES, COMUNAS } from '../data/glampingData';
import { validarRunChileno, validarCorreoPermitido, validarPassword } from '../utils/validaciones';
import api from '../services/api';

export default function Registro({ onRegistrarUsuario }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    run: '',
    nombre: '',
    apellidos: '',
    correo: '',
    password: '',
    confirmarPassword: '',
    fechaNacimiento: '',
    regionId: 1000,
    comuna: 'San José de Maipo',
    direccion: ''
  });
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState('');

  const comunasFiltradas = COMUNAS.filter((c) => c.id_region === Number(form.regionId));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorServidor('');
    const errs = {};

    if (!validarRunChileno(form.run)) {
      errs.run = 'Ingresa un RUN válido (Ej: 19011022-K o 19011022K).';
    }
    if (!form.nombre.trim() || form.nombre.length > 50) {
      errs.nombre = 'El nombre es obligatorio.';
    }
    if (!form.apellidos.trim() || form.apellidos.length > 100) {
      errs.apellidos = 'Los apellidos son obligatorios.';
    }
    if (!validarCorreoPermitido(form.correo)) {
      errs.correo = 'Ingresa un correo electrónico válido.';
    }
    if (!validarPassword(form.password)) {
      errs.password = 'La contraseña debe tener al menos 6 caracteres.';
    }
    if (form.password !== form.confirmarPassword) {
      errs.confirmarPassword = 'Las contraseñas no coinciden.';
    }
    if (!form.direccion.trim() || form.direccion.length > 300) {
      errs.direccion = 'La dirección es obligatoria.';
    }

    setErrores(errs);
    if (Object.keys(errs).length > 0) return;

    const regionObj = REGIONES.find((r) => r.id === Number(form.regionId));
    const payload = {
      run: form.run.trim().toUpperCase().replace(/\./g, '').replace(/-/g, ''),
      nombre: form.nombre.trim(),
      apellidos: form.apellidos.trim(),
      correo: form.correo.trim(),
      password: form.password,
      region: regionObj ? regionObj.nombre : 'Región Metropolitana de Santiago',
      comuna: form.comuna,
      direccion: form.direccion.trim(),
      rol: 'CLIENTE'
    };

    try {
      const res = await api.post('/auth/registro', payload);
      if (onRegistrarUsuario) onRegistrarUsuario(res.data);
      navigate('/iniciar-sesion');
    } catch (err) {
      setErrorServidor(err.response?.data?.mensaje || 'No se pudo completar el registro. Verifica tus datos.');
    }
  };

  return (
    <main className="container my-4">
      <div className="card card-producto p-4 mx-auto" style={{ maxWidth: '680px' }}>
        <h2 className="text-center mb-1">Crear Cuenta</h2>
        <p className="text-center text-muted small mb-4">Regístrate para reservar y revisar el historial de tus estadías</p>

        {errorServidor && <div className="alert alert-danger py-2 small">{errorServidor}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label fw-bold">RUN *</label>
              <input
                type="text"
                className={`form-control ${errores.run ? 'is-invalid' : ''}`}
                placeholder="19011022-K"
                value={form.run}
                onChange={(e) => setForm({ ...form, run: e.target.value })}
              />
              <div className="invalid-feedback">{errores.run}</div>
            </div>
            <div className="col-md-4">
              <label className="form-label fw-bold">Nombre *</label>
              <input
                type="text"
                className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              />
              <div className="invalid-feedback">{errores.nombre}</div>
            </div>
            <div className="col-md-4">
              <label className="form-label fw-bold">Apellidos *</label>
              <input
                type="text"
                className={`form-control ${errores.apellidos ? 'is-invalid' : ''}`}
                value={form.apellidos}
                onChange={(e) => setForm({ ...form, apellidos: e.target.value })}
              />
              <div className="invalid-feedback">{errores.apellidos}</div>
            </div>

            <div className="col-md-7">
              <label className="form-label fw-bold">Correo Electrónico *</label>
              <input
                type="email"
                className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
                placeholder="tu.correo@ejemplo.com"
                value={form.correo}
                onChange={(e) => setForm({ ...form, correo: e.target.value })}
              />
              <div className="invalid-feedback">{errores.correo}</div>
            </div>
            <div className="col-md-5">
              <label className="form-label fw-bold">Fecha de Nacimiento</label>
              <input
                type="date"
                className="form-control"
                value={form.fechaNacimiento}
                onChange={(e) => setForm({ ...form, fechaNacimiento: e.target.value })}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold">Contraseña *</label>
              <input
                type="password"
                className={`form-control ${errores.password ? 'is-invalid' : ''}`}
                placeholder="Mínimo 6 caracteres"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <div className="invalid-feedback">{errores.password}</div>
            </div>
            <div className="col-md-6">
              <label className="form-label fw-bold">Confirmar Contraseña *</label>
              <input
                type="password"
                className={`form-control ${errores.confirmarPassword ? 'is-invalid' : ''}`}
                value={form.confirmarPassword}
                onChange={(e) => setForm({ ...form, confirmarPassword: e.target.value })}
              />
              <div className="invalid-feedback">{errores.confirmarPassword}</div>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold">Región *</label>
              <select
                className="form-select"
                value={form.regionId}
                onChange={(e) => {
                  const idReg = Number(e.target.value);
                  const primera = COMUNAS.find((c) => c.id_region === idReg);
                  setForm({ ...form, regionId: idReg, comuna: primera ? primera.nombre : '' });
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
                value={form.comuna}
                onChange={(e) => setForm({ ...form, comuna: e.target.value })}
              >
                {comunasFiltradas.map((c) => (
                  <option key={c.id} value={c.nombre}>{c.nombre}</option>
                ))}
              </select>
            </div>

            <div className="col-12">
              <label className="form-label fw-bold">Dirección *</label>
              <input
                type="text"
                className={`form-control ${errores.direccion ? 'is-invalid' : ''}`}
                placeholder="Calle y número"
                value={form.direccion}
                onChange={(e) => setForm({ ...form, direccion: e.target.value })}
              />
              <div className="invalid-feedback">{errores.direccion}</div>
            </div>
          </div>

          <button type="submit" className="btn btn-tribu btn-lg w-100 mt-4 fw-bold">
            Crear Cuenta
          </button>
        </form>

        <div className="text-center mt-3 small">
          ¿Ya tienes cuenta? <Link to="/iniciar-sesion">Inicia sesión aquí</Link>
        </div>
      </div>
    </main>
  );
}
