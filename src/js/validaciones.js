import { limpiarTexto } from './utils.js';

function limpiarErrores(campos) {
  campos.forEach((campo) => {
    const input = document.getElementById(campo.input);
    const error = document.getElementById(campo.error);
    if (input) input.classList.remove('is-invalid');
    if (error) error.textContent = '';
  });
}

function marcarError(inputId, errorId, mensaje) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input) input.classList.add('is-invalid');
  if (error) error.textContent = mensaje;
}

export function validarVisitante(data) {
  const campos = [
    { input: 'nombre', error: 'errorNombre' },
    { input: 'correo', error: 'errorCorreo' },
    { input: 'telefono', error: 'errorTelefono' },
    { input: 'interes', error: 'errorInteres' },
    { input: 'comentario', error: 'errorComentario' }
  ];
  limpiarErrores(campos);

  const errores = [];
  if (limpiarTexto(data.nombre).length < 3) {
    errores.push('El nombre debe tener al menos 3 caracteres.');
    marcarError('nombre', 'errorNombre', 'Escribe un nombre mas completo.');
  }

  const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(limpiarTexto(data.correo));
  if (!correoValido) {
    errores.push('El correo no tiene un formato valido.');
    marcarError('correo', 'errorCorreo', 'Escribe un correo valido.');
  }

  const telefono = limpiarTexto(data.telefono).replace(/\D/g, '');
  if (!/^\d{10}$/.test(telefono)) {
    errores.push('El telefono debe tener exactamente 10 digitos.');
    marcarError('telefono', 'errorTelefono', 'Escribe exactamente 10 digitos numericos. Ejemplo: 3001234567');
  }

  if (!limpiarTexto(data.interes)) {
    errores.push('Debes seleccionar un interes.');
    marcarError('interes', 'errorInteres', 'Selecciona una opcion.');
  }

  if (limpiarTexto(data.comentario).length < 10) {
    errores.push('El comentario debe tener al menos 10 caracteres.');
    marcarError('comentario', 'errorComentario', 'Explica mejor el interes del visitante.');
  }

  return { ok: errores.length === 0, errores };
}

export function validarTextoObligatorio(valor, minimo = 4) {
  return limpiarTexto(valor).length >= minimo;
}
