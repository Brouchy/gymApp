import { cargarMiembrosPorPagina } from "../use-cases/miembros/cargar-miembros-por-pagina";


//secor donde se mantiene la informacion para usar en la app

const estado={
    miembros:{
        paginaActual:0,
        items:[]
    },
    entrenadores:{
        paginaActual:0,
        items:[]
    }
}

//Metodos para la paginacion

const siguientePagina=async(tipo)=>{
     const elemento= estado[tipo];
     let result;
     switch(tipo){
        case 'miembros':
            result=await cargarMiembrosPorPagina(elemento.paginaActual+1);
        break;
        case 'entrenadores':
             result=await entrenadoresPorPagina(elemento.paginaActual+1);
        break;
        default:
            console.warn(`Tipo desconocido: ${tipo}`);
        return;

     }
     if(result.length===0) return;
     elemento.items=result;
     elemento.paginaActual+=1;
}


const anteriosPagina=async(tipo)=>{
    const elemento= estado[tipo];
     let result;
     switch(tipo){
        case 'miembros':
            result=await miembrosPorPagina(elemento.paginaActual-1);
        break;
        case 'entrenadores':
             result=await entrenadoresPorPagina(elemento.paginaActual-1);
        break;
        default:
            console.warn(`Tipo desconocido: ${tipo}`);
        return;

     }
     elemento.items=result;
     elemento.paginaActual-=1;
}


const actualizarFila = async()=>{
    throw new Error("Función no implementada");
}


const reacargarPagina=async()=>{
    throw new Error("Función no implementada");

}


export default {
    siguientePagina,
    anteriosPagina,
    actualizarFila,
    reacargarPagina,
    obtenerMiembros:()=>[...estado.miembros.items],
    obtenerpaginaActual:()=> estado.miembros.paginaActual
}