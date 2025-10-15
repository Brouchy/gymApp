import { modeloDeMiembro } from "../../mappers/localhost-miembro.maper";

export const obtenerMiembroPorId = async (id) => {
  const resMiembro = await fetch(`${import.meta.env.VITE_BASE_URL}/Miembros/${id}`);
  const miembrosData = await resMiembro.json();
  const miembro = modeloDeMiembro(miembrosData); // ya es un array de Miembro

  return miembro; // <-- retornamos el array completo
};
