
import estado from '../../store/estado';
import { generarTabla } from '../generar-tabla-miembros/generar-tabla-miembros';
import './generar-botones.css';

export const generarBotones = (botonesDiv, tablaDiv) => {
    const botonSiguiente = document.createElement('button');
    botonSiguiente.innerText = 'Siguiente >';

    const botonAnterior = document.createElement('button');
    botonAnterior.innerText = '< Anterior';

    const paginaActualLabel = document.createElement('span');
    paginaActualLabel.id = 'current-page';
    paginaActualLabel.innerText = estado.obtenerpaginaActualMiembros();

    botonesDiv.append(botonAnterior, paginaActualLabel, botonSiguiente);

    const actualizarBotones = () => {
        const ultimaPagina = Math.ceil(estado.miembros.todos.length / 10);
        botonAnterior.disabled = estado.obtenerpaginaActualMiembros() <= 1;
        botonSiguiente.disabled = estado.obtenerpaginaActualMiembros() >= ultimaPagina;
        paginaActualLabel.innerText = estado.obtenerpaginaActualMiembros();
    };

    botonSiguiente.addEventListener('click', () => {
        estado.siguientePagina();
        generarTabla(tablaDiv);
        actualizarBotones();
    });

    botonAnterior.addEventListener('click', () => {
        estado.anteriorPagina();
        generarTabla(tablaDiv);
        actualizarBotones();
    });

    actualizarBotones();
};
