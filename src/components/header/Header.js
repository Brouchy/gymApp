import './header.css'

export const Header = () => {
  const header = document.createElement('header');
  header.classList.add('modern-header');

  header.innerHTML = `
    <div class="brand">
      <img src="/logo.svg" alt="Logo" class="brand-logo" />
      <span class="brand-name">Cuerpo Sano</span>
    </div>
    <nav class="nav">
      <a href="#home" class="nav-link active">Inicio</a>
      <a href="#miembros" class="nav-link">Miembros</a>
      <a href="#entrenadores" class="nav-link">Entrenadores</a>
      <a href="#pagos" class="nav-link">Pagos</a>
    </nav>
    <div class="user">
      <img src="/user.jpg" alt="Usuario" class="user-avatar" />
    </div>
  `;

  return header;
};
