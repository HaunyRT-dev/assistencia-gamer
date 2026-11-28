const produtos = [
  {
    nome: "Óculos VR",
    preco: 3200,
    imagem: "imagens/vr.jpg",
    descricao: "Headset de realidade virtual sem fio com controles de movimento."
  },
  {
    nome: "Teclado Mecânico",
    preco: 280,
    imagem: "imagens/teclado.jpg",
    descricao: "Teclado compacto com switches táteis e iluminação LED."
  },
  {
    nome: "Mouse Gamer",
    preco: 150,
    imagem: "imagens/mouse.jpg",
    descricao: "Sensor óptico de alta precisão com ajuste rápido de DPI."
  },
  {
    nome: "Catálogo de Jogos",
    preco: 199,
    imagem: "imagens/jogos.jpg",
    descricao: "Títulos disponíveis para consoles de mesa e realidade virtual."
  }
];

function criarCard(produto) {
  const card = document.createElement("article");
  card.className = "card";

  const imagem = document.createElement("img");
  imagem.src = produto.imagem;
  imagem.alt = produto.nome;

  const nome = document.createElement("h3");
  nome.textContent = produto.nome;

  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = produto.preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Ver detalhes";
  botao.addEventListener("click", function() {
    alert(produto.nome + "\n" + produto.descricao);
  });

  card.append(imagem, nome, preco, botao);
  return card;
}

function mostrarProdutos() {
  const lista = document.getElementById("lista-produtos");
  produtos.forEach(function(produto) {
    const card = criarCard(produto);
    lista.appendChild(card);
  });
}

mostrarProdutos();
document.getElementById("ano").textContent = new Date().getFullYear();