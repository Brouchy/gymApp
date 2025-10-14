import { botonAgregar } from "../components/botonAgregar/botonAgregar";
import { generarBotones } from "../components/generar-botones/generar-botones";
import { generarModal, mostrarModal } from "../components/generar-modal-miembro/generar-modal-mimbro";
import { generarTabla } from "../components/generar-tabla-miembros/generar-tabla-miembros";
import estado from "../store/estado";
import { guardarMiembro } from "../use-cases/miembros/guardar-miembros";
import './paginaDeMiembros.css'


export const PaginaDeMiembros = async () => {



  const divMiembros = document.createElement('div');
  divMiembros.className = "pagina-miembros";

  const tablaDiv = document.createElement('div');
  tablaDiv.className = "tabla-contenedor";

  const botonesDiv = document.createElement('div');
  botonesDiv.className = "botones-paginacion";

  if (estado.obtenerMiembros().length === 0) {
     await estado.initMiembros('miembros');
  }
  generarTabla(tablaDiv);
  generarBotones(botonesDiv, tablaDiv); // pasar tablaDiv para actualizar la tabla
  divMiembros.append(tablaDiv,botonesDiv);
  generarModal(divMiembros,async(dataMimebro)=>{
    const miembro= await guardarMiembro(dataMimebro);
    estado.elementoActualizado(miembro);
    generarTabla();
  });
  botonAgregar(divMiembros,mostrarModal);


  return divMiembros;
};