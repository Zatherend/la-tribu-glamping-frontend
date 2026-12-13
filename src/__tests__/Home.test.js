import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from '../pages/Home';
import { EXPERIENCIAS_INICIALES } from '../data/glampingData';

describe('Vista Home', () => {
  test('renderiza el eslogan principal de La Tribu Glamping', () => {
    render(<Home experiencias={EXPERIENCIAS_INICIALES} />);
    expect(screen.getByText(/La montaña, como nunca lo imaginaste/i)).toBeInTheDocument();
  });

  test('despliega las tres experiencias disponibles en el catálogo destacado', () => {
    render(<Home experiencias={EXPERIENCIAS_INICIALES} />);

    expect(screen.getByText('Experiencia Natural')).toBeInTheDocument();
    expect(screen.getByText('Experiencia Relajo')).toBeInTheDocument();
    expect(screen.getByText('Experiencia Completa')).toBeInTheDocument();
  });

  test('muestra las tarifas oficiales por noche formateadas', () => {
    render(<Home experiencias={EXPERIENCIAS_INICIALES} />);

    expect(screen.getByText(/35[.,]000/)).toBeInTheDocument();
    expect(screen.getByText(/65[.,]000/)).toBeInTheDocument();
    expect(screen.getByText(/80[.,]000/)).toBeInTheDocument();
  });
});
