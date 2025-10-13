import { cargarMiembrosPorPagina } from "../use-cases/miembros/cargar-miembros-por-pagina";

const estado = {
    miembros: {
        paginaActual: 0,
        items: []
    },
    entrenadores: {
        paginaActual: 0,
        items: []
    }
};

// ==========================
// Paginación miembros
// ==========================
const siguientePagina = async (tipo) => {
    const elemento = estado[tipo];
    let nuevaPagina = elemento.paginaActual + 1;

    let result ;
    switch (tipo) {
        case 'miembros':
            result = await cargarMiembrosPorPagina(nuevaPagina);
            break;
        case 'entrenadores':
            // Aquí deberías tener tu función equivalente a cargar entrenadores
            break;
        default:
            console.warn(`Tipo desconocido: ${tipo}`);
            return;
    }
    if (!result || result.length === 0) return; // Si no hay resultados, no avanzamos

    elemento.items = result;
    elemento.paginaActual = nuevaPagina;
};

const anteriorPagina = async (tipo) => {
    const elemento = estado[tipo];
    let nuevaPagina = elemento.paginaActual - 1;
    if (nuevaPagina < 1) return; // Evita páginas < 1

    let result = [];
    switch (tipo) {
        case 'miembros':
            result = await cargarMiembrosPorPagina(nuevaPagina);
            break;
        case 'entrenadores':
            // Aquí tu función de entrenadores
            break;
        default:
            console.warn(`Tipo desconocido: ${tipo}`);
            return;
    }

    elemento.items = result;
    elemento.paginaActual = nuevaPagina;
};


const actualizarFila = async()=>{
    throw new Error("Función no implementada");
}


const reacargarPagina=async()=>{
    throw new Error("Función no implementada");

}


export default {
    siguientePagina,
    anteriorPagina,
    actualizarFila,
    reacargarPagina,
    obtenerMiembros:()=>[...estado.miembros.items],
    obtenerpaginaActualMiembros:()=> estado.miembros.paginaActual
}