import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import DetalleExperiencia from '../pages/DetalleExperiencia';
import { EXPERIENCIAS_INICIALES } from '../data/glampingData';

describe('Vista DetalleExperiencia y Agenda de Disponibilidad', () => {
  test('calcula noches y total a pagar al seleccionar Check-in y Check-out válidos', () => {
    render(
      <DetalleExperiencia
        experiencias={EXPERIENCIAS_INICIALES}
        reservasConfirmadas={[]}
        onSeleccionarReserva={jest.fn()}
      />
    );

    fireEvent.change(screen.getByLabelText(/Fecha Check-in/i), {
      target: { value: '2026-12-20' }
    });
    fireEvent.change(screen.getByLabelText(/Fecha Check-out/i), {
      target: { value: '2026-12-22' }
    });

    expect(screen.getByText(/¡Disponible!/i)).toBeInTheDocument();
    expect(screen.getByText(/130[.,]000/)).toBeInTheDocument();
  });

  test('muestra error cuando el Check-out no es posterior al Check-in', () => {
    render(
      <DetalleExperiencia
        experiencias={EXPERIENCIAS_INICIALES}
        reservasConfirmadas={[]}
        onSeleccionarReserva={jest.fn()}
      />
    );

    fireEvent.change(screen.getByLabelText(/Fecha Check-in/i), {
      target: { value: '2026-12-22' }
    });
    fireEvent.change(screen.getByLabelText(/Fecha Check-out/i), {
      target: { value: '2026-12-21' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Continuar al Portal de Pago/i }));

    expect(screen.getByText(/Check-out debe ser al menos 1 noche posterior/i)).toBeInTheDocument();
  });

  test('detecta sin cupos cuando las 3 carpas ya están ocupadas en esas fechas', () => {
    const reservasLlenas = [
      { checkIn: '2026-12-24', checkOut: '2026-12-26', nombreExperiencia: 'Experiencia Natural', estado: 'PAGADA' },
      { checkIn: '2026-12-24', checkOut: '2026-12-26', nombreExperiencia: 'Experiencia Relajo', estado: 'PAGADA' },
      { checkIn: '2026-12-24', checkOut: '2026-12-26', nombreExperiencia: 'Experiencia Completa', estado: 'PAGADA' }
    ];

    render(
      <DetalleExperiencia
        experiencias={EXPERIENCIAS_INICIALES}
        reservasConfirmadas={reservasLlenas}
        onSeleccionarReserva={jest.fn()}
      />
    );

    fireEvent.change(screen.getByLabelText(/Fecha Check-in/i), {
      target: { value: '2026-12-24' }
    });
    fireEvent.change(screen.getByLabelText(/Fecha Check-out/i), {
      target: { value: '2026-12-26' }
    });

    expect(screen.getByText(/Sin cupos:/i)).toBeInTheDocument();
  });

  test('envía los datos de la reserva seleccionada al continuar al pago', () => {
    const mockSeleccionar = jest.fn();

    render(
      <DetalleExperiencia
        experiencias={EXPERIENCIAS_INICIALES}
        reservasConfirmadas={[]}
        onSeleccionarReserva={mockSeleccionar}
      />
    );

    fireEvent.change(screen.getByLabelText(/Fecha Check-in/i), {
      target: { value: '2026-12-20' }
    });
    fireEvent.change(screen.getByLabelText(/Fecha Check-out/i), {
      target: { value: '2026-12-21' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Continuar al Portal de Pago/i }));

    expect(mockSeleccionar).toHaveBeenCalledWith(
      expect.objectContaining({
        nombre: 'Experiencia Relajo',
        noches: 1,
        precio: 65000
      })
    );
  });
});
