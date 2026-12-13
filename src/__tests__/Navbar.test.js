import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Navbar from '../components/Navbar';

describe('Componente Navbar', () => {
  test('muestra la marca y el botón Iniciar Sesión sin usuario autenticado', () => {
    render(<Navbar reservaActual={null} usuario={null} onLogout={jest.fn()} />);
    expect(screen.getByText(/LA TRIBU GLAMPING/i)).toBeInTheDocument();
    expect(screen.getByText(/Iniciar Sesión/i)).toBeInTheDocument();
  });

  test('muestra el nombre del cliente autenticado y ejecuta onLogout al cerrar sesión', () => {
    const mockLogout = jest.fn();
    render(<Navbar reservaActual={null} usuario={{ nombre: 'Camila', rol: 'CLIENTE' }} onLogout={mockLogout} />);
    expect(screen.getByText(/Camila/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText(/Cerrar Sesión/i));
    expect(mockLogout).toHaveBeenCalledTimes(1);
  });

  test('muestra acceso al panel de administración cuando el rol es ADMIN', () => {
    render(<Navbar reservaActual={null} usuario={{ nombre: 'Administración', rol: 'ADMIN' }} onLogout={jest.fn()} />);
    expect(screen.getAllByText(/ADMIN/i).length).toBeGreaterThan(0);
  });
});
