import modalHtml from './generar-modal-miembro.html?raw';
import './generar-modal-miembro.css'
let modal,form;

//TODO: Cargar usuario por id
export const mostrarModal=()=>{
    modal?.classList.remove('hide-modal');
}
export const ocultarModal=()=>{
    modal?.classList.add('hide-modal');
}
export const generarModal=(element)=>{
    modal=document.createElement('div');
    modal.innerHTML=modalHtml;
    modal.classList.add('modal-container','hide-modal');
    form=modal.querySelector('#form-miembro');
    modal.addEventListener('click',(event)=>{
        if(event.target.className !=='modal-container') return;
        ocultarModal();
    });

    form.addEventListener('submit',(event)=>{
        event.preventDefault();
        console.log("formulario enviado");
    })
    form.addEventListener('remove',()=>{
        ocultarModal();
    })

     element.append(modal); 
}