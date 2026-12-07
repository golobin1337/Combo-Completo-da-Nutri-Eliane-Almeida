// ===== Dados dos livros =====
// TROCAR: edite esta lista / adicione suas capas reais no lugar dos placeholders.
// Preço: placeholders — ajuste "preco" e "de" de cada livro.
const livros = [
  {
    categoria: "sobremesas",
    catLabel: "Sobremesas",
    capaTexto: "Picolés",
    capa: "assets/picole_1.webp",
    titulo: "200 Picolés Proteicos Gourmet Fáceis e Econômicos",
    descricao: "Picolés cremosos, com sabor de sorveteria, para preparar em casa e ter no freezer quando bater vontade de doce.",
    preco: "R$ 19,90",
    de: "Acesso imediato",
    link: "https://pay.wiapy.com/zquTKRZw6BEb",
  },
  {
    categoria: "cafes-lanches",
    catLabel: "Cafés e lanches",
    capaTexto: "Iogurtes",
    capa: "assets/iogurte.webp",
    titulo: "200 Iogurtes Proteicos Caseiros Práticos e Econômicos",
    descricao: "Faça iogurtes cremosos em casa, varie os sabores e monte seus potinhos para o café da manhã ou o lanche.",
    preco: "R$ 19,90",
    de: "Acesso imediato",
    link: "https://pay.wiapy.com/bJ7bUwr6FY2I",
  },
  {
    categoria: "sobremesas",
    catLabel: "Sobremesas",
    capaTexto: "Sobremesas",
    capa: "assets/sobremesa_1.webp",
    titulo: "+100 Receitas de Sobremesas Saudáveis",
    descricao: "Doces para o dia a dia e para o fim de semana, com receitas fáceis de preparar e ingredientes do dia a dia.",
    preco: "R$ 19,90",
    de: "Acesso imediato",
    link: "https://pay.wiapy.com/n1FiD4-wryHS",
  },
  {
    categoria: "cafes-lanches",
    catLabel: "Cafés e lanches",
    capaTexto: "Rap10",
    capa: "assets/rap10_1.webp",
    titulo: "60 Receitas de Rap10 para Congelar",
    descricao: "Varie os recheios, monte vários de uma vez e tenha um lanche pronto para aquecer quando faltar tempo.",
    preco: "R$ 19,90",
    de: "Acesso imediato",
    link: "https://pay.wiapy.com/ffh4mBm_q4Ql",
  },
  {
    categoria: "refeicoes",
    catLabel: "Refeições",
    capaTexto: "Saladas",
    capa: "assets/salada_1.webp",
    titulo: "60 Saladas Gostosas com Molhos",
    descricao: "Combine folhas, legumes e molhos caseiros para variar a salada mesmo quando os ingredientes da geladeira são os mesmos.",
    preco: "R$ 19,90",
    de: "Acesso imediato",
    link: "https://pay.wiapy.com/ls5_3HY2RxNT",
  },
  {
    categoria: "refeicoes",
    catLabel: "Refeições",
    capaTexto: "Marmitas",
    capa: "assets/marmita_1.webp",
    titulo: "272 Marmitas Proteicas Fit",
    descricao: "Monte almoços e jantares com proteína, adiante o preparo da semana e varie o cardápio de segunda a sexta.",
    preco: "R$ 19,90",
    de: "Acesso imediato",
    link: "https://pay.wiapy.com/NthxVZ3tr1PH",
  },
  {
    categoria: "refeicoes",
    catLabel: "Refeições",
    capaTexto: "Air Fryer",
    capa: "assets/airfryer_1.webp",
    titulo: "80 Receitas Deliciosas e Práticas na Air Fryer",
    descricao: "Descubra novos jeitos de usar a air fryer com receitas para aqueles dias em que você quer cozinhar rápido e sujar pouca louça.",
    preco: "R$ 19,90",
    de: "Acesso imediato",
    link: "https://pay.wiapy.com/tbJbDtzLPsRO",
  },
  {
    categoria: "refeicoes",
    catLabel: "Refeições",
    capaTexto: "Frango",
    capa: "assets/frango_1.webp",
    titulo: "70 Receitas com Frango",
    descricao: "Use o frango que você já compra em preparos diferentes e varie o almoço sem complicar a lista de compras.",
    preco: "R$ 19,90",
    de: "Acesso imediato",
    link: "https://pay.wiapy.com/weFBvJ5brL",
  },
  {
    categoria: "refeicoes",
    catLabel: "Refeições",
    capaTexto: "Ovos",
    capa: "assets/ovos_1.webp",
    titulo: "365 Maneiras Diferentes de Preparar Ovos",
    descricao: "Uma ideia com ovos para cada dia do ano, do café da manhã rápido ao jantar de última hora.",
    preco: "R$ 19,90",
    de: "Acesso imediato",
    link: "https://pay.wiapy.com/ni98fIInoxU0",
  },
  {
    categoria: "refeicoes",
    catLabel: "Refeições",
    capaTexto: "Carne Moída",
    capa: "assets/carne_1.webp",
    titulo: "180 Receitas de Carne Moída",
    descricao: "Transforme a carne moída da semana em recheios, pratos de forno e outras refeições fáceis de repetir.",
    preco: "R$ 19,90",
    de: "Acesso imediato",
    link: "https://pay.wiapy.com/Yx2PoyyriwPB",
  },
  {
    categoria: "cafes-lanches",
    catLabel: "Cafés e lanches",
    capaTexto: "Cafés e Lanches Fit",
    capa: "assets/cafe_1.webp",
    titulo: "+200 Cafés da Manhã e Lanches Fit",
    descricao: "Varie o café da manhã e o lanche da tarde com receitas doces e salgadas, fáceis de preparar e feitas com ingredientes do dia a dia.",
    preco: "R$ 19,90",
    de: "Acesso imediato",
    link: "https://pay.wiapy.com/U82XM9ws5dK",
  },
  {
    categoria: "petiscos",
    catLabel: "Petiscos",
    capaTexto: "Petiscos de Boteco",
    capa: "assets/petiscos.webp",
    titulo: "160 Receitas de Petiscos de Boteco",
    descricao: "Prepare em casa os petiscos que você pediria no boteco. São 160 ideias para montar uma mesa de beliscos, receber os amigos ou deixar o fim de semana mais gostoso.",
    preco: "R$ 19,90",
    de: "Acesso imediato",
    link: "https://pay.wiapy.com/4xCXxaKV7o8",
  },
];

