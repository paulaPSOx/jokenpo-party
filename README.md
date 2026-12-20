<div align="center">

<img src="img-proj/jokenpo-party-paulaPSOx-0.png" alt="Página inicial do Jokenpô Party!" width="100%">

<br><br>

# ✊✋✌️ JOKENPÔ PARTY!

**Pedra, papel ou tesoura? Escolha sua carta, desafie a CPU e conquiste a arena!**

HTML5 · CSS3 · JavaScript

<p>
  <img src="https://img.shields.io/badge/PROJETO-PORTFÓLIO-173B75?style=for-the-badge" alt="Projeto de portfólio">
  <img src="https://img.shields.io/badge/STACK-HTML%20%7C%20CSS%20%7C%20JS-E74747?style=for-the-badge" alt="HTML, CSS e JavaScript">
  <img src="https://img.shields.io/badge/STATUS-ONLINE-16A34A?style=for-the-badge" alt="Projeto online">
</p>

<p>
  <a href="https://paulapsox.github.io/jokenpo-party/">
    <img src="https://img.shields.io/badge/▶_EXPLORAR_PROJETO-173B75?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Explorar o projeto online">
  </a>
  <a href="https://github.com/paulaPSOx/jokenpo-party">
    <img src="https://img.shields.io/badge/VER_CÓDIGO-E74747?style=for-the-badge&logo=github&logoColor=white" alt="Ver código no GitHub">
  </a>
</p>

</div>

---

## ⚡ Em 30 segundos

