import { modeloTipoDeMiembro } from "../../mappers/localhost-tipo-miembro.mapper";

modeloTipoDeMiembro
export const cargarTipoDeMiembro = async () => {
  const resMiembros = await fetch(`${import.meta.env.VITE_BASE_URL}/TiposDeMiembro`);
  const miembrosData = await resMiembros.json();

  const miembros = miembrosData.map(modeloTipoDeMiembro); // ya es un array de Miembro
  return miembros; // <-- retornamos el array completo
};
