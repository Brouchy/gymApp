import { Entrenador } from "../models/entrenador";


export const modeloDeEntrenador = (localhostUser) => {
    const {
       entrenadorId,
       nombre,
       telefono,
       email,
       certificacion,
       activo

     } = localhostUser;



    return new Entrenador({
       entrenadorId,
       nombre,
       telefono,
       email,
       certificacion,
       activo
    });
};
