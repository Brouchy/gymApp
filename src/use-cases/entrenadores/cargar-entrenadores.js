import { modeloDeEntrenador } from "../../mappers/localhost-entrenador.maper";

export const cargarEntrenadores = async () => {
  const resMiembros = await fetch(`${import.meta.env.VITE_BASE_URL}/Entrenadores`);
  const miembrosData = await resMiembros.json();

  const miembros = miembrosData.map(modeloDeEntrenador); // ya es un array de Miembro
  return miembros; // <-- retornamos el array completo
};
