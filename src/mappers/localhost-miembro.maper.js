import { Miembro } from "../models/Miembro";

export const localhostUserToModel = (localhostUser) => {
    const { idMiembro, nombre,dni=21231223, direccion, telefono, fechaNacimiento, foto,tipoMiembro,entrenador } = localhostUser;



    return new Miembro({
        id: idMiembro,
        nombre,
        direccion,
        dni,
        telefono,
        fechaNacimiento,
        foto,
        tipoMiembro,
        entrenador,
    });
};
