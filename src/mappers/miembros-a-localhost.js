

export const modeloMiembroAlLocalHost=(miembro)=>{
    const {
        tipoDeMiembroId,
        nombre,
        direccion,
        telefono,
        fechaNacimiento,
        foto,
        entrenadorId,
        email,
        eliminado
     } = miembro;



    return {
       tipoDeMiembroId,
        entrenadorId,
        nombre,
        direccion,
        telefono,
        fechaNacimiento,
        foto,
        entrenadorId,
        email,
        eliminado
    };
}