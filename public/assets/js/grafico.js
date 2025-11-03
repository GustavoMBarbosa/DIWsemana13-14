const API_URL = "http://localhost:3000";

async function carregarGraficos() {
  const obrasRes = await fetch(`${API_URL}/obras`);
  const obras = await obrasRes.json();

  const autoresRes = await fetch(`${API_URL}/autores`);
  const autores = await autoresRes.json();

  // ===== Gráfico 1: Obras por Categoria =====
  const categorias = [...new Set(obras.map(o => o.categoria))];
  const contagemCategorias = categorias.map(cat => obras.filter(o => o.categoria === cat).length);

  new Chart(document.getElementById("graficoCategorias"), {
    type: "bar",
    data: {
      labels: categorias,
      datasets: [{
        label: "Quantidade de Obras",
        data: contagemCategorias,
        backgroundColor: "rgba(54, 162, 235, 0.6)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: { beginAtZero: true, ticks: { precision: 0 } }
      }
    }
  });

  // ===== Gráfico 2: Obras por Autor =====
  const nomesAutores = autores.map(a => a.nome);
  const contagemAutores = autores.map(a => obras.filter(o => o.autorId === a.id).length);

  new Chart(document.getElementById("graficoAutores"), {
    type: "pie",
    data: {
      labels: nomesAutores,
      datasets: [{
        label: "Obras por Autor",
        data: contagemAutores,
        backgroundColor: [
          "rgba(255, 99, 132, 0.6)",
          "rgba(75, 192, 192, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(153, 102, 255, 0.6)"
        ]
      }]
    }
  });
}

document.addEventListener("DOMContentLoaded", carregarGraficos);
