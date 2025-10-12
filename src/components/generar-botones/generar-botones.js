import estado from '../../store/estado';
import { generarTabla } from '../generar-tabla-miembros/generar-tabla-miembros';
import './generar-botones.css';


export const generarBotones = ( botonesDiv, tablaDiv ) => {
    const botonSiguiente = document.createElement('button');
    botonSiguiente.innerText = 'Siguiente >';

    const botonAnterior = document.createElement('button');
    botonAnterior.innerText = '< Anterior';

    const paginaActualLabel = document.createElement('span');
    paginaActualLabel.id = 'current-page'
    paginaActualLabel.innerText = estado.obtenerpaginaActualMiembros();

    botonesDiv.append(botonAnterior, paginaActualLabel, botonSiguiente);

    botonSiguiente.addEventListener('click', async () => {
        await estado.siguientePagina('miembros');
        paginaActualLabel.innerText = estado.obtenerpaginaActualMiembros();
        generarTabla(tablaDiv); // actualizar solo la tabla
    });

    botonAnterior.addEventListener('click', async () => {
        await estado.anteriorPagina('miembros');
        paginaActualLabel.innerText = estado.obtenerpaginaActualMiembros();
        generarTabla(tablaDiv); // actualizar solo la tabla
    });
};
