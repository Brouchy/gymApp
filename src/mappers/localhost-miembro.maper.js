import { Miembro } from "../models/Miembro";

export const modeloDeMiembro = (localhostUser) => {
    const {
        id=null,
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
        miembroId:id,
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
