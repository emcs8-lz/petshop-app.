// ===== EDITE AQUI: nome e contato =====
const LOJA = {
  nome: "PetShop",
  email: "estefani.em2008@gmail.com",
  telefone: "81973026382",
  telefoneBonito: "(81) 97302-6382"
};

const zapLink = texto =>
  `https://wa.me/55${LOJA.telefone}?text=${encodeURIComponent(texto)}`;

// ===== EDITE AQUI: produtos e preços =====
// foto = arquivo dentro da pasta img/
const PRODUTOS = {
  caes: { itens: [
    { nome: "Ração Premium Adultos", peso: "15 kg", preco: 189.90, desc: "Frango e arroz, raças médias e grandes.", foto: "img/caes-1.jpg" },
    { nome: "Ração Premium Filhotes", peso: "10,1 kg", preco: 169.90, desc: "Rica em DHA para o crescimento.", foto: "img/caes-2.jpg" },
    { nome: "Ração Raças Pequenas", peso: "3 kg", preco: 54.90, desc: "Grãos menores, fáceis de mastigar.", foto: "img/caes-3.jpg" },
    { nome: "Ração Light", peso: "10,1 kg", preco: 159.90, desc: "Menos calorias para controle de peso.", foto: "img/caes-4.jpg" },
    { nome: "Ração Sênior", peso: "10,1 kg", preco: 175.00, desc: "Apoio às articulações de cães idosos.", foto: "img/caes-5.jpg" },
    { nome: "Ração Standard", peso: "20 kg", preco: 119.90, desc: "Boa nutrição com ótimo custo-benefício.", foto: "img/caes-6.jpg" }
  ]},
  gatos: { itens: [
    { nome: "Ração Gatos Adultos", peso: "10,1 kg", preco: 179.90, desc: "Sabor salmão, cuida do pelo.", foto: "img/gatos-1.jpg" },
    { nome: "Ração Gatos Filhotes", peso: "3 kg", preco: 79.90, desc: "Nutrientes para o crescimento saudável.", foto: "img/gatos-2.jpg" },
    { nome: "Ração Castrados", peso: "10,1 kg", preco: 185.00, desc: "Controle de peso e saúde urinária.", foto: "img/gatos-3.jpg" },
    { nome: "Ração Sachê Atum", peso: "85 g", preco: 3.90, desc: "Alimento úmido, muito palatável.", foto: "img/gatos-4.jpg" },
    { nome: "Ração Pelos Longos", peso: "1,5 kg", preco: 69.90, desc: "Ajuda a reduzir bolas de pelo.", foto: "img/gatos-5.jpg" },
    { nome: "Ração Standard Gatos", peso: "10 kg", preco: 109.90, desc: "Sabor mix para o dia a dia.", foto: "img/gatos-6.jpg" }
  ]},
  brinquedos: { itens: [
    { nome: "Bolinha de Borracha", peso: "Unidade", preco: 12.90, desc: "Resistente, ideal para buscar.", foto: "img/brinq-1.jpg" },
    { nome: "Mordedor de Corda", peso: "Unidade", preco: 18.90, desc: "Ajuda na limpeza dos dentes.", foto: "img/brinq-2.jpg" },
    { nome: "Ratinho de Pelúcia", peso: "Unidade", preco: 9.90, desc: "Com catnip para gatos.", foto: "img/brinq-3.jpg" },
    { nome: "Varinha com Penas", peso: "Unidade", preco: 14.90, desc: "Diversão e exercício para gatos.", foto: "img/brinq-4.jpg" },
    { nome: "Osso Mordedor", peso: "Unidade", preco: 22.90, desc: "Nylon super resistente.", foto: "img/brinq-5.jpg" },
    { nome: "Pelúcia com Apito", peso: "Unidade", preco: 24.90, desc: "Macia e barulhenta.", foto: "img/brinq-6.jpg" }
  ]},
  acessorios: { itens: [
    { nome: "Coleira Ajustável", peso: "P / M / G", preco: 29.90, desc: "Nylon reforçado, várias cores.", foto: "img/acess-1.jpg" },
    { nome: "Guia Retrátil", peso: "5 m", preco: 59.90, desc: "Passeio com liberdade e segurança.", foto: "img/acess-2.jpg" },
    { nome: "Comedouro Inox", peso: "Médio", preco: 34.90, desc: "Base antiderrapante.", foto: "img/acess-3.jpg" },
    { nome: "Caminha Macia", peso: "Média", preco: 89.90, desc: "Conforto para uma boa soneca.", foto: "img/acess-4.jpg" },
    { nome: "Caixa de Transporte", peso: "Média", preco: 119.90, desc: "Segura para viagens e consultas.", foto: "img/acess-5.jpg" },
    { nome: "Roupinha Moletom", peso: "P / M / G", preco: 39.90, desc: "Aquece nos dias frios.", foto: "img/acess-6.jpg" }
  ]}
};

