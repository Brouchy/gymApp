import './generar-tabla-miembros.css'
import estado from '../../store/estado';
import { mostrarModal } from '../generar-modal-miembro/generar-modal-mimbro';

export const generarTabla = (element) => {
    element.innerHTML='';
    const miembros = estado.obtenerMiembros();
    console.log(miembros);
    // Crear tabla siempre que se renderice
    const tabla = document.createElement('table');
    tabla.classList.add('tabla-miembros');

    const tablaHeaders = document.createElement('thead');
    tablaHeaders.innerHTML = `
        <tr>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Direccion</th>
            <th>Telefono</th>
            <th>Fecha de nacimiento</th>
            <th>email</th>
            <th>Entrenador</th>
            <th>Tipo</th>
            <th>Foto</th>
            <th>Acciones</th>
        </tr>
    `;

    const tablaBody = document.createElement('tbody');

    //TODO: fijate el tipo de mimebro
    miembros.forEach((miembro) => {
        tablaBody.innerHTML += `
        <tr>
             <td data-label="Nombre">${miembro.nombre}</td>
             <td data-label="Apellido">${miembro.apellido}</td>
             <td data-label="Dirección">${miembro.direccion}</td>
             <td data-label="Telefono">${miembro.telefono}</td>
             <td data-label="Fecha de nacimiento">${miembro.fechaNacimiento}</td>
              <td data-label="Email">${miembro.email}</td>
             <td data-label="Entrenador">${miembro.entrenador?.nombre || ''}</td>
             <td data-label="Tipo">${miembro.tipoDeMiembro?.descripcion || ''}</td>
             <td data-label="Foto"><img src="${miembro.foto}" class="img-miembro" width="50"></td>
             <td data-label="Acciones">
                 <a href="#/" class="btn-editar" data-id="${miembro.miembroId}">Editar</a>
                 <a href="#/" class="btn-eliminar" data-id="${miembro.miembroId}">Eliminar</a>
             </td>
        </tr>
        `;
    });

    tabla.append(tablaHeaders, tablaBody);
    element.append(tabla);


    const  miembroSelectTabla=(event)=>{
        const element= event.target.closest('.btn-editar');
        event.preventDefault();
        if(!element)return;
        const id=element.getAttribute('data-id');
        mostrarModal(id);
        
    }
    tabla.addEventListener('click',miembroSelectTabla)
};



// let tabla;
// const crearTabla= ()=>{
//     const tabla=document.createElement('table');
//      tabla.classList.add('tabla-miembros');
//     const tablaHeaders= document.createElement('thead');
//     tablaHeaders.innerHTML=`
        
//     <tr>
//         <th>#ID</th>
//         <th>Nombre</th>
//         <th>Direccion</th>
//         <th>DNI</th>
//         <th>Telefono</th>
//         <th>Fecha de nacimiento</th>
//         <th>Entrenador</th>
//         <th>Tipo</th>
//         <th>Foto</th>
//     </tr>
//     `
//     const tablaBody=document.createElement('tbody');
//     tabla.append(tablaHeaders,tablaBody);
//     return tabla;
// }

// export const generarTabla=(element)=>{
//     const miembros= estado.obtenerMiembros();

//     if(!tabla){
//         tabla= crearTabla();
//         element.append(tabla);
//         //TODO: LISTENERS A LA TABLA
//     }

//     let tablaHTML='';
//     miembros.forEach(miembro=>{
//         tablaHTML+=`
//         <tr>
//              <td data-label="#ID">${miembro.idMiembro}</td>
//              <td data-label="Nombre">${miembro.nombre}</td>
//              <td data-label="Dirección">${miembro.direccion}</td>
//              <td data-label="DNI">${miembro.dni}</td>
//              <td data-label="Telefono">${miembro.telefono}</td>
//               <td data-label="Fecha de nacimiento">${miembro.fechaNacimiento}</td>
//              <td data-label="Entrenador">${miembro.entrenador.nombre}</td>
//              <td data-label="Tipo">${miembro.tipoMiembro.descripcion}</td>
//              <td data-label="Foto"><img src="${miembro.foto}" class="img-miembro" width="50"></td>     
//              <td>
//                 <a href="#/ data-id="${miembro.id}">Editar</a>
//                 |
//                 <a href="#/" data-id="${miembro.id}">Eliminar</a>
//              </td>
//         </tr>

//         `
//     }) ;
//     tabla.querySelector('tbody').innerHTML=tablaHTML;


// }