| | |
| :-- | :-- |
| **O que é** | Um jogo de Pedra, Papel e Tesoura para um jogador, com partidas contra uma CPU. |
| **Objetivo** | Praticar lógica de programação, manipulação do DOM, eventos, armazenamento local e criação de interfaces interativas. |
| **Destaque** | CPU com três níveis de dificuldade, mascote Pip arrastável e personalização da aparência do jogo. |
| **Modos** | Melhor de 3, Melhor de 5 e Livre. |
| **Páginas** | Arena do jogo e página de regras e instruções. |
| **Stack** | HTML5 · CSS3 · JavaScript |
| **Online** | [Acessar o Jokenpô Party!](https://paulapsox.github.io/jokenpo-party/) |

---

## 🎮 Uma visita à arena

### 🕹️ Página do jogo

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="img-proj/jokenpo-party-paulaPSOx-0.png" alt="Página inicial do Jokenpô Party!" width="100%">
      <p align="center"><strong>01 · Portal</strong><br>Identidade visual, cabeçalho, mascote e apresentação da arena.</p>
    </td>
    <td width="50%" valign="top">
      <img src="img-proj/jokenpo-party-paulaPSOx-1.png" alt="Arena, placar e estatísticas" width="100%">
      <p align="center"><strong>02 · Arena</strong><br>Placar da partida, escolhas do jogador e da CPU e painel de desempenho.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="img-proj/jokenpo-party-paulaPSOx-2.png" alt="Cartas de Pedra, Papel e Tesoura e conquistas" width="100%">
      <p align="center"><strong>03 · Cartas e conquistas</strong><br>Seleção das jogadas, histórico e desafios desbloqueáveis.</p>
    </td>
    <td width="50%" valign="top">
      <img src="img-proj/jokenpo-party-paulaPSOx-3.webp" alt="Área inferior da arena do jogo" width="100%">
      <p align="center"><strong>04 · Continuação da arena</strong><br>Cartas de jogo, botão para iniciar uma nova partida e rodapé.</p>
    </td>
  </tr>
</table>

### 📖 Regras e instruções

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="img-proj/jokenpo-party-paulaPSOx-4.webp" alt="Página de regras e instruções" width="100%">
      <p align="center"><strong>05 · Manual da arena</strong><br>Regras, navegação pelas seções e apresentação do guia.</p>
    </td>
    <td width="50%" valign="top">
      <img src="img-proj/jokenpo-party-paulaPSOx-5.png" alt="Seção Como jogar" width="100%">
      <p align="center"><strong>06 · Como jogar</strong><br>Etapas para configurar e disputar uma partida.</p>
    </td>
  </tr>
</table>

<img src="img-proj/jokenpo-party-paulaPSOx-6.png" alt="Seção de dúvidas comuns da página de instruções" width="100%">

<p align="center"><strong>07 · Dúvidas comuns</strong><br>Respostas sobre sons, estatísticas, progresso salvo e funcionamento da CPU.</p>

> 💡 **Experimente:** altere o modo e a dificuldade, escolha suas cartas, personalize o cenário e arraste o Pip pela tela.

---

## ✨ Recursos implementados

### ✊ Sistema de jogo
- Disputa de Pedra, Papel e Tesoura contra a CPU.
- Três formatos de partida: Melhor de 3, Melhor de 5 e Livre.
- Três níveis de dificuldade: Fácil, Normal e Difícil.
- Seleção das cartas por clique ou pelos atalhos `1`, `2` e `3` do teclado.
- Placar atualizado a cada rodada e tela de encerramento com o resultado final.
- Botão para iniciar uma nova partida.

### 🤖 Inteligência da CPU
- No nível Fácil, a CPU escolhe as cartas aleatoriamente.
- Nos níveis Normal e Difícil, considera o histórico recente de até 10 jogadas do jogador.
- A CPU analisa somente rodadas anteriores; não recebe a escolha atual antes de decidir.
- O comportamento mantém um componente aleatório, com probabilidades diferentes conforme a dificuldade.

### 📊 Estatísticas e conquistas
- Contabilização de vitórias, empates e derrotas.
- Taxa de vitória calculada sem considerar os empates.
- Registro da melhor sequência de vitórias e da carta mais utilizada.
- Histórico das seis rodadas mais recentes.
- Cinco conquistas desbloqueáveis conforme o desempenho.

### 🎨 Personalização
- Cinco temas: Festa, Candy, Oceano, Lavanda e Noite.
- Seletores independentes para a cor do fundo e a cor de destaque.
- Envio de imagem PNG, JPG ou WEBP para usar como fundo.
- Opção para restaurar a aparência padrão.
- Preferências visuais mantidas entre visitas pelo armazenamento local.

### 🔊 Sons e mascote Pip
- Efeitos sonoros para resultados das rodadas, reinício e encerramento da partida.
- Controle para ativar ou desligar os sons.
- Sons sintetizados pela Web Audio API, sem arquivos de áudio externos.
- Mascote Pip que pode ser arrastado com mouse ou toque.
- Movimentação do mascote por teclado, com opção de retornar à posição inicial.
- Falas e reações do mascote durante a interação.

### 📖 Regras, ajuda e experiência
- Página independente com regras, instruções, modos, dificuldades e atalhos.
- Seções explicativas sobre estatísticas, conquistas, personalização, mascote e dados salvos.
- Botão flutuante de ajuda com acesso à página de instruções.
- Confirmação antes de apagar o progresso e as configurações.
- Layout responsivo para diferentes larguras de tela.
- Respeito à preferência do sistema por movimento reduzido.

---

## 🔧 Por dentro do código

Algumas decisões e mecanismos presentes na implementação:

| Decisão técnica | Como funciona |
| :-- | :-- |
| **Separação de responsabilidades** | `scripts.js` controla as regras da partida, a CPU, as estatísticas, as preferências e a interface do jogo. |
| **Resultado das rodadas** | `getRoundResult()` compara as escolhas e retorna vitória, derrota ou empate. |
| **Comportamento da CPU** | `getMachineChoice()` seleciona uma jogada conforme a dificuldade e o histórico recente do jogador. |
| **Atualização da partida** | `playRound()` processa a rodada, atualiza placar, histórico, mensagens, sons e conquistas. |
| **Persistência local** | `saveCareer()`, `savePreferences()` e `loadPreferences()` salvam e recuperam dados usando `localStorage`. |
| **Personalização visual** | `applyTheme()` aplica os temas e redefine as configurações visuais quando solicitado. |
| **Efeitos sonoros** | `playSound()` utiliza a Web Audio API para gerar os efeitos durante o jogo. |
| **Interação com o mascote** | `pip.js` utiliza Pointer Events para permitir arrastar o Pip com mouse ou toque. |
| **Sincronização das regras** | `regras.js` recupera as preferências salvas para manter a aparência da página de instruções alinhada ao jogo. |

### 🎯 Destaque: memória recente da CPU

A função `getMachineChoice()`, em `scripts.js`, considera as últimas 10 escolhas do jogador nos níveis Normal e Difícil. A partir de pelo menos três jogadas registradas, identifica a carta mais frequente e escolhe uma resposta que pode vencê-la. A seleção ainda inclui uma chance de escolha aleatória, maior no nível Normal do que no Difícil.

A jogada atual não é considerada na previsão: a CPU decide antes de receber a escolha feita pelo jogador naquela rodada.

### 🎯 Destaque: persistência e personalização

As estatísticas da carreira e as preferências do jogo são armazenadas separadamente no `localStorage`. Isso permite recuperar o progresso, o tema, as cores, a imagem de fundo, o modo de partida, a dificuldade e a configuração de som quando o site é aberto novamente no mesmo navegador.

O botão **Apagar progresso e configurações** solicita confirmação antes de remover os dados salvos pelo jogo e restaurar as opções padrão.

---

## 🧱 Tecnologias

<table>
  <tr>
    <td align="center" width="33%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" width="48" alt="HTML5"><br>
      <strong>HTML5</strong><br>
      <sub>Estrutura semântica, páginas, formulários e controles da interface.</sub>
    </td>
    <td align="center" width="33%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" width="48" alt="CSS3"><br>
      <strong>CSS3</strong><br>
      <sub>Identidade visual, temas, animações, Grid, Flexbox e media queries.</sub>
    </td>
    <td align="center" width="33%">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="48" alt="JavaScript"><br>
      <strong>JavaScript</strong><br>
      <sub>Lógica do jogo, eventos, manipulação do DOM e persistência de dados.</sub>
    </td>
  </tr>
</table>

**APIs e recursos do navegador:** Web Audio API, localStorage, FileReader API, Pointer Events e `requestAnimationFrame()`.

**Recursos externos:** Google Fonts (Fredoka e Nunito) e Devicon para os ícones das tecnologias nesta documentação.

---

## 🗂️ Estrutura do projeto

```text
jokenpo-party/
├── assets/
│   ├── favicon.svg          # Ícone do site
│   ├── mascote-party.webp   # Imagem do mascote Pip
│   └── og-image.png         # Imagem de prévia para compartilhamento
├── img-proj/                # Capturas de tela para a documentação
│   ├── jokenpo-party-paulaPSOx-0.png
│   ├── jokenpo-party-paulaPSOx-1.png
│   ├── jokenpo-party-paulaPSOx-2.png
│   ├── jokenpo-party-paulaPSOx-3.webp
│   ├── jokenpo-party-paulaPSOx-4.webp
│   ├── jokenpo-party-paulaPSOx-5.png
│   └── jokenpo-party-paulaPSOx-6.png
├── index.html               # Página principal do jogo
├── regras.html              # Página de regras e instruções
├── style.css                # Estilos das duas páginas
├── scripts.js               # Lógica principal, CPU e interface
├── pip.js                   # Interações e movimentação do mascote
├── regras.js                # Aplicação das preferências na página de regras
└── README.md
```

---

## 🚀 Como executar

O projeto é estático e não possui etapa de instalação de dependências ou processo de build configurado.

**1. Online**

[Abrir Jokenpô Party!](https://paulapsox.github.io/jokenpo-party/)

**2. Localmente**

- Baixe o ZIP pelo botão **Code → Download ZIP** do repositório.
- Extraia os arquivos.
- Abra `index.html` no navegador.

**3. Com Git**

```bash
git clone https://github.com/paulaPSOx/jokenpo-party.git
cd jokenpo-party
```

Depois, abra `index.html` no navegador. No VS Code, também é possível utilizar a extensão Live Server.

---

## 🔐 Armazenamento e privacidade

O jogo não exige cadastro nem envia as escolhas para um servidor. As estatísticas, conquistas, preferências e posição do mascote são armazenadas no `localStorage` do navegador utilizado.

A imagem escolhida para o fundo é processada no próprio navegador e salva localmente. O progresso não é sincronizado automaticamente entre dispositivos ou navegadores. O botão **Apagar progresso e configurações** remove os dados locais utilizados pelo jogo. Limpar os dados do site no navegador também apaga essas informações.

---

## ♿ Acessibilidade

- Controles com suporte a interação por teclado.
- Atalhos `1`, `2` e `3` para selecionar as cartas.
- Mensagens de resultado anunciadas por região `aria-live`.
- Estados de foco visíveis nos elementos interativos.
- Diálogo de confirmação com opção de cancelamento pelo teclado.
- Mascote movimentável por teclado, além de mouse e toque.
- Respeito à configuração `prefers-reduced-motion` do sistema.

---

## 📚 Aprendizados

- Aplicação de condicionais e lógica para determinar resultados de um jogo.
- Criação de uma CPU com níveis de dificuldade e análise de escolhas anteriores.
- Manipulação do DOM e atualização dinâmica de componentes.
- Uso de eventos de mouse, teclado e toque.
- Persistência e recuperação de dados com `localStorage`.
- Personalização de interfaces com variáveis CSS e temas.
- Geração de efeitos sonoros com a Web Audio API.
- Organização de um projeto com mais de uma página HTML.
- Construção de layouts responsivos e atenção a recursos de acessibilidade.

---

## 🏁 Próximas fases

Melhorias que **ainda não estão implementadas**:

- [ ] Criar um modo para duas pessoas no mesmo dispositivo.
- [ ] Adicionar novas animações e expressões para a mascote Pip.
- [ ] Desenvolver novos temas, elementos visuais e itens desbloqueáveis.

---

## 🎨 Inspiração e créditos

Projeto autoral desenvolvido para estudo e portfólio, inspirado no jogo clássico **Pedra, Papel e Tesoura**. A identidade visual, a arena e a mascote Pip foram criadas para o Jokenpô Party!.

---

<div align="center">

## 👩‍💻 Desenvolvido por Paula Oliveira

Projeto de aprendizado que reúne lógica de programação, desenvolvimento front-end e criação de uma experiência interativa com HTML, CSS e JavaScript.

<p>
  <a href="https://github.com/paulaPSOx">
    <img src="https://img.shields.io/badge/GitHub-paulaPSOx-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub de Paula Oliveira">
  </a>
  <a href="https://www.linkedin.com/in/oliveiraspaula/">
    <img src="https://img.shields.io/badge/LinkedIn-Paula_Oliveira-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn de Paula Oliveira">
  </a>
</p>

**Se curtiu o projeto, deixe uma ⭐ no repositório!** ✊✋✌️

</div>