const brl = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const MENU = [
  ["index.html", "Início"],
  ["racao-caes.html", "Ração cães"],
  ["racao-gatos.html", "Ração gatos"],
  ["brinquedos.html", "Brinquedos"],
  ["acessorios.html", "Acessórios"],
  ["jornada.html", "Nossa jornada"]
];
const atual = location.pathname.split("/").pop() || "index.html";

document.getElementById("topo").innerHTML = `
  <div class="faixa">
    <div class="wrap">
      <a href="mailto:${LOJA.email}">✉ ${LOJA.email}</a>
      <a href="${zapLink("Olá! Vim pelo site.")}">☎ ${LOJA.telefoneBonito}</a>
    </div>
  </div>
  <div class="barra">
    <div class="wrap">
      <a class="logo" href="index.html">🐾 ${LOJA.nome}</a>
      <nav aria-label="Menu principal">
        ${MENU.map(([h, t]) => `<a href="${h}"${h === atual ? ' class="ativo"' : ""}>${t}</a>`).join("")}
      </nav>
    </div>
  </div>`;

document.getElementById("rodape").innerHTML = `
  <div class="wrap">
    <p>© ${new Date().getFullYear()} ${LOJA.nome}. Todos os direitos reservados.</p>
    <p><a href="mailto:${LOJA.email}">${LOJA.email}</a> ·
       <a href="${zapLink("Olá! Vim pelo site.")}">${LOJA.telefoneBonito}</a></p>
  </div>`;

const zap = document.createElement("a");
zap.className = "zap-flutuante";
zap.href = zapLink("Olá! Vim pelo site e gostaria de mais informações.");
zap.textContent = "WhatsApp";
document.body.appendChild(zap);

const agendar = document.getElementById("agendar");
if (agendar) {
  agendar.href = zapLink("Olá! Gostaria de agendar banho/tosa para o meu pet.");
}

const alvo = document.getElementById("produtos");
if (alvo) {
  const { itens } = PRODUTOS[alvo.dataset.categoria];

  const cards = itens.map(p => `
    <article class="card">
      <div class="foto">
        <img src="${p.foto}" alt="${p.nome}" loading="lazy" onerror="this.remove()">
      </div>
      <div class="info">
        <h3>${p.nome}</h3>
        <p>${p.desc}</p>
        <span class="preco">${brl(p.preco)}</span>
        <a class="pedir" href="${zapLink(`Olá! Tenho interesse em: ${p.nome} (${p.peso}) - ${brl(p.preco)}`)}">Pedir no WhatsApp</a>
      </div>
    </article>`).join("");

  const linhas = itens.map(p =>
    `<tr><td>${p.nome}</td><td>${p.peso}</td><td>${brl(p.preco)}</td></tr>`
  ).join("");

  alvo.innerHTML = `
    <div class="grid">${cards}</div>
    <h2 class="tabela-titulo">Tabela de preços</h2>
    <div class="tabela-wrap">
      <table>
        <thead><tr><th>Produto</th><th>Embalagem</th><th>Preço</th></tr></thead>
        <tbody>${linhas}</tbody>
      </table>
    </div>`;
}