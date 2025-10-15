import modalHtml from './generar-modal-miembro.html?raw';
import './generar-modal-miembro.css';
import estado from '../../store/estado';
import { obtenerMiembroPorId } from '../../use-cases/miembros/obtener-miembro-por-id';

let modal, form;
let cargarMiembro = {};

export const mostrarModal = async (id) => {
  modal?.classList.remove('hide-modal');
  cargarMiembro = {};

  if (!id) return;

  const miembro = await obtenerMiembroPorId(id);

  // Primero llenamos los selects, pasando los ids seleccionados
  llenarSelects(miembro.entrenadorId, miembro.tipoDeMiembroId);

  // Luego seteamos los valores del formulario
  setValorForm(miembro);
};

export const ocultarModal = () => {
  modal?.classList.add('hide-modal');
  form?.reset();
};

const setValorForm = (miembro) => {
  form.querySelector('[name="nombre"]').value = miembro.nombre;
  form.querySelector('[name="direccion"]').value = miembro.direccion;
  form.querySelector('[name="telefono"]').value = miembro.telefono;
  form.querySelector('[name="fechaNacimiento"]').value = miembro.fechaNacimiento.split('T')[0]; // si viene con hora
  form.querySelector('[name="email"]').value = miembro.email;

  // Guardamos el miembro actual
  cargarMiembro = miembro;
};

/**
 * 🔽 Llenar los selects dinámicamente
 * Si se pasa idEntrenadorSeleccionado o idTipoSeleccionado, los marca como seleccionados.
 */
const llenarSelects = (idEntrenadorSeleccionado = null, idTipoSeleccionado = null) => {
  const selectEntrenador = form.querySelector('#entrenador');
  const selectTipo = form.querySelector('#tipoDeMiembro');

  // Limpiar opciones
  selectEntrenador.innerHTML = '<option value="">Seleccionar entrenador</option>';
  selectTipo.innerHTML = '<option value="">Seleccionar tipo</option>';

  // Agregar entrenadores
  estado.entrenadores().forEach((entrenador) => {
    const option = document.createElement('option');
    option.value = entrenador.entrenadorId;
    option.textContent = entrenador.nombre;

    if (idEntrenadorSeleccionado && entrenador.entrenadorId === idEntrenadorSeleccionado) {
      option.selected = true;
    }

    selectEntrenador.appendChild(option);
  });

  // Agregar tipos de miembro
  estado.tiposDeMiembro().forEach((tipo) => {
    const option = document.createElement('option');
    option.value = tipo.tipoDeMiembroId;
    option.textContent = tipo.descripcion;

    if (idTipoSeleccionado && tipo.tipoDeMiembroId === idTipoSeleccionado) {
      option.selected = true;
    }

    selectTipo.appendChild(option);
  });
};

export const generarModal = (element, callback) => {
  modal = document.createElement('div');
  modal.innerHTML = modalHtml;
  modal.classList.add('modal-container', 'hide-modal');

  form = modal.querySelector('#form-miembro');

  // Llenar los selects inicialmente (para el alta)
  llenarSelects();

  modal.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal-container')) ocultarModal();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const miembroData = {
      ...cargarMiembro,
      nombre: formData.get('nombre'),
      direccion: formData.get('direccion'),
      telefono: formData.get('telefono'),
      fechaNacimiento: formData.get('fechaNacimiento'),
      email: formData.get('email'),
      tipoDeMiembroId: parseInt(formData.get('tipoDeMiembro')),
      entrenadorId: parseInt(formData.get('entrenador')),
      foto: '', // después podés manejar la imagen si querés
      eliminado: false,
    };

    await callback(miembroData);
    ocultarModal();
  });

  element.append(modal);
};

