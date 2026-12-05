# LEVELUP Tech - Assistência Técnica e Peças Gamer

Landing page de assistência técnica especializada em notebooks gamer, PCs de mesa, consoles, controles e periféricos, além de catálogo de peças avulsas de reposição, desenvolvida com HTML, CSS e JavaScript puro.

**Acesse o projeto online:** [LEVELUP Tech](https://haunyrt-dev.github.io/assistencia-gamer/)

## Funcionalidades
- Layout responsivo com navegação suave entre as seções (Início, Consertos, Peças Avulsas, Diagnóstico e Contato)
- Geração dinâmica de cards via JavaScript com reaproveitamento de estrutura para os serviços de manutenção (8 itens) e peças avulsas (4 itens)
- Exibição de detalhes técnicos dos serviços realizados para cada equipamento e descrição das peças avulsas
- Agendamento interativo de serviços por meio de modal de calendário, marcando o botão do serviço como `AGENDADO` em verde após a escolha do dia
- Seleção de peças avulsas com feedback visual nos botões e resumo geral no menu com contador e cálculo de valor total estimado
- Atualização automática do ano no rodapé

## Tecnologias
- HTML5
- CSS3 (Flexbox, Grid e Media Queries)
- JavaScript

## Estrutura do projeto
- `index.html`: estrutura da página, seções de serviços/peças e modal de calendário
- `style.css/style.css`: estilização, responsividade, modal de agendamento e estados dos botões
- `script.js/script.js`: catálogos de serviços e peças, renderização dinâmica dos cards, calendário e resumo de agendamentos/itens
- `imagens/`: imagens dos serviços técnicos e das peças avulsas

## Como executar
Abra o arquivo `index.html` diretamente no navegador ou execute com a extensão Live Server no VS Code.