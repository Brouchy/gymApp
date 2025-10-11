export const HomePage = () => {
  const div = document.createElement('div');
  div.innerHTML = `
    <h1>Bienvenido a la página de inicio</h1>
    <p>Esta es la página principal de tu SPA.</p>
  `;
  return div;
};