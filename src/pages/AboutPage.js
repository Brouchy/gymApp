
export const AboutPage = () => {
  const div = document.createElement('div');
  div.classList.add('container-table');

  // Contenido principal (tabla)
  div.innerHTML = `
    <h2>Tabla de usuarios</h2>
    <table class="table" id="usersTable">
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">First</th>
          <th scope="col">Last</th>
          <th scope="col">Handle</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">1</th>
          <td>John</td>
          <td>Doe</td>
          <td class="table-active">@social</td>
        </tr>
        <tr>
          <th scope="row">2</th>
          <td>Jane</td>
          <td>Smith</td>
          <td>@jane</td>
        </tr>
      </tbody>
    </table>
  `;

  return div;
};
