function escaparCSV(valor) {
  if (valor === null || valor === undefined) return '""';
  const texto = String(valor).replace(/"/g, '""');
  return `"${texto}"`;
}

export function exportarReservasCSV(reservas) {
  const encabezados = [
    'Codigo Reserva',
    'Huesped',
    'Correo',
    'Telefono',
    'Comuna',
    'Region',
    'Experiencia',
    'Check-In',
    'Check-Out',
    'Noches',
    'Valor Noche CLP',
    'Total CLP',
    'Medio de Pago',
    'Cod. Autorizacion',
    'Estado'
  ];

  const filas = reservas.map((r) => [
    r.codigoReserva || '',
    r.clienteNombre || '',
    r.clienteCorreo || '',
    r.clienteTelefono || '',
    r.comuna || '',
    r.region || '',
    r.nombreExperiencia || '',
    r.checkIn || '',
    r.checkOut || '',
    r.noches || 0,
    r.precioNoche || 0,
    r.total || 0,
    r.metodoPago || '',
    r.codigoAutorizacion || '',
    r.estado || ''
  ]);

  const contenido =
    '\uFEFF' +
    [encabezados, ...filas]
      .map((fila) => fila.map(escaparCSV).join(';'))
      .join('\n');

  const blob = new Blob([contenido], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const fechaHoy = new Date().toISOString().split('T')[0];
  link.href = url;
  link.setAttribute('download', `Reporte_Reservas_LaTribuGlamping_${fechaHoy}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportarReporteAdministrativoPDF({ reservas, usuario, filtroEstado = 'TODAS' }) {
  const fechaGeneracion = new Date().toLocaleString('es-CL');
  const esAdmin = usuario?.rol === 'ADMIN';
  const confirmadas = reservas.filter((r) => r.estado === 'PAGADA');
  const totalNoches = confirmadas.reduce((acc, r) => acc + (r.noches || 0), 0);
  const totalIngresos = confirmadas.reduce((acc, r) => acc + (r.total || 0), 0);

  const filasHtml = reservas.length
    ? reservas
        .map(
          (r) => `
          <tr>
            <td><strong>${r.codigoReserva || '-'}</strong></td>
            <td>
              <div><strong>${r.clienteNombre || '-'}</strong></div>
              <div class="sub">${r.clienteCorreo || ''} ${r.clienteTelefono ? '· ' + r.clienteTelefono : ''}</div>
            </td>
            <td>${r.nombreExperiencia || '-'}</td>
            <td>${r.checkIn || '-'} al ${r.checkOut || '-'} (${r.noches || 0}n)</td>
            <td>${r.metodoPago || '-'}${r.codigoAutorizacion ? `<br><span class="sub">Aut: ${r.codigoAutorizacion}</span>` : ''}</td>
            <td class="num">$${(r.total || 0).toLocaleString('es-CL')}</td>
            <td><span class="estado ${r.estado === 'PAGADA' ? 'ok' : 'cancel'}">${r.estado || '-'}</span></td>
          </tr>`
        )
        .join('')
    : `<tr><td colspan="7" style="text-align:center;padding:18px;color:#666;">No existen reservas registradas para el filtro seleccionado.</td></tr>`;

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Reporte Administrativo - La Tribu Glamping</title>
  <style>
    @page { size: A4 landscape; margin: 12mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #1f241f; margin: 0; padding: 16px; }
    .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2.5px solid #2E3D29; padding-bottom: 10px; margin-bottom: 14px; }
    .brand { font-size: 20px; font-weight: 800; color: #2E3D29; letter-spacing: 0.5px; }
    .brand-sub { font-size: 12px; color: #6c584c; margin-top: 2px; }
    .meta { text-align: right; font-size: 11px; color: #444; line-height: 1.5; }
    .kpis { display: flex; gap: 12px; margin-bottom: 16px; }
    .kpi { flex: 1; border: 1px solid #d5cbb8; background: #faf6f0; border-radius: 6px; padding: 10px 12px; }
    .kpi small { display: block; font-size: 10px; text-transform: uppercase; color: #666; }
    .kpi strong { font-size: 17px; color: #2E3D29; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; }
    th { background: #2E3D29; color: #fff; text-align: left; padding: 8px; font-weight: 600; }
    td { border-bottom: 1px solid #ddd; padding: 7px 8px; vertical-align: top; }
    tr:nth-child(even) td { background: #faf9f6; }
    .num { text-align: right; font-weight: 700; white-space: nowrap; }
    .sub { font-size: 10px; color: #666; }
    .estado { padding: 2px 7px; border-radius: 4px; font-size: 10px; font-weight: 700; }
    .estado.ok { background: #e6f4ea; color: #137333; border: 1px solid #137333; }
    .estado.cancel { background: #f1f3f4; color: #5f6368; border: 1px solid #9aa0a6; }
    .footer { margin-top: 14px; font-size: 10px; color: #666; display: flex; justify-content: space-between; border-top: 1px solid #ddd; padding-top: 8px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">LA TRIBU GLAMPING</div>
      <div class="brand-sub">Reporte Administrativo de Agenda, Reservas y Boletas · Cajón del Maipo</div>
    </div>
    <div class="meta">
      <div><strong>Emitido:</strong> ${fechaGeneracion}</div>
      <div><strong>Responsable:</strong> ${usuario?.nombre || 'Administración'} (${usuario?.rol || 'ADMIN'})</div>
      <div><strong>Filtro:</strong> ${filtroEstado}</div>
    </div>
  </div>

  <div class="kpis">
    <div class="kpi"><small>Reservas Listadas</small><strong>${reservas.length}</strong></div>
    <div class="kpi"><small>Reservas Confirmadas</small><strong>${confirmadas.length}</strong></div>
    <div class="kpi"><small>Noches Vendidas</small><strong>${totalNoches} noche(s)</strong></div>
    ${esAdmin ? `<div class="kpi"><small>Ingresos Confirmados</small><strong>$${totalIngresos.toLocaleString('es-CL')}</strong></div>` : ''}
  </div>

  <table>
    <thead>
      <tr>
        <th>Orden</th>
        <th>Huésped y Contacto</th>
        <th>Experiencia</th>
        <th>Estadía</th>
        <th>Pago / Aut.</th>
        <th style="text-align:right;">Total</th>
        <th>Estado</th>
      </tr>
    </thead>
    <tbody>${filasHtml}</tbody>
  </table>

  <div class="footer">
    <span>La Tribu Glamping · San José de Maipo, Región Metropolitana</span>
    <span>Documento interno de control administrativo</span>
  </div>

  <script>
    window.onload = function() { window.focus(); window.print(); };
  </script>
</body>
</html>`;

  const ventana = window.open('', '_blank', 'width=1050,height=760');
  if (ventana) {
    ventana.document.open();
    ventana.document.write(html);
    ventana.document.close();
  } else {
    window.print();
  }
}

export function imprimirBoletaIndividualPDF(reserva) {
  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Boleta Reserva ${reserva.codigoReserva}</title>
  <style>
    @page { size: A4 portrait; margin: 15mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #1f241f; margin: 0; padding: 20px; }
    .box { border: 2px solid #2E3D29; border-radius: 8px; padding: 24px; max-width: 720px; margin: 0 auto; }
    .top { display: flex; justify-content: space-between; border-bottom: 2px solid #2E3D29; padding-bottom: 14px; margin-bottom: 18px; }
    .title { font-size: 22px; font-weight: 800; color: #2E3D29; }
    .folio { border: 1.5px solid #2E3D29; padding: 8px 14px; border-radius: 6px; text-align: center; }
    .grid { display: flex; justify-content: space-between; background: #faf6f0; border: 1px solid #d5cbb8; border-radius: 6px; padding: 14px; margin-bottom: 18px; font-size: 13px; line-height: 1.6; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 13px; }
    th { background: #2E3D29; color: #fff; padding: 9px; text-align: left; }
    td { border: 1px solid #ccc; padding: 9px; }
    .total { text-align: right; font-size: 20px; font-weight: 800; color: #2E3D29; margin-bottom: 18px; }
    .notas { font-size: 12px; color: #555; border-top: 1px dashed #bbb; padding-top: 12px; line-height: 1.5; }
  </style>
</head>
<body>
  <div class="box">
    <div class="top">
      <div>
        <div class="title">LA TRIBU GLAMPING</div>
        <div style="font-size:12px;color:#666;">Camino al Volcán, San José de Maipo · Cajón del Maipo</div>
        <div style="font-size:12px;color:#666;">Instagram: @latribu.glamping</div>
      </div>
      <div class="folio">
        <div style="font-size:10px;text-transform:uppercase;color:#666;">Comprobante de Reserva</div>
        <div style="font-size:16px;font-weight:800;color:#2E3D29;">${reserva.codigoReserva}</div>
        <div style="font-size:11px;font-weight:700;color:#137333;">${reserva.estado}</div>
      </div>
    </div>

    <div class="grid">
      <div>
        <strong>Huésped Titular:</strong> ${reserva.clienteNombre}<br/>
        <strong>Correo:</strong> ${reserva.clienteCorreo}<br/>
        ${reserva.clienteTelefono ? `<strong>Teléfono:</strong> ${reserva.clienteTelefono}<br/>` : ''}
        <strong>Ubicación:</strong> ${reserva.comuna || ''}, ${reserva.region || ''}
      </div>
      <div style="text-align:right;">
        <strong>Medio de Pago:</strong> ${reserva.metodoPago || 'WEBPAY'}<br/>
        ${reserva.codigoAutorizacion ? `<strong>Cód. Autorización:</strong> ${reserva.codigoAutorizacion}<br/>` : ''}
        ${reserva.ultimosDigitosTarjeta ? `<strong>Tarjeta:</strong> •••• ${reserva.ultimosDigitosTarjeta}<br/>` : ''}
        <strong>Check-in:</strong> 15:00 hrs · <strong>Check-out:</strong> 12:00 hrs
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th>Experiencia</th>
          <th>Check-in</th>
          <th>Check-out</th>
          <th>Noches</th>
          <th>Valor Noche</th>
          <th>Subtotal</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>${reserva.nombreExperiencia}</strong><br/><small>Tarifa 2 personas</small></td>
          <td>${reserva.checkIn}</td>
          <td>${reserva.checkOut}</td>
          <td>${reserva.noches}</td>
          <td>$${(reserva.precioNoche || 0).toLocaleString('es-CL')}</td>
          <td><strong>$${(reserva.total || 0).toLocaleString('es-CL')}</strong></td>
        </tr>
      </tbody>
    </table>

    <div class="total">Total Pagado: $${(reserva.total || 0).toLocaleString('es-CL')}</div>

    <div class="notas">
      <strong>Información importante para su estadía:</strong><br/>
      • Presente este comprobante (impreso o digital) al momento de su ingreso en recepción.<br/>
      • Horario de ingreso (Check-in) desde las 15:00 hrs · Salida (Check-out) hasta las 12:00 hrs.
    </div>
  </div>
  <script>
    window.onload = function() { window.focus(); window.print(); };
  </script>
</body>
</html>`;

  const ventana = window.open('', '_blank', 'width=850,height=780');
  if (ventana) {
    ventana.document.open();
    ventana.document.write(html);
    ventana.document.close();
  }
}
