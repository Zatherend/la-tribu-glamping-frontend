import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import CheckoutPago from '../pages/CheckoutPago';
import api from '../services/api';

jest.mock('../services/api', () => ({
  post: jest.fn()
}));

const reservaDemo = {
  experienciaId: 1,
  codigo: 'GLAMP-01',
  nombre: 'Experiencia Natural',
  imagen: 'test.jpg',
  precio: 35000,
  checkIn: '2026-12-20',
  checkOut: '2026-12-22',
  noches: 2,
  huespedes: 2
};

describe('Vista CheckoutPago y Pasarela Webpay Plus', () => {
  test('muestra aviso cuando no hay ninguna estadía agendada', () => {
    render(<CheckoutPago reservaActual={null} usuario={null} onPagoExitoso={jest.fn()} />);
    expect(screen.getByText(/No tienes una estadía agendada aún/i)).toBeInTheDocument();
  });

  test('valida campos obligatorios del huésped antes de iniciar pago', () => {
    render(<CheckoutPago reservaActual={reservaDemo} usuario={null} onPagoExitoso={jest.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /Continuar a Webpay Plus/i }));

    expect(screen.getByText(/El nombre es obligatorio/i)).toBeInTheDocument();
    expect(screen.getByText(/Los apellidos son obligatorios/i)).toBeInTheDocument();
    expect(screen.getByText(/Ingresa un correo electrónico válido/i)).toBeInTheDocument();
    expect(screen.getByText(/La dirección es obligatoria/i)).toBeInTheDocument();
  });

  test('cambia el medio de pago a Transferencia Bancaria y actualiza el botón', () => {
    render(<CheckoutPago reservaActual={reservaDemo} usuario={null} onPagoExitoso={jest.fn()} />);

    fireEvent.click(screen.getByText(/Transferencia Bancaria/i));

    expect(screen.getByText(/Datos Transferencia La Tribu Glamping/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Confirmar Reserva/i })).toBeInTheDocument();
  });

  test('inicia transacción en /webpay/iniciar cuando los datos son válidos', async () => {
    HTMLFormElement.prototype.submit = jest.fn();
    api.post.mockResolvedValueOnce({
      data: {
        url: 'https://webpay3gint.transbank.cl/webpayserver/initTransaction',
        token: 'token-tbk-123'
      }
    });

    const usuarioLogueado = {
      nombre: 'Maxi',
      apellidos: 'Álvarez',
      correo: 'maxi@gmail.com',
      comuna: 'La Florida',
      direccion: 'Av. Vicuña Mackenna 4917'
    };

    render(<CheckoutPago reservaActual={reservaDemo} usuario={usuarioLogueado} onPagoExitoso={jest.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: /Continuar a Webpay Plus/i }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith(
        '/webpay/iniciar',
        expect.objectContaining({
          reserva: expect.objectContaining({
            clienteCorreo: 'maxi@gmail.com',
            total: 70000
          })
        })
      );
      expect(HTMLFormElement.prototype.submit).toHaveBeenCalled();
    });
  });
});
