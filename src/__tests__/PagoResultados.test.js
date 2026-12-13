import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import PagoOk from '../pages/PagoOk';
import PagoError from '../pages/PagoError';

describe('Vistas de Resultado de Pago (PagoOk y PagoError)', () => {
  const ordenAprobada = {
    codigoReserva: 'RES-998877',
    clienteNombre: 'Maxi Álvarez',
    clienteCorreo: 'maxi@gmail.com',
    comuna: 'La Florida',
    region: 'Región Metropolitana de Santiago',
    fechaEmision: '12-12-2026',
    metodoPago: 'WEBPAY',
    codigoAutorizacion: '1213',
    ultimosDigitosTarjeta: '6613',
    estado: 'PAGADA',
    nombreExperiencia: 'Experiencia Completa',
    checkIn: '2026-12-20',
    checkOut: '2026-12-22',
    noches: 2,
    precioNoche: 80000,
    total: 160000
  };

  test('PagoOk renderiza comprobante aprobado con código Webpay y envío de correo', () => {
    render(<PagoOk ultimaOrden={ordenAprobada} />);
    expect(screen.getByText(/¡Reserva Confirmada en La Tribu Glamping!/i)).toBeInTheDocument();
    expect(screen.getByText(/RES-998877/)).toBeInTheDocument();
    expect(screen.getByText(/1213/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Enviar comprobante por email/i }));
    expect(screen.getByText(/enviado a/i)).toBeInTheDocument();
  });

  test('PagoError renderiza alerta de rechazo y botón para reintentar pago', () => {
    render(<PagoError ordenFallida={{ ...ordenAprobada, estado: 'RECHAZADA' }} />);
    expect(screen.getByText(/No se pudo completar el pago/i)).toBeInTheDocument();
    expect(screen.getByText(/Intentar Nuevamente/i)).toBeInTheDocument();
  });

  test('PagoError muestra el monto pendiente del intento fallido', () => {
    render(<PagoError ordenFallida={{ ...ordenAprobada, total: 160000 }} />);
    expect(screen.getByText(/160[.,]000/)).toBeInTheDocument();
  });
});
