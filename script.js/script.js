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
    nome: "PlayStation 5",
    preco: 3799,
    imagem: "imagens/ps5.jpg",
    descricao: "Console de nova geração com SSD ultrarrápido e controle DualSense."
  },
  {
    nome: "Headset Gamer 7.1",
    preco: 249.90,
    imagem: "imagens/headset.jpg",
    descricao: "Áudio espacial imersivo com microfone com cancelamento de ruído."
  },
  {
    nome: "Controle Sem Fio Pro",
    preco: 429.90,
    imagem: "imagens/controle.jpg",
    descricao: "Gatilhos adaptáveis, vibração avançada e bateria de longa duração."
  },
  {
    nome: "Nintendo Switch 2",
    preco: 4299,
    imagem: "imagens/switch2.jpg",
    descricao: "Console híbrido portátil e de mesa com desempenho aprimorado."
  },
  {
    nome: "Monitor 144Hz Full HD",
    preco: 980,
    imagem: "imagens/monitor.jpg",
    descricao: "Taxa de atualização rápida e tempo de resposta de 1ms."
  }
];

const jogos = [
  {
    nome: "Beat Saber (VR)",
    preco: 149.90,
    imagem: "imagens/beatsaber.jpg",
    descricao: "Jogo rítmico em realidade virtual com sabres de luz."
  },
  {
    nome: "Half-Life: Alyx (VR)",
    preco: 162,
    imagem: "imagens/alyx.jpg",
    descricao: "Aventura completa em realidade virtual com física realista."
  },
  {
    nome: "Astro Bot (PS5)",
    preco: 299.90,
    imagem: "imagens/astrobot.jpg",
    descricao: "Plataforma 3D exclusiva com uso total do controle DualSense."
  },
  {
    nome: "Mario Kart World (Switch 2)",
    preco: 349.90,
    imagem: "imagens/mariokart.jpg",
    descricao: "Corridas multiplayer com pistas interconectadas no novo console."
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
  preco.textContent = formatarPreco(produto.preco);
  const acoes = document.createElement("div");
  acoes.className = "card-acoes";
  const btnDetalhes = document.createElement("button");
  btnDetalhes.type = "button";
  btnDetalhes.className = "btn-detalhes";
  btnDetalhes.textContent = "Detalhes";
  btnDetalhes.addEventListener("click", function() {
    alert(produto.nome + "\n" + produto.descricao);
  });
  const btnAdicionar = document.createElement("button");
  btnAdicionar.type = "button";
  btnAdicionar.textContent = "Adicionar";
 btnAdicionar.addEventListener("click", function() {
    adicionarAoCarrinho(produto);
    btnAdicionar.textContent = "Adicionado ✓";
    btnAdicionar.classList.add("adicionado");
    setTimeout(function() {
      btnAdicionar.textContent = "Adicionar";
      btnAdicionar.classList.remove("adicionado");
    }, 1000);
  });
  acoes.append(btnDetalhes, btnAdicionar);
  card.append(imagem, nome, preco, acoes);
  return card;
}

const carrinho = [];
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}
function adicionarAoCarrinho(item) {
  carrinho.push(item);
  document.getElementById("qtd-carrinho").textContent = carrinho.length;
}
function verCarrinho() {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio.");
    return;
  }
  let mensagem = "Itens no carrinho:\n";
  let total = 0;
  carrinho.forEach(function(item, indice) {
    mensagem += (indice + 1) + ". " + item.nome + " - " + formatarPreco(item.preco) + "\n";
    total += item.preco;
  });
  mensagem += "\nTotal: " + formatarPreco(total) + "\n\nDeseja finalizar a compra?";
  if (confirm(mensagem)) {
    carrinho.length = 0;
    document.getElementById("qtd-carrinho").textContent = 0;
    alert("Pedido finalizado com sucesso!");
  }
}

function mostrarLista(itens, idContainer) {
  const lista = document.getElementById(idContainer);
  itens.forEach(function(item) {
    const card = criarCard(item);
    lista.appendChild(card);
  });
}
mostrarLista(produtos, "lista-produtos");
mostrarLista(jogos, "lista-jogos");
document.getElementById("btn-carrinho").addEventListener("click", verCarrinho);
document.getElementById("ano").textContent = new Date().getFullYear();