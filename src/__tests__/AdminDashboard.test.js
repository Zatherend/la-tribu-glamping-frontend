import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AdminDashboard from '../pages/AdminDashboard';
import { EXPERIENCIAS_INICIALES } from '../data/glampingData';

jest.mock('../services/api', () => ({
  put: jest.fn(() => Promise.resolve({ data: {} })),
  post: jest.fn(() => Promise.resolve({ data: {} }))
}));

describe('Vista AdminDashboard (Control de Roles y CRUD)', () => {
  const adminUser = { id: 1, nombre: 'Administración', rol: 'ADMIN' };
  const vendedorUser = { id: 2, nombre: 'Recepción', rol: 'VENDEDOR' };
  const reservasDemo = [
    {
      id: 1,
      codigoReserva: 'RES-1001',
      clienteNombre: 'Maxi Álvarez',
      clienteCorreo: 'maxi@gmail.com',
      nombreExperiencia: 'Experiencia Completa',
      noches: 2,
      checkIn: '2026-12-20',
      checkOut: '2026-12-22',
      total: 160000,
      estado: 'PAGADA'
    }
  ];

  test('renderiza panel completo e ingresos confirmados para el rol ADMIN', () => {
    render(
      <AdminDashboard
        usuario={adminUser}
        experiencias={EXPERIENCIAS_INICIALES}
        setExperiencias={jest.fn()}
        reservasConfirmadas={reservasDemo}
        setReservasConfirmadas={jest.fn()}
        usuarios={[adminUser]}
        setUsuarios={jest.fn()}
      />
    );

    expect(screen.getByText(/Panel Administrador/i)).toBeInTheDocument();
    expect(screen.getByText(/Ingresos Confirmados/i)).toBeInTheDocument();
    expect(screen.getByText(/Gestión de Usuarios/i)).toBeInTheDocument();
  });

  test('oculta Gestión de Usuarios e ingresos totales para el rol VENDEDOR', () => {
    render(
      <AdminDashboard
        usuario={vendedorUser}
        experiencias={EXPERIENCIAS_INICIALES}
        setExperiencias={jest.fn()}
        reservasConfirmadas={reservasDemo}
        setReservasConfirmadas={jest.fn()}
        usuarios={[]}
        setUsuarios={jest.fn()}
      />
    );

    expect(screen.getByText(/Panel Recepción/i)).toBeInTheDocument();
    expect(screen.queryByText(/Gestión de Usuarios/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Ingresos Confirmados/i)).not.toBeInTheDocument();
  });

  test('permite cambiar a la pestaña Experiencias y abrir edición de tarifa', () => {
    render(
      <AdminDashboard
        usuario={adminUser}
        experiencias={EXPERIENCIAS_INICIALES}
        setExperiencias={jest.fn()}
        reservasConfirmadas={reservasDemo}
        setReservasConfirmadas={jest.fn()}
        usuarios={[adminUser]}
        setUsuarios={jest.fn()}
      />
    );

    fireEvent.click(screen.getByText(/Experiencias y Tarifas/i));
    fireEvent.click(screen.getAllByText(/Editar Tarifa\/Stock/i)[0]);

    expect(screen.getByText(/Editando: Experiencia Natural/i)).toBeInTheDocument();
  });

  test('muestra botón Liberar Fecha en reservas pagadas para el administrador', () => {
    render(
      <AdminDashboard
        usuario={adminUser}
        experiencias={EXPERIENCIAS_INICIALES}
        setExperiencias={jest.fn()}
        reservasConfirmadas={reservasDemo}
        setReservasConfirmadas={jest.fn()}
        usuarios={[adminUser]}
        setUsuarios={jest.fn()}
      />
    );

    expect(screen.getByText(/Liberar Fecha/i)).toBeInTheDocument();
  });
});
