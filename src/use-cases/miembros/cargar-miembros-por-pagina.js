import { localhostUserToModel } from "../../mappers/localhost-miembro.maper";

export const cargarMiembrosPorPagina = async (pagina = 1) => {

   const resMiembros=  await fetch(`${import.meta.env.VITE_BASE_URL}/miembros?_page=${pagina}`)
   const resTipos= await fetch(`${import.meta.env.VITE_BASE_URL}/tiposDeMiembro`)
   const resEntrenadores=await fetch(`${import.meta.env.VITE_BASE_URL}/entrenadores`)

   const  miembrosData= await resMiembros.json();
   const tiposDeMiembro= await resTipos.json();
   const  entrenadores= await resEntrenadores.json();


     // Si el backend no devuelve nada o la página pedida es mayor a la última, devolvemos array vacío
  if (!miembrosData?.data || pagina > miembrosData.pages) {
    return [];
  }

  // También controlamos si la API devuelve la misma página aunque le pidamos otra
  if (miembrosData.pages && pagina > miembrosData.pages) {
    return [];
  }

     //  Armamos cada miembro con sus objetos completos de tipo y entrenador
  const miembros = miembrosData.data.map(miembro => {
    const tipoMiembro = tiposDeMiembro.find(tipo => tipo.idTipoMiembro === miembro.idTipoMiembro);
    const entrenador = entrenadores.find(entrenador => entrenador.idEntrenador === miembro.idEntrenador);

    // Creamos un nuevo objeto que ya incluye los objetos completos
    const miembroCompleto = {
      ...miembro,
      tipoMiembro,
      entrenador
    };

    return localhostUserToModel(miembroCompleto);
  });

 return miembros; 
};
