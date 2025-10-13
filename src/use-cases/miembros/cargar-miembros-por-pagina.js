

import { modeloDeMiembro } from "../../mappers/localhost-miembro.maper";

export const cargarMiembros = async () => {
  const resMiembros = await fetch(`${import.meta.env.VITE_BASE_URL}/Miembros`);
  const miembrosData = await resMiembros.json();

  const miembros = miembrosData.map(modeloDeMiembro); // ya es un array de Miembro
  console.log(miembros);
  return miembros; // <-- retornamos el array completo
};
