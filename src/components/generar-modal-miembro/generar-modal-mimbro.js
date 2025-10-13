import modalHtml from './generar-modal-miembro.html?raw';
import './generar-modal-miembro.css'
import estado from '../../store/estado';



let modal, form;

export const mostrarModal = () => {
  form.reset(); 
  modal?.classList.remove('hide-modal');
};

export const ocultarModal = () => {
  modal?.classList.add('hide-modal');
};

export const generarModal = (element) => {
  modal = document.createElement('div');
  modal.innerHTML = modalHtml;
  modal.classList.add('modal-container', 'hide-modal');

  form = modal.querySelector('#form-miembro');

  //  Llenar selects dinámicamente
  const llenarSelects = () => {
    const selectEntrenador = form.querySelector('#entrenador');
    const selectTipo = form.querySelector('#tipoDeMiembro');

    // Limpiar opciones
    selectEntrenador.innerHTML = '<option value="">Seleccionar entrenador</option>';
    selectTipo.innerHTML = '<option value="">Seleccionar tipo</option>';

    // Agregar entrenadores
    estado.entrenadores().forEach(ent => {
      const option = document.createElement('option');
      option.value = ent.entrenadorId; // 👈 asegurate de usar el nombre correcto
      option.textContent = ent.nombre;
      selectEntrenador.appendChild(option);
    });

    // Agregar tipos de miembro
    estado.tiposDeMiembro().forEach(tipo => {
      const option = document.createElement('option');
      option.value = tipo.tipoDeMiembroId; // 👈 igual acá, depende del nombre en tu JSON
      option.textContent = tipo.descripcion;
      selectTipo.appendChild(option);
    });
  };

  // Llenar los selects al generar el modal
  llenarSelects();

  modal.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal-container')) ocultarModal();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    // (más adelante vas a convertir esto en objeto para hacer el POST)
    console.log('Datos del formulario:', Object.fromEntries(formData.entries()));

    ocultarModal();
  });

  form.addEventListener('remove', () => {
    ocultarModal();
  });

  element.append(modal);
};





// import modalHtml from './generar-modal-miembro.html?raw';
// import './generar-modal-miembro.css'
// let modal,form;

// //TODO: Cargar usuario por id
// export const mostrarModal=()=>{
//     modal?.classList.remove('hide-modal');
// }
// export const ocultarModal=()=>{
//     modal?.classList.add('hide-modal');
// }
// export const generarModal=(element)=>{
//     modal=document.createElement('div');
//     modal.innerHTML=modalHtml;
//     modal.classList.add('modal-container','hide-modal');
//     form=modal.querySelector('#form-miembro');
//     modal.addEventListener('click',(event)=>{
//         if(event.target.className !=='modal-container') return;
//         ocultarModal();
//     });

//     form.addEventListener('submit',(event)=>{
//         event.preventDefault();
//        const formData= new FormData();


       
//     })
//     form.addEventListener('remove',()=>{
//         ocultarModal();
//     })

//      element.append(modal); 
// }



    //    const miembroData={};
    //    for(const [key,value] of formData){
    //      if(key)
    //    }