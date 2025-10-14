import { Miembro } from "../../models/Miembro"

export const guardarMiembro =(dataMiembro)=>{
    const miembro= new Miembro(dataMiembro);
    //TODO: aqui falta mapper

    // if(user.id){
    //     throw 'no implementada la actualizacion'
    //     return;
    // }
    const actualizarMimebro=  crearMiembro(miembro);
    return actualizarMimebro;
}
    const crearMiembro=async (miembro)=>{
        const url=`${import.meta.env.VITE_BASE_URL}/Miembros`;
        const res= await fetch(url,{
            method:'POST',
            body:JSON.stringify(miembro),
            headers:{
                'Content-Type': 'application/json'
            }

        });
        const nuevoMiembro = await res.json();
        console.log({nuevoMiembro});
        return nuevoMiembro;
    }

