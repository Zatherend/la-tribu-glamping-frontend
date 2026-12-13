import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Registro from '../pages/Registro';
import api from '../services/api';

jest.mock('../services/api', () => ({
  post: jest.fn()
}));

describe('Vista Registro de Huésped', () => {
  test('valida campos obligatorios y formato de RUN al enviar vacío', () => {
    render(<Registro onRegistrarUsuario={jest.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /Crear Cuenta/i }));

    expect(screen.getByText(/Ingresa un RUN válido/i)).toBeInTheDocument();
    expect(screen.getByText(/El nombre es obligatorio/i)).toBeInTheDocument();
    expect(screen.getByText(/Los apellidos son obligatorios/i)).toBeInTheDocument();
    expect(screen.getByText(/La dirección es obligatoria/i)).toBeInTheDocument();
  });

  test('detecta cuando las contraseñas ingresadas no coinciden', () => {
    render(<Registro onRegistrarUsuario={jest.fn()} />);

    fireEvent.change(screen.getByPlaceholderText('Mínimo 6 caracteres'), {
      target: { value: 'Clave123' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Crear Cuenta/i }));

    expect(screen.getByText(/Las contraseñas no coinciden/i)).toBeInTheDocument();
  });

  test('envía petición POST a /auth/registro cuando el formulario es válido', async () => {
    const mockRegistrar = jest.fn();
    api.post.mockResolvedValueOnce({
      data: { id: 10, nombre: 'Esperanza', correo: 'esperanza@gmail.com', rol: 'CLIENTE' }
    });

    const { container } = render(<Registro onRegistrarUsuario={mockRegistrar} />);

    fireEvent.change(screen.getByPlaceholderText('19011022-K'), {
      target: { value: '11.111.111-1' }
    });
    const textInputs = container.querySelectorAll('input[type="text"]');
    fireEvent.change(textInputs[1], { target: { value: 'Esperanza' } });
    fireEvent.change(textInputs[2], { target: { value: 'Soto' } });
    fireEvent.change(screen.getByPlaceholderText('tu.correo@ejemplo.com'), {
      target: { value: 'esperanza@gmail.com' }
    });
    const passInputs = container.querySelectorAll('input[type="password"]');
    fireEvent.change(passInputs[0], { target: { value: 'Clave123' } });
    fireEvent.change(passInputs[1], { target: { value: 'Clave123' } });
    fireEvent.change(screen.getByPlaceholderText('Calle y número'), {
      target: { value: 'Av. La Florida 1234' }
    });

    fireEvent.click(screen.getByRole('button', { name: /Crear Cuenta/i }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith(
        '/auth/registro',
        expect.objectContaining({
          run: '111111111',
          nombre: 'Esperanza',
          correo: 'esperanza@gmail.com'
        })
      );
      expect(mockRegistrar).toHaveBeenCalled();
    });
  });
});
