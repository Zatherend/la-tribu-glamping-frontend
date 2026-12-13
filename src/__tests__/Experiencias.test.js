import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Experiencias from '../pages/Experiencias';
import { EXPERIENCIAS_INICIALES } from '../data/glampingData';

describe('Vista Catálogo de Experiencias', () => {
  test('muestra todas las experiencias por defecto', () => {
    render(<Experiencias experiencias={EXPERIENCIAS_INICIALES} />);

    expect(screen.getByText('Experiencia Natural')).toBeInTheDocument();
    expect(screen.getByText('Experiencia Relajo')).toBeInTheDocument();
    expect(screen.getByText('Experiencia Completa')).toBeInTheDocument();
  });

  test('filtra exclusivamente las experiencias que incluyen tinaja caliente', () => {
    render(<Experiencias experiencias={EXPERIENCIAS_INICIALES} />);

    fireEvent.click(screen.getByText(/Con Tinaja Caliente/i));

    expect(screen.queryByText('Experiencia Natural')).not.toBeInTheDocument();
    expect(screen.getByText('Experiencia Relajo')).toBeInTheDocument();
    expect(screen.getByText('Experiencia Completa')).toBeInTheDocument();
  });

  test('restaura todas las experiencias al volver al filtro Todas', () => {
    render(<Experiencias experiencias={EXPERIENCIAS_INICIALES} />);

    fireEvent.click(screen.getByText(/Con Tinaja Caliente/i));
    fireEvent.click(screen.getByRole('button', { name: /Todas/i }));

    expect(screen.getByText('Experiencia Natural')).toBeInTheDocument();
  });
});
