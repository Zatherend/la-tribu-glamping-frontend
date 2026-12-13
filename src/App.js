import "./print.css";
import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Experiencias from './pages/Experiencias';
import DetalleExperiencia from './pages/DetalleExperiencia';
import CheckoutPago from './pages/CheckoutPago';
import WebpayRetorno from './pages/WebpayRetorno';
import PagoOk from './pages/PagoOk';
import PagoError from './pages/PagoError';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Nosotros from './pages/Nosotros';
import Blog from './pages/Blog';
import Contacto from './pages/Contacto';
import MisReservas from './pages/MisReservas';
import AdminDashboard from './pages/AdminDashboard';
import { EXPERIENCIAS_INICIALES } from './data/glampingData';
import api from './services/api';

export default function App() {
  const [experiencias, setExperiencias] = useState(EXPERIENCIAS_INICIALES);
  const [usuarios, setUsuarios] = useState([]);

  const [reservaActual, setReservaActual] = useState(() => {
    const guardada = localStorage.getItem('tribu_reserva_actual');
    return guardada ? JSON.parse(guardada) : null;
  });

  const [ultimaOrdenOk, setUltimaOrdenOk] = useState(null);
  const [ordenFallida, setOrdenFallida] = useState(null);
  const [reservasConfirmadas, setReservasConfirmadas] = useState([]);

  const [usuario, setUsuario] = useState(() => {
    const sesion = localStorage.getItem('tribu_usuario');
    return sesion ? JSON.parse(sesion) : null;
  });

  useEffect(() => {
    api.get('/experiencias')
      .then((res) => { if (res.data?.length) setExperiencias(res.data); })
      .catch(() => {});

    api.get('/reservas/ocupadas')
      .then((res) => { if (Array.isArray(res.data)) setReservasConfirmadas(res.data); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!usuario) return;

    if (usuario.rol === 'ADMIN' || usuario.rol === 'VENDEDOR') {
      api.get('/reservas')
        .then((res) => setReservasConfirmadas(res.data))
        .catch(() => {});
    } else if (usuario.rol === 'CLIENTE') {
      api.get(`/reservas/cliente/${usuario.correo}`)
        .then((res) => { if (res.data?.length) setReservasConfirmadas(res.data); })
        .catch(() => {});
    }

    if (usuario.rol === 'ADMIN') {
      api.get('/usuarios')
        .then((res) => setUsuarios(res.data))
        .catch(() => {});
    }
  }, [usuario]);

  useEffect(() => {
    if (reservaActual) {
      localStorage.setItem('tribu_reserva_actual', JSON.stringify(reservaActual));
    } else {
      localStorage.removeItem('tribu_reserva_actual');
    }
  }, [reservaActual]);

  const handlePagoExitoso = useCallback((ordenPagada) => {
    sessionStorage.setItem('tribu_ultima_orden_ok', JSON.stringify(ordenPagada));
    setReservasConfirmadas((prev) => [ordenPagada, ...prev]);
    setUltimaOrdenOk(ordenPagada);
    setReservaActual(null);
  }, []);

  const handlePagoFallido = useCallback((ordenRechazada) => {
    sessionStorage.setItem('tribu_orden_fallida', JSON.stringify(ordenRechazada));
    setOrdenFallida(ordenRechazada);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('tribu_usuario');
    localStorage.removeItem('tribu_token');
    setUsuario(null);
  };

  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Navbar reservaActual={reservaActual} usuario={usuario} onLogout={handleLogout} />

        <div className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home experiencias={experiencias} />} />
            <Route path="/experiencias" element={<Experiencias experiencias={experiencias} />} />
            <Route
              path="/experiencias/:id"
              element={
                <DetalleExperiencia
                  experiencias={experiencias}
                  reservasConfirmadas={reservasConfirmadas}
                  onSeleccionarReserva={setReservaActual}
                />
              }
            />
            <Route
              path="/checkout"
              element={
                <CheckoutPago
                  reservaActual={reservaActual}
                  usuario={usuario}
                  onPagoExitoso={handlePagoExitoso}
                />
              }
            />
            <Route
              path="/webpay-retorno"
              element={
                <WebpayRetorno
                  onPagoExitoso={handlePagoExitoso}
                  onPagoFallido={handlePagoFallido}
                />
              }
            />
            <Route path="/reserva" element={<Navigate to="/checkout" replace />} />
            <Route path="/pago-ok" element={<PagoOk ultimaOrden={ultimaOrdenOk} />} />
            <Route path="/pago-error" element={<PagoError ordenFallida={ordenFallida} />} />
            <Route path="/iniciar-sesion" element={<Login onLogin={setUsuario} />} />
            <Route
              path="/crear-cuenta"
              element={
                <Registro
                  onRegistrarUsuario={(nuevo) => setUsuarios([...usuarios, nuevo])}
                />
              }
            />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route
              path="/mis-reservas"
              element={<MisReservas usuario={usuario} reservasConfirmadas={reservasConfirmadas} />}
            />
            <Route
              path="/admin"
              element={
                <AdminDashboard
                  usuario={usuario}
                  experiencias={experiencias}
                  setExperiencias={setExperiencias}
                  reservasConfirmadas={reservasConfirmadas}
                  setReservasConfirmadas={setReservasConfirmadas}
                  usuarios={usuarios}
                  setUsuarios={setUsuarios}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
