const noticias = [
  {
    titulo: "Lançamento do Portal ConectaEdu",
    texto:
      "A escola inicia a implementação do portal para centralizar notícias, comunicados e eventos institucionais."
  },
  {
    titulo: "Projetos Acadêmicos em Destaque",
    texto:
      "Estudantes apresentam pesquisas e soluções tecnológicas desenvolvidas no Curso Técnico em Informática."
  },
  {
    titulo: "Integração entre Escola e Comunidade",
    texto:
      "O portal amplia o acesso às informações por estudantes, professores, gestores, pais e responsáveis."
  }
];

const lista = document.getElementById("listaNoticias");

noticias.forEach((noticia) => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <i class="fas fa-newspaper card-icon"></i>
    <h3>${noticia.titulo}</h3>
    <p>${noticia.texto}</p>
  `;

  lista.appendChild(card);
});

document.getElementById("totalNoticias").textContent = noticias.length;

document.getElementById("btnProjeto").addEventListener("click", () => {
  alert(
    "O ConectaEdu foi desenvolvido para melhorar a comunicação institucional e facilitar o acesso às informações acadêmicas da comunidade escolar."
  );
});

document.querySelectorAll('nav a').forEach((link) => {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    const destino = document.querySelector(this.getAttribute('href'));

    destino.scrollIntoView({
      behavior: 'smooth'
    });
  });
});