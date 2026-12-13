import {
  validarRunChileno,
  validarCorreoPermitido,
  validarPassword
} from '../utils/validaciones';

describe('Módulo de Validaciones de Negocio', () => {
  test('acepta RUN chileno válido con puntos y guion', () => {
    expect(validarRunChileno('11.111.111-1')).toBe(true);
  });

  test('acepta RUN chileno válido sin formato y con dígito verificador K', () => {
    expect(validarRunChileno('19011029K')).toBe(true);
    expect(validarRunChileno('19011029k')).toBe(true);
  });

  test('rechaza RUN con dígito verificador incorrecto o longitud inválida', () => {
    expect(validarRunChileno('11.111.111-9')).toBe(false);
    expect(validarRunChileno('12345')).toBe(false);
    expect(validarRunChileno('')).toBe(false);
  });

  test('valida correos electrónicos comerciales de distintos dominios', () => {
    expect(validarCorreoPermitido('cliente@gmail.com')).toBe(true);
    expect(validarCorreoPermitido('huesped@hotmail.com')).toBe(true);
    expect(validarCorreoPermitido('contacto@latribuglamping.cl')).toBe(true);
    expect(validarCorreoPermitido('correo-invalido')).toBe(false);
  });

  test('valida longitud mínima y máxima de contraseña comercial (6 a 64 caracteres)', () => {
    expect(validarPassword('Tribu2026')).toBe(true);
    expect(validarPassword('12345')).toBe(false);
    expect(validarPassword('')).toBe(false);
  });
});
