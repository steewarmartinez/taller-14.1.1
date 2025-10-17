document.getElementById("btnBuscar").addEventListener("click", () => {
  const valor = document.getElementById("inputBuscar").value.trim();
  if (!valor) return alert("Por favor, ingrese un término de búsqueda.");

  fetch(`https://images-api.nasa.gov/search?q=${valor}`)
    .then((Response) => Response.json())
    .then((data) => mostrarResultados(data))
    .catch((error) => console.error("Error", error));
});

function mostrarResultados(data) {
  const contenedor = document.getElementById("contenedor");
  contenedor.innerHTML = "";

  const resultados = data.collection.items;

  resultados.forEach((item) => {
    const { title, description, date_created } = item.data[0];
    const imageUrl = item.links
      ? item.links[0].href
      : "imagen-no-disponible.jng";

    const tarjeta = `
      <div class="col-md-4 mb-3">
        <div class="card h-100">
          <img src="${imageUrl}" class="card-img-top" alt="${title}">
          <div class="card-body">
            <h5 class="card-title">${title}</h5>
            <p class="card-text">${
              description || "Sin descripción disponible"
            }</p>
          </div>
          <div class="card-footer text-muted">
            Fecha: ${new Date(date_created).toLocaleDateString()}
          </div>
        </div>
      </div>
    `;

    contenedor.innerHTML += tarjeta;
  });
}
