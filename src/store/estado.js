import { cargarEntrenadores } from "../use-cases/entrenadores/cargar-entrenadores";
import { cargarMiembros } from "../use-cases/miembros/cargar-miembros-por-pagina";
import { cargarTipoDeMiembro } from "../use-cases/miembros/cargar-tipos-de-miembro";

cargarTipoDeMiembro

const estado = {
    miembros: {
        paginaActual: 0,
        todos: [],
        items: []
    },
        entrenadores: {
        paginaActual: 0,
        todos: [],
        items: []
    },
       tiposDeMiembro: {
        paginaActual: 0,
        todos: [],
        items: []
    }
};

const initMiembros = async () => {
    const todos = await cargarMiembros();
    estado.miembros.todos = todos.filter(miembro => !miembro.eliminado);
    actualizarPagina(1);
    estado.entrenadores.todos=await cargarEntrenadores();
    estado.tiposDeMiembro.todos=await cargarTipoDeMiembro();

};

const actualizarPagina = (pagina) => {
    const itemsPorPagina = 10;
    const start = (pagina - 1) * itemsPorPagina;
    const end = start + itemsPorPagina;
    estado.miembros.items = estado.miembros.todos.slice(start, end);
    estado.miembros.paginaActual = pagina;
};

const siguientePagina = () => {
    const ultimaPagina = Math.ceil(estado.miembros.todos.length / 10);
    if (estado.miembros.paginaActual >= ultimaPagina) return;
    actualizarPagina(estado.miembros.paginaActual + 1);
};

const anteriorPagina = () => {
    if (estado.miembros.paginaActual <= 1) return;
    actualizarPagina(estado.miembros.paginaActual - 1);
};

const elementoActualizado=(Dataelement)=>{
    throw Error ('no implmeneted');
}

export default {
    initMiembros,
    siguientePagina,
    anteriorPagina,
    obtenerMiembros: () => [...estado.miembros.items],
    obtenerpaginaActualMiembros: () => estado.miembros.paginaActual,
    miembros: estado.miembros, // para generarBotones
    entrenadores:()=>[...estado.entrenadores.todos],
    elementoActualizado,
    tiposDeMiembro:()=>[...estado.tiposDeMiembro.todos]
};
