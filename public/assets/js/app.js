// URL base da API JSON Server
const API_URL = "http://localhost:3000";

// -------------------------
// 1. Carregar obras na home
// -------------------------
async function carregarObras() {
  try {
    const res = await fetch(`${API_URL}/obras`);
    const obras = await res.json();

    const resAutores = await fetch(`${API_URL}/autores`);
    const autores = await resAutores.json();

    const container = document.getElementById("publications-row");
    if (!container) return;

    container.innerHTML = obras
      .map((obra) => {
        const autor = autores.find(a => Number(a.id) === Number(obra.autorId));
        return `
        <div class="col-md-6 col-lg-4">
          <div class="card h-100 shadow-sm">
            <a href="detalhes.html?id=${obra.id}">
              <img src="${obra.imagem}" class="card-img-top" alt="${obra.titulo}">
            </a>
            <div class="card-body">
              <h5 class="card-title">
                <a href="detalhes.html?id=${obra.id}" class="text-decoration-none text-dark">${obra.titulo}</a>
              </h5>
              <p class="card-text">${obra.descricao}</p>
              <p class="text-muted small mb-0">
                Por: <a href="detalhes.html?autorId=${autor?.id}" class="text-decoration-none">${autor?.nome || "Autor desconhecido"}</a>
              </p>
            </div>
          </div>
        </div>`;
      })
      .join("");
  } catch (error) {
    console.error("Erro ao carregar obras:", error);
  }
}



// -------------------------
// 2. Carregar detalhes
// -------------------------
async function carregarDetalhes() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id"); // id da obra
  const autorId = params.get("autorId"); // id do autor
  const container = document.getElementById("detail-root");

  try {
    // Caso seja uma página de autor
    if (autorId) {
      const res = await fetch(`${API_URL}/autores/${autorId}`);
      if (!res.ok) throw new Error("Autor não encontrado");
      const autor = await res.json();

      const obrasRes = await fetch(`${API_URL}/obras?autorId=${autor.id}`);
      const obrasAutor = await obrasRes.json();

      container.innerHTML = `
        <section class="text-center">
          <img src="${autor.foto}" alt="${autor.nome}" class="rounded-circle mb-3" width="160" height="160">
          <h2>${autor.nome}</h2>
          <p class="text-muted">${autor.bio}</p>
          <hr>
          <h4 class="mt-4">Obras de ${autor.nome}</h4>
          <div class="row g-4 mt-3">
            ${obrasAutor.map(obra => `
              <div class="col-md-4">
                <div class="card h-100 shadow-sm">
                  <a href="detalhes.html?id=${obra.id}">
                    <img src="${obra.imagem}" class="card-img-top" alt="${obra.titulo}">
                  </a>
                  <div class="card-body">
                    <h5>${obra.titulo}</h5>
                    <p class="small text-muted">${obra.categoria}</p>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      `;
      return;
    }

    // Caso seja uma página de obra
    if (id) {
      const resObra = await fetch(`${API_URL}/obras/${id}`);
      if (!resObra.ok) throw new Error("Obra não encontrada");
      const obra = await resObra.json();

      const resAutor = await fetch(`${API_URL}/autores/${obra.autorId}`);
      const autor = resAutor.ok ? await resAutor.json() : { nome: "Autor desconhecido", bio: "", foto: "https://via.placeholder.com/80", id: 0 };

      container.innerHTML = `
        <article class="card shadow-sm">
          <img src="${obra.imagem}" class="card-img-top" alt="${obra.titulo}">
          <div class="card-body">
            <h2>${obra.titulo}</h2>
            <p class="text-muted">Categoria: ${obra.categoria} | Data: ${new Date(obra.data).toLocaleDateString("pt-BR")}</p>
            <p>${obra.conteudo}</p>
            <hr>
            <div class="d-flex align-items-center mt-4">
              <img src="${autor.foto}" alt="${autor.nome}" class="rounded-circle me-3" width="80" height="80">
              <div>
                <h5><a href="detalhes.html?autorId=${autor.id}" class="text-decoration-none">${autor.nome}</a></h5>
                <p class="text-muted small mb-0">${autor.bio}</p>
              </div>
            </div>
          </div>
        </article>
      `;
    }
  } catch (error) {
    console.error(error);
    container.innerHTML = "<p class='text-danger'>Não foi possível carregar os detalhes.</p>";
  }
}


// Detecta qual página está sendo carregada
document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;

  if (path.endsWith("index.html") || path === "/" || path === "/index") {
    carregarObras();
  } else if (path.endsWith("detalhes.html")) {
    carregarDetalhes();
  }
});

