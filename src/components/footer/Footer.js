import './footer.css';


export const Footer = () => {
  const footer = document.createElement('footer');
  footer.classList.add('footer');

  footer.innerHTML = `
    <div class="footer-container">
      <p>&copy; 2025 Mi Sitio Web. Todos los derechos reservados.</p>
      <ul class="footer-links">
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Servicios</a></li>
        <li><a href="#">Contacto</a></li>
        <li><a href="#">Política de privacidad</a></li>
      </ul>
    </div>
  `;

  return footer;
};
