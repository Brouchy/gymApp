import './botonAgregar.css'

export const botonAgregar=(element,callback)=>{
    const agregarMiembro=document.createElement('button');
    agregarMiembro.innerHTML=`

    +
    `;
    agregarMiembro.classList.add('boton-agregar-miembro');
    element.append(agregarMiembro);

    //TODO:no implementado
    agregarMiembro.addEventListener('click',()=>
    {
        if(!callback) return;
        callback();
    })

}