const API_URL = "http://localhost:3000";

async function carregarGrafico() {
  try {
    const resAutores = await fetch(`${API_URL}/autores`);
    const autores = await resAutores.json();

    const resObras = await fetch(`${API_URL}/obras`);
    const obras = await resObras.json();

    // Conta quantas obras cada autor possui
    const dados = autores.map(autor => {
      const total = obras.filter(o => o.autorId === autor.id).length;
      return { nome: autor.nome, total };
    });

    const nomes = dados.map(d => d.nome);
    const totais = dados.map(d => d.total);

    const ctx = document.getElementById("graficoObras").getContext("2d");

    new Chart(ctx, {
      type: "bar",
      data: {
        labels: nomes,
        datasets: [{
          label: "Número de obras",
          data: totais,
          backgroundColor: "rgba(54, 162, 235, 0.6)",
          borderColor: "rgba(54, 162, 235, 1)",
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: "Distribuição de Obras por Autor"
          }
        },
        scales: {
          y: { beginAtZero: true }
        }
      }
    });
  } catch (error) {
    console.error("Erro ao gerar gráfico:", error);
  }
}

document.addEventListener("DOMContentLoaded", carregarGrafico);
