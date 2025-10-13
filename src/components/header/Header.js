import './header.css'
export const Header = () => {
  const header = document.createElement('header');
  header.classList.add('header');

  header.innerHTML = `
    <nav class="nav">
      <a href="#home" class="nav-link">Inicio</a>
      <a href="#miembros" class="nav-link">Miembros</a>
      <a href="#entrenadores" class="nav-link">Entrenadores</a>
    </nav>
  `;

  return header;
};