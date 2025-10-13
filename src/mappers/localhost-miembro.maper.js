import { Miembro } from "../models/Miembro";

export const modeloDeMiembro = (localhostUser) => {
    const {
        tipoDeMiembroId,
        nombre,
        direccion,
        telefono,
        fechaNacimiento,
        foto,
        tipoDeMiembro,
        entrenador,
        entrenadorId,
        email,
        eliminado

     } = localhostUser;



    return new Miembro({
       tipoDeMiembroId,
        entrenadorId,
        nombre,
        direccion,
        telefono,
        fechaNacimiento,
        foto,
        tipoDeMiembro,
        entrenador,
        entrenadorId,
        email,
        eliminado
    });
};
