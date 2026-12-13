import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from '../components/Footer';

describe('Componente Footer', () => {
  test('renderiza ubicación en Cajón del Maipo y marca oficial', () => {
    render(<Footer />);
    expect(screen.getAllByText(/LA TRIBU GLAMPING/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Cajón del Maipo/i)).toBeInTheDocument();
  });

  test('muestra los medios de pago habilitados en el pie de página', () => {
    render(<Footer />);
    expect(screen.getByText(/Webpay Plus/i)).toBeInTheDocument();
    expect(screen.getByText(/Transferencia/i)).toBeInTheDocument();
  });
});
