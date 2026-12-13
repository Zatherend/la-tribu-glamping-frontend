import React, { useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function WebpayRetorno({ onPagoExitoso, onPagoFallido }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const ejecutado = useRef(false);

  useEffect(() => {
    if (ejecutado.current) return;
    ejecutado.current = true;

    const tokenWs = searchParams.get('token_ws');
    const tbkToken = searchParams.get('TBK_TOKEN');

    api.post('/webpay/confirmar', { tokenWs, tbkToken })
      .then((res) => {
        onPagoExitoso({
          ...res.data,
          fechaEmision: new Date().toLocaleDateString('es-CL')
        });
        navigate('/pago-ok', { replace: true });
      })
      .catch((err) => {
        const data = err.response?.data;
        onPagoFallido(
          data && data.codigoReserva
            ? data
            : {
                codigoReserva: 'ANULADA',
                nombreExperiencia: 'Reserva La Tribu Glamping',
                noches: 1,
                checkIn: '-',
                checkOut: '-',
                clienteNombre: 'Huésped',
                clienteCorreo: '',
                total: 0
              }
        );
        navigate('/pago-error', { replace: true });
      });
  }, [searchParams, navigate, onPagoExitoso, onPagoFallido]);

  return (
    <main className="container my-5 text-center">
      <div className="card card-producto p-5 mx-auto" style={{ maxWidth: '480px' }}>
        <div className="spinner-border text-success mx-auto mb-3" role="status"></div>
        <h4>Confirmando transacción con Transbank...</h4>
        <p className="text-muted small mb-0">
          Por favor no cierres ni recargues esta ventana mientras validamos tu pago.
        </p>
      </div>
    </main>
  );
}
