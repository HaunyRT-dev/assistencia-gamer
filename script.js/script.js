const servicos = [
  {
    nome: "Notebook Gamer - Limpeza e Pasta Térmica",
    preco: 160,
    imagem: "imagens/limpeza-notebook.jpg",
    detalhesTecnicos: "Desmontagem completa do chassi, limpeza de coolers e dissipadores, troca de thermal pads e aplicação de pasta térmica de alta condutividade com teste de temperatura."
  },
  {
    nome: "Notebook Gamer - Reparo de Placa e Energia",
    preco: 250,
    imagem: "imagens/placa-notebook.jpg",
    detalhesTecnicos: "Medição de trilhas e tensões na placa-mãe, troca de jack/conector de carga danificado e testes de estabilidade sob carga."
  },
  {
    nome: "PC Gamer de Mesa - Manutenção Preventiva",
    preco: 170,
    imagem: "imagens/pc-gamer.jpg",
    detalhesTecnicos: "Remoção de poeira do gabinete, coolers, radiador e placa de vídeo, organização de cabos para fluxo de ar, reaplicação de pasta térmica e testes de estresse e temperatura."
  },
  {
    nome: "Console - Manutenção Preventiva",
    preco: 190,
    imagem: "imagens/ps5.jpg",
    detalhesTecnicos: "Manutenção preventiva de consoles PlayStation e Xbox em geral, consoles portáteis e de mesa Nintendo e portáteis Windows como ROG Ally e Steam Deck, com limpeza interna de ventoinhas e dissipadores, revisão térmica e teste de funcionamento."
  },
  {
    nome: "Controle - Reparo de Drift e Analógicos",
    preco: 115,
    imagem: "imagens/controle.jpg",
    detalhesTecnicos: "Diagnóstico e reparo abrangente de controles com ou sem fio, troca de módulos analógicos com drift ou folga, limpeza de contatos de botões e membranas, revisão de gatilhos, bateria e calibração completa."
  },
  {
    nome: "Console - Reparo de Porta HDMI e Alimentação",
    preco: 220,
    imagem: "imagens/hdmi-console.jpg",
    detalhesTecnicos: "Substituição de conector HDMI danificado ou reparo de circuito de alimentação e trilhas da placa, com testes de vídeo, áudio e estabilidade energética."
  },
  {
    nome: "Periféricos Gamer - Revisão e Troca de Switches",
    preco: 95,
    imagem: "imagens/teclado.jpg",
    detalhesTecnicos: "Higienização interna de teclados, mouses e headsets gamer, troca de switches ou micro-switches com falha/duplo clique e reparo de cabos, scroll ou microfone."
  },
  {
    nome: "Notebook e PC - Upgrade e Diagnóstico Completo",
    preco: 130,
    imagem: "imagens/diagnostico.jpg",
    detalhesTecnicos: "Instalação de SSD NVMe ou memória RAM, verificação de saúde de armazenamento e bateria, limpeza de sistema e diagnóstico técnico completo com relatório."
  }
];
const pecasAvulsas = [
  {
    nome: "Manete Analógico de Controle (Par)",
    preco: 45,
    imagem: "imagens/manete-controle.jpg",
    descricao: "Par de módulos analógicos de reposição para manutenção de controles gamer."
  },
  {
    nome: "Bateria Interna para Notebook Gamer",
    preco: 240,
    imagem: "imagens/bateria-notebook.jpg",
    descricao: "Bateria de reposição para notebooks gamer com autonomia renovada e encaixe seguro."
  },
  {
    nome: "Kit Switches Mecânicos (10 un.)",
    preco: 55,
    imagem: "imagens/switches-teclado.jpg",
    descricao: "Pacote com 10 switches avulsos para substituição pontual em teclados mecânicos."
  },
  {
    nome: "Conector HDMI de Reposição para Console",
    preco: 38,
    imagem: "imagens/conector-hdmi.jpg",
    descricao: "Peça avulsa de reposição para reparo de saída de vídeo em consoles de mesa."
  }
];
const agendamentos = [];
const itensPeca = [];
let servicoSelecionado = null;
let botaoAgendarAtual = null;
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function abrirCalendario(servico, botao) {
  servicoSelecionado = servico;
  botaoAgendarAtual = botao;
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = hoje.getMonth();
  const totalDias = new Date(ano, mes + 1, 0).getDate();
  const grid = document.getElementById("calendario-grid");
  document.getElementById("titulo-calendario").textContent = "Agendar: " + servico.nome;
  document.getElementById("subtitulo-calendario").textContent = "Escolha um dia (" + (mes + 1) + "/" + ano + "):";
  grid.innerHTML = "";
  for (let dia = 1; dia <= totalDias; dia++) {
    const btnDia = document.createElement("button");
    btnDia.type = "button";
    btnDia.className = "dia-btn";
    btnDia.textContent = dia;
    btnDia.addEventListener("click", function() {
      const dataFormatada = String(dia).padStart(2, "0") + "/" + String(mes + 1).padStart(2, "0") + "/" + ano;
      agendamentos.push({ servico: servicoSelecionado.nome, preco: servicoSelecionado.preco, data: dataFormatada });
      document.getElementById("qtd-orcamento").textContent = agendamentos.length + itensPeca.length;
      if (botaoAgendarAtual) {
        botaoAgendarAtual.textContent = "AGENDADO";
        botaoAgendarAtual.classList.add("agendado");
      }
      fecharCalendario();
    });
    grid.appendChild(btnDia);
  }
  document.getElementById("modal-calendario").hidden = false;
}
function fecharCalendario() {
  document.getElementById("modal-calendario").hidden = true;
  servicoSelecionado = null;
  botaoAgendarAtual = null;
}
function criarCardServico(servico) {
  const card = document.createElement("article");
  card.className = "card";
  const imagem = document.createElement("img");
  imagem.src = servico.imagem;
  imagem.alt = servico.nome;
  const nome = document.createElement("h3");
  nome.textContent = servico.nome;
  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = formatarPreco(servico.preco);
  const acoes = document.createElement("div");
  acoes.className = "card-acoes";
  const btnDetalhes = document.createElement("button");
  btnDetalhes.type = "button";
  btnDetalhes.className = "btn-detalhes";
  btnDetalhes.textContent = "DETALHES";
  btnDetalhes.addEventListener("click", function() {
    alert(servico.nome + "\n\nDetalhes técnicos do serviço:\n" + servico.detalhesTecnicos);
  });
  const btnAgendar = document.createElement("button");
  btnAgendar.type = "button";
  btnAgendar.textContent = "AGENDAR";
  btnAgendar.addEventListener("click", function() {
    abrirCalendario(servico, btnAgendar);
  });
  acoes.append(btnDetalhes, btnAgendar);
  card.append(imagem, nome, preco, acoes);
  return card;
}
function criarCardPeca(peca) {
  const card = document.createElement("article");
  card.className = "card";
  const imagem = document.createElement("img");
  imagem.src = peca.imagem;
  imagem.alt = peca.nome;
  const nome = document.createElement("h3");
  nome.textContent = peca.nome;
  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = formatarPreco(peca.preco);
  const acoes = document.createElement("div");
  acoes.className = "card-acoes";
  const btnDetalhes = document.createElement("button");
  btnDetalhes.type = "button";
  btnDetalhes.className = "btn-detalhes";
  btnDetalhes.textContent = "DETALHES";
  btnDetalhes.addEventListener("click", function() {
    alert(peca.nome + "\n" + peca.descricao);
  });
  const btnComprar = document.createElement("button");
  btnComprar.type = "button";
  btnComprar.textContent = "COMPRAR";
  btnComprar.addEventListener("click", function() {
    itensPeca.push(peca);
    document.getElementById("qtd-orcamento").textContent = agendamentos.length + itensPeca.length;
    btnComprar.textContent = "ADICIONADO";
    btnComprar.classList.add("adicionado");
    setTimeout(function() {
      btnComprar.textContent = "COMPRAR";
      btnComprar.classList.remove("adicionado");
    }, 1000);
  });
  acoes.append(btnDetalhes, btnComprar);
  card.append(imagem, nome, preco, acoes);
  return card;
}
function mostrarResumo() {
  if (agendamentos.length === 0 && itensPeca.length === 0) {
    alert("Nenhum agendamento ou peça selecionada ainda.");
    return;
  }
  let texto = "";
  let total = 0;
  if (agendamentos.length > 0) {
    texto += "Serviços agendados:\n";
    agendamentos.forEach(function(item, i) {
      texto += (i + 1) + ". " + item.servico + " - Dia " + item.data + " (" + formatarPreco(item.preco) + ")\n";
      total += item.preco;
    });
    texto += "\n";
  }
  if (itensPeca.length > 0) {
    texto += "Peças avulsas:\n";
    itensPeca.forEach(function(peca, i) {
      texto += (i + 1) + ". " + peca.nome + " - " + formatarPreco(peca.preco) + "\n";
      total += peca.preco;
    });
    texto += "\n";
  }
  texto += "Total estimado: " + formatarPreco(total);
  alert(texto);
}
function renderizarLista(listaDados, idContainer, funcaoCriar) {
  const container = document.getElementById(idContainer);
  listaDados.forEach(function(item) {
    container.appendChild(funcaoCriar(item));
  });
}
renderizarLista(servicos, "lista-servicos", criarCardServico);
renderizarLista(pecasAvulsas, "lista-pecas", criarCardPeca);
document.getElementById("fechar-calendario").addEventListener("click", fecharCalendario);
document.getElementById("btn-orcamento").addEventListener("click", mostrarResumo);
document.getElementById("ano").textContent = new Date().getFullYear();