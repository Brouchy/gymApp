import { TipoDeMiembro } from "../models/tipoDeMiembro";

export const modeloTipoDeMiembro = (localhostUser) => {
    const {
       descripcion,
       porcentajeDescuento

     } = localhostUser;



    return new TipoDeMiembro({
       descripcion,
       porcentajeDescuento
    });
};
