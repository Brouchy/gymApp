import estado from "./src/store/estado";



export const App = async (divRoot) => {
    divRoot.innerHTML = `<h1>Hola mundo</h1>`;

    // Esperamos a que se cargue la página
    await estado.siguientePagina('miembros');
    console.log(estado.obtenerMiembros());

}