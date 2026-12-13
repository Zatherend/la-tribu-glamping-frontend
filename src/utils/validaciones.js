export function validarCorreoPermitido(correo) {
  if (!correo || correo.length > 100) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(correo.trim());
}

export function validarPassword(pass) {
  if (!pass) return false;
  return pass.length >= 6 && pass.length <= 64;
}

export function validarRunChileno(runInput) {
  if (!runInput) return false;
  const clean = runInput.trim().toUpperCase().replace(/\./g, '').replace(/-/g, '');
  if (clean.length < 7 || clean.length > 9) return false;
  if (!/^[0-9]{6,8}[0-9K]$/.test(clean)) return false;

  const cuerpo = clean.slice(0, -1);
  const dv = clean.slice(-1);
  let suma = 0;
  let multiplo = 2;

  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += parseInt(cuerpo[i], 10) * multiplo;
    multiplo = multiplo === 7 ? 2 : multiplo + 1;
  }

  const resto = suma % 11;
  const dvEsperado = 11 - resto === 11 ? '0' : 11 - resto === 10 ? 'K' : String(11 - resto);
  return dv === dvEsperado;
}