// ===== Elementos =====
const grid = document.getElementById("grid");
const tabs = document.getElementById("tabs");
const results = document.getElementById("results");
const empty = document.getElementById("empty");

let filtroAtivo = "todos";

// ===== Render =====
function render() {
  const lista = livros.filter(
    (l) => filtroAtivo === "todos" || l.categoria === filtroAtivo
  );

  grid.innerHTML = lista.map(cardHTML).join("");
  empty.hidden = lista.length !== 0;
  results.textContent =
    `${lista.length} ${lista.length === 1 ? "livro digital disponível" : "livros digitais disponíveis"}`;
}

function cardHTML(l) {
  // TROCAR: coloque a capa real em "capa"; sem ela, gera um placeholder com o nome.
  const capa = l.capa || `https://placehold.co/220x300/fcdcec/46132e?text=${encodeURIComponent(l.capaTexto || l.catLabel)}`;
  return `
    <article class="book-card">
      <div class="cover">
        <span class="cat-tag">${l.catLabel}</span>
        <img src="${capa}" alt="Capa — ${l.titulo}" />
      </div>
      <p class="kicker">Livro digital</p>
      <h3 class="book-title">${l.titulo}</h3>
      <p class="book-desc">${l.descricao}</p>
      <p class="price-label">Por apenas</p>
      <p class="price">${l.preco}</p>
      <p class="price-from">${l.de}</p>
      <a class="btn-offer" href="${l.link}">
        Ver oferta
        <svg viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H9M17 7v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </article>`;
}

// ===== Eventos =====
tabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  tabs.querySelectorAll(".tab").forEach((t) => t.classList.remove("is-active"));
  btn.classList.add("is-active");
  filtroAtivo = btn.dataset.filter;
  render();
});

document.getElementById("year").textContent = new Date().getFullYear();

render();
