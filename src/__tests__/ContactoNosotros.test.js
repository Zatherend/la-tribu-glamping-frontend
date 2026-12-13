import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Nosotros from '../pages/Nosotros';
import Contacto from '../pages/Contacto';

describe('Vistas Institucionales (Nosotros y Contacto)', () => {
  test('Nosotros muestra la visión y los 5 pilares de La Tribu Glamping', () => {
    render(<Nosotros />);
    expect(screen.getByText(/Nuestra Visión/i)).toBeInTheDocument();
    ['DESCANSO', 'CONEXIÓN', 'BIENESTAR', 'NATURALEZA', 'AVENTURA'].forEach((pilar) => {
      expect(screen.getAllByText(new RegExp(pilar, 'i')).length).toBeGreaterThan(0);
    });
  });

  test('Contacto valida que se ingrese nombre completo antes de enviar', () => {
    render(<Contacto />);
    fireEvent.click(screen.getByRole('button', { name: /Enviar Mensaje/i }));
    expect(screen.getByText(/Por favor ingresa tu nombre completo/i)).toBeInTheDocument();
  });

  test('Contacto envía el mensaje y muestra alerta de éxito cuando los datos son válidos', () => {
    const { container } = render(<Contacto />);
    fireEvent.change(container.querySelector('input[type="text"]'), { target: { value: 'Maximiliano Álvarez' } });
    fireEvent.change(container.querySelector('input[type="email"]'), { target: { value: 'maxi@gmail.com' } });
    fireEvent.change(container.querySelector('textarea'), { target: { value: 'Consulta por disponibilidad.' } });
    fireEvent.click(screen.getByRole('button', { name: /Enviar Mensaje/i }));
    expect(screen.getByText(/¡Mensaje enviado!/i)).toBeInTheDocument();
  });
});
