import { AboutPage } from "../pages/AboutPage.js";
import { HomePage } from "../pages/HomePage.js";
import { PaginaDeMiembros } from "../pages/paginaDeMiembros.js";

export const Router = async () => {
  const hash = location.hash;
  const section = document.getElementById('section');
  section.innerHTML = '';

  let pageElement;

  switch (hash) {
    case '#home':
    case '':
      pageElement = await HomePage();
      break;
    case '#miembros':
      pageElement = await PaginaDeMiembros ();
      break;
    case '#entrenadores':
      pageElement = await AboutPage();
      break;
    default:
      pageElement = document.createElement('div');
      pageElement.innerHTML = '<h2>Página no encontrada</h2>';
      break;
  }

  section.appendChild(pageElement);
};


















// export const Router = async () => {
//   const hash = location.hash;
//   const section = document.getElementById('section');
//   section.innerHTML = '';

//   let pageElement;

//   switch (hash) {
//     case '#home':
//     case '':
//       pageElement = await HomePage(); // si HomePage es async
//       break;
//     case '#users':
//       pageElement = await UsersPage(); // 🔹 usamos init() y await
//       break;
//     case '#about':
//       pageElement = await AboutPage(); // si AboutPage es async
//       break;
//     default:
//       pageElement = document.createElement('div');
//       pageElement.innerHTML = '<h2>Página no encontrada</h2>';
//       break;
//   }

//   section.appendChild(pageElement);
// };






















// export const Router = () => {
//     const hash = location.hash;
    
//     switch (hash) {
//         case '#home':
//         case '':
//             document.getElementById('section').innerHTML = '';
//             document.getElementById('section').appendChild(HomePage());
//             break;
//         case '#users':
//             document.getElementById('section').innerHTML = '';
//             document.getElementById('section').appendChild(UsersPage());
//             break;
//         case '#about':
//             document.getElementById('section').innerHTML = '';
//             document.getElementById('section').appendChild(AboutPage());
//             break;
//         default:
//             document.getElementById('section').innerHTML = '<h2>Página no encontrada</h2>';
//             break;
//     }
// };
