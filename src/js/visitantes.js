import { ENDPOINTS } from './config.js';
import { crearDato, eliminarDato, obtenerDatos } from './api.js';
import { confirmarAccion, escaparHtml, fechaActualISO, generarId, limpiarTexto, mostrarError, mostrarExito } from './utils.js';
import { validarVisitante } from './validaciones.js';
import { actualizarDashboard } from './dashboard.js';
import { actualizarResumenInforme } from './informePdf.js';

export async function cargarVisitantes() {
  const tabla = document.getElementById('tablaVisitantes');
  if (!tabla) return [];

  try {
    const visitantes = await obtenerDatos(ENDPOINTS.visitantes);
    tabla.innerHTML = visitantes
      .map((visitante) => `
        <tr>
          <td>
            <strong>${escaparHtml(visitante.nombre)}</strong><br>
            <span class="text-muted small">${escaparHtml(visitante.telefono)}</span>
          </td>
          <td><span class="badge text-bg-success">${escaparHtml(visitante.interes)}</span></td>
          <td>${escaparHtml(visitante.correo)}</td>
          <td class="text-end">
            <button class="btn btn-sm btn-outline-danger" data-eliminar-visitante="${visitante.id}">
              <i class="bi bi-trash"></i>
            </button>
          </td>
        </tr>
      `)
      .join('');

    tabla.querySelectorAll('[data-eliminar-visitante]').forEach((boton) => {
      boton.addEventListener('click', async () => {
        const id = boton.getAttribute('data-eliminar-visitante');
        await eliminarVisitante(id);
      });
    });

    return visitantes;
  } catch (error) {
    tabla.innerHTML = `<tr><td colspan="4" class="text-danger">No se pudieron cargar registros. Verifica que JSON Server este activo.</td></tr>`;
    console.error(error);
    return [];
  }
}

async function eliminarVisitante(id) {
  const confirmado = await confirmarAccion(
    `Vas a eliminar este visitante de forma permanente. Esta accion no se puede deshacer. ¿Deseas continuar?`
  );
  if (!confirmado) return;

  try {
    await eliminarDato(ENDPOINTS.visitantes, id);
    await cargarVisitantes();
    await actualizarDashboard();
    await actualizarResumenInforme();
    await mostrarExito('Visitante eliminado correctamente.');
  } catch (error) {
    console.error(error);
    await mostrarError('No se pudo eliminar el visitante. Revisa JSON Server.');
  }
}

export function inicializarFormularioVisitantes() {
  const form = document.getElementById('formVisitante');
  const btnRecargar = document.getElementById('btnRecargarVisitantes');

  if (btnRecargar) {
    btnRecargar.addEventListener('click', async () => {
      await cargarVisitantes();
      await actualizarDashboard();
    });
  }

  if (!form) return;

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const data = {
      id: generarId('v'),
      nombre: limpiarTexto(document.getElementById('nombre')?.value),
      correo: limpiarTexto(document.getElementById('correo')?.value),
      telefono: limpiarTexto(document.getElementById('telefono')?.value),
      interes: limpiarTexto(document.getElementById('interes')?.value),
      comentario: limpiarTexto(document.getElementById('comentario')?.value),
      creadoEn: fechaActualISO()
    };

    const validacion = validarVisitante(data);
    if (!validacion.ok) {
      await mostrarError('Hay datos incompletos o incorrectos. Corrige el formulario antes de guardar.');
      return;
    }

    try {
      await crearDato(ENDPOINTS.visitantes, data);
      form.reset();
      await cargarVisitantes();
      await actualizarDashboard();
      await actualizarResumenInforme();
      await mostrarExito('Visitante guardado en JSON Server. Toma evidencia si esta es una prueba final.');
    } catch (error) {
      console.error(error);
      await mostrarError('No se pudo guardar. Verifica que JSON Server este ejecutandose.');
    }
  });
}
