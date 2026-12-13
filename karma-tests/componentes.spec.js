import React from 'react';
import { render, fireEvent, cleanup } from '@testing-library/react';
import {
  validarRunChileno,
  validarCorreoPermitido,
  validarPassword
} from '../src/utils/validaciones';
import { EXPERIENCIAS_INICIALES } from '../src/data/glampingData';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import Home from '../src/pages/Home';
import Experiencias from '../src/pages/Experiencias';
import DetalleExperiencia from '../src/pages/DetalleExperiencia';
import Login from '../src/pages/Login';
import Registro from '../src/pages/Registro';
import CheckoutPago from '../src/pages/CheckoutPago';
import PagoOk from '../src/pages/PagoOk';
import AdminDashboard from '../src/pages/AdminDashboard';
import Contacto from '../src/pages/Contacto';

describe('Suite Unitaria Frontend - La Tribu Glamping (Jasmine + Karma)', () => {
  afterEach(() => {
    cleanup();
  });

  it('1. [Renderizado Correcto] Home.jsx renderiza las 3 experiencias oficiales y sus tarifas en el DOM', () => {
    const { container } = render(<Home experiencias={EXPERIENCIAS_INICIALES} />);
    const texto = container.textContent;

    expect(texto).toContain('La montaña, como nunca lo imaginaste');
    expect(texto).toContain('Experiencia Natural');
    expect(texto).toContain('Experiencia Relajo');
    expect(texto).toContain('Experiencia Completa');
  });

  it('2. [Filtro y Manipulación DOM] Experiencias.jsx filtra dinámicamente las estadías con tinaja caliente', () => {
    const { getByText, container } = render(<Experiencias experiencias={EXPERIENCIAS_INICIALES} />);

    fireEvent.click(getByText(/Con Tinaja Caliente/i));

    expect(container.textContent).not.toContain('Experiencia Natural');
    expect(container.textContent).toContain('Experiencia Relajo');
    expect(container.textContent).toContain('Experiencia Completa');
  });

  it('3. [Props y Eventos] Navbar.jsx muestra el usuario autenticado y ejecuta spy onLogout al cerrar sesión', () => {
    const onLogoutSpy = jasmine.createSpy('onLogout');
    const { getByText, container } = render(
      <Navbar reservaActual={null} usuario={{ nombre: 'Maximiliano', rol: 'CLIENTE' }} onLogout={onLogoutSpy} />
    );

    expect(container.textContent).toContain('Maximiliano');
    fireEvent.click(getByText(/Cerrar Sesión/i));
    expect(onLogoutSpy).toHaveBeenCalledTimes(1);
  });

  it('4. [Renderizado Institucional] Footer.jsx despliega ubicación en Cajón del Maipo y medios de pago', () => {
    const { container } = render(<Footer />);

    expect(container.textContent).toContain('LA TRIBU GLAMPING');
    expect(container.textContent).toContain('Cajón del Maipo');
    expect(container.textContent).toContain('Webpay Plus');
  });

  it('5. [Lógica y Cálculo DOM] DetalleExperiencia.jsx calcula noches, monto total y envía reserva con spy', () => {
    const seleccionarSpy = jasmine.createSpy('onSeleccionarReserva');
    const { getByLabelText, getByRole, container } = render(
      <DetalleExperiencia
        experiencias={EXPERIENCIAS_INICIALES}
        reservasConfirmadas={[]}
        onSeleccionarReserva={seleccionarSpy}
      />
    );

    fireEvent.change(getByLabelText(/Fecha Check-in/i), { target: { value: '2026-12-20' } });
    fireEvent.change(getByLabelText(/Fecha Check-out/i), { target: { value: '2026-12-22' } });

    expect(container.textContent).toContain('¡Disponible!');
    expect(container.textContent).toMatch(/130[.,]000/);

    fireEvent.click(getByRole('button', { name: /Continuar al Portal de Pago/i }));
    expect(seleccionarSpy).toHaveBeenCalled();
  });

  it('6. [Renderizado Condicional] DetalleExperiencia.jsx bloquea reserva cuando las 3 carpas están ocupadas', () => {
    const reservasLlenas = [
      { checkIn: '2026-12-24', checkOut: '2026-12-26', estado: 'PAGADA' },
      { checkIn: '2026-12-24', checkOut: '2026-12-26', estado: 'PAGADA' },
      { checkIn: '2026-12-24', checkOut: '2026-12-26', estado: 'PAGADA' }
    ];

    const { getByLabelText, container } = render(
      <DetalleExperiencia
        experiencias={EXPERIENCIAS_INICIALES}
        reservasConfirmadas={reservasLlenas}
        onSeleccionarReserva={jasmine.createSpy('onSeleccionarReserva')}
      />
    );

    fireEvent.change(getByLabelText(/Fecha Check-in/i), { target: { value: '2026-12-24' } });
    fireEvent.change(getByLabelText(/Fecha Check-out/i), { target: { value: '2026-12-26' } });

    expect(container.textContent).toContain('Sin cupos:');
  });

  it('7. [Lógica de Negocio] validaciones.js valida RUN chileno (Módulo 11), correo y contraseña', () => {
    expect(validarRunChileno('11.111.111-1')).toBeTrue();
    expect(validarRunChileno('19011029K')).toBeTrue();
    expect(validarRunChileno('11.111.111-9')).toBeFalse();
    expect(validarCorreoPermitido('huesped@gmail.com')).toBeTrue();
    expect(validarPassword('Tribu2026')).toBeTrue();
    expect(validarPassword('123')).toBeFalse();
  });

  it('8. [Gestión de Estado y Validación] Login.jsx actualiza inputs y alerta ante formato de correo inválido', () => {
    const { getByLabelText, getByRole, container } = render(
      <Login onLogin={jasmine.createSpy('onLogin')} />
    );

    fireEvent.change(getByLabelText(/Correo Electrónico/i), { target: { value: 'correo-invalido' } });
    fireEvent.click(getByRole('button', { name: /Ingresar/i }));

    expect(container.textContent).toContain('Ingresa un correo electrónico válido');
  });

  it('9. [Validación de Formulario] Registro.jsx despliega errores en el DOM cuando se envía incompleto', () => {
    const { getByRole, container } = render(
      <Registro onRegistrarUsuario={jasmine.createSpy('onRegistrarUsuario')} />
    );

    fireEvent.click(getByRole('button', { name: /Crear Cuenta/i }));

    expect(container.textContent).toContain('Ingresa un RUN válido');
    expect(container.textContent).toContain('El nombre es obligatorio');
  });

  it('10. [Flujo Transaccional DOM] CheckoutPago.jsx alterna medio de pago a Transferencia Bancaria', () => {
    const reservaDemo = {
      experienciaId: 1,
      codigo: 'GLAMP-01',
      nombre: 'Experiencia Natural',
      precio: 35000,
      checkIn: '2026-12-20',
      checkOut: '2026-12-21',
      noches: 1
    };

    const { getByText, container } = render(
      <CheckoutPago reservaActual={reservaDemo} usuario={null} onPagoExitoso={jasmine.createSpy('onPagoExitoso')} />
    );

    fireEvent.click(getByText(/Transferencia Bancaria/i));
    expect(container.textContent).toContain('Datos Transferencia La Tribu Glamping');
  });

  it('11. [Comprobante y Eventos] PagoOk.jsx renderiza folio, código Webpay y confirma envío por email', () => {
    const ordenAprobada = {
      codigoReserva: 'RES-998877',
      clienteNombre: 'Maximiliano Álvarez',
      clienteCorreo: 'maxi@gmail.com',
      comuna: 'La Florida',
      region: 'Región Metropolitana de Santiago',
      fechaEmision: '13-12-2026',
      metodoPago: 'WEBPAY',
      codigoAutorizacion: '1213',
      estado: 'PAGADA',
      nombreExperiencia: 'Experiencia Completa',
      checkIn: '2026-12-20',
      checkOut: '2026-12-22',
      noches: 2,
      precioNoche: 80000,
      total: 160000
    };

    const { getByRole, container } = render(<PagoOk ultimaOrden={ordenAprobada} />);

    expect(container.textContent).toContain('RES-998877');
    expect(container.textContent).toContain('1213');

    fireEvent.click(getByRole('button', { name: /Enviar comprobante por email/i }));
    expect(container.textContent).toContain('enviado a maxi@gmail.com');
  });

  it('12. [Control de Roles y DOM] AdminDashboard.jsx oculta métricas e ingresos al rol VENDEDOR y los muestra a ADMIN', () => {
    const { container, unmount } = render(
      <AdminDashboard
        usuario={{ id: 2, nombre: 'Recepción', rol: 'VENDEDOR' }}
        experiencias={EXPERIENCIAS_INICIALES}
        setExperiencias={jasmine.createSpy('setExperiencias')}
        reservasConfirmadas={[]}
        setReservasConfirmadas={jasmine.createSpy('setReservas')}
        usuarios={[]}
        setUsuarios={jasmine.createSpy('setUsuarios')}
      />
    );

    expect(container.textContent).toContain('Panel Recepción');
    expect(container.textContent).not.toContain('Ingresos Confirmados');
    expect(container.textContent).not.toContain('Gestión de Usuarios');
    unmount();

    const adminRender = render(
      <AdminDashboard
        usuario={{ id: 1, nombre: 'Administración', rol: 'ADMIN' }}
        experiencias={EXPERIENCIAS_INICIALES}
        setExperiencias={jasmine.createSpy('setExperiencias')}
        reservasConfirmadas={[]}
        setReservasConfirmadas={jasmine.createSpy('setReservas')}
        usuarios={[]}
        setUsuarios={jasmine.createSpy('setUsuarios')}
      />
    );

    expect(adminRender.container.textContent).toContain('Panel Administrador');
    expect(adminRender.container.textContent).toContain('Ingresos Confirmados');
    expect(adminRender.container.textContent).toContain('Gestión de Usuarios');
  });
});
