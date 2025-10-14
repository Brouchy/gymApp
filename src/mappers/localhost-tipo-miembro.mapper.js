import { TipoDeMiembro } from "../models/tipoDeMiembro";

export const modeloTipoDeMiembro = (localhostUser) => {
    const {
      tipoDeMiembroId,
       descripcion,
       porcentajeDescuento

     } = localhostUser;



    return new TipoDeMiembro({
       tipoDeMiembroId,
       descripcion,
       porcentajeDescuento
    });
};
