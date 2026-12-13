import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Login from '../pages/Login';
import api from '../services/api';

jest.mock('../services/api', () => ({
  post: jest.fn()
}));

describe('Vista Login y Autenticación JWT', () => {
  test('muestra error si el formato de correo electrónico es inválido', () => {
    render(<Login onLogin={jest.fn()} />);

    fireEvent.change(screen.getByLabelText(/Correo Electrónico/i), {
      target: { value: 'correo-invalido' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Ingresar/i }));

    expect(screen.getByText(/Ingresa un correo electrónico válido/i)).toBeInTheDocument();
  });

  test('muestra error si la contraseña tiene menos de 6 caracteres', () => {
    render(<Login onLogin={jest.fn()} />);

    fireEvent.change(screen.getByLabelText(/Correo Electrónico/i), {
      target: { value: 'cliente@gmail.com' }
    });
    fireEvent.change(screen.getByLabelText(/Contraseña/i), {
      target: { value: '123' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Ingresar/i }));

    expect(screen.getByText(/mínimo 6 caracteres/i)).toBeInTheDocument();
  });

  test('autentica contra /auth/login y guarda la sesión del usuario', async () => {
    const mockOnLogin = jest.fn();
    api.post.mockResolvedValueOnce({
      data: {
        token: 'jwt-token-demo',
        usuario: { id: 1, nombre: 'Maxi', correo: 'maxi@gmail.com', rol: 'CLIENTE' }
      }
    });

    render(<Login onLogin={mockOnLogin} />);

    fireEvent.change(screen.getByLabelText(/Correo Electrónico/i), {
      target: { value: 'maxi@gmail.com' }
    });
    fireEvent.change(screen.getByLabelText(/Contraseña/i), {
      target: { value: 'Clave123' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Ingresar/i }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/auth/login', {
        correo: 'maxi@gmail.com',
        password: 'Clave123'
      });
      expect(mockOnLogin).toHaveBeenCalledWith(
        expect.objectContaining({ nombre: 'Maxi', rol: 'CLIENTE' })
      );
    });
  });
});
