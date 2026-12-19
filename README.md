# Jokenpô Party! 🎉

Um jogo de Pedra, Papel e Tesoura com visual de tabuleiro arcade, desenvolvido com HTML5, CSS3 e JavaScript puro.

## Em 30 segundos

Jogo de Pedra, Papel e Tesoura contra uma CPU com três níveis de dificuldade. Inclui partidas melhor de 3, melhor de 5 ou livres, placar, estatísticas, histórico, conquistas e personalização visual.

## 🖼️ Demonstração do projeto

### 🎮 Página do jogo

<p align="center">
  <img src="img-proj/jokenpo-party-paulaPSOx-0.png" alt="Página inicial do Jokenpô Party!" width="100%">
  <br><strong>01 · Apresentação</strong><br>Identidade visual, cabeçalho e início da arena.
</p>

<p align="center">
  <img src="img-proj/jokenpo-party-paulaPSOx-1.png" alt="Arena, placar e estatísticas do Jokenpô Party!" width="100%">
  <br><strong>02 · Arena e desempenho</strong><br>Placar, cartas, estatísticas e histórico.
</p>

<p align="center">
  <img src="img-proj/jokenpo-party-paulaPSOx-2.png" alt="Cartas de Pedra, Papel e Tesoura e conquistas" width="100%">
  <br><strong>03 · Jogadas e conquistas</strong><br>Seleção das cartas e desafios desbloqueáveis.
</p>

<p align="center">
  <img src="img-proj/jokenpo-party-paulaPSOx-3.webp" alt="Parte inferior da página do jogo" width="100%">
  <br><strong>04 · Área final do jogo</strong><br>Cartas, botão de nova partida e rodapé.
</p>

### 📖 Regras e instruções

<p align="center">
  <img src="img-proj/jokenpo-party-paulaPSOx-4.webp" alt="Página de regras e instruções do Jokenpô Party!" width="100%">
  <br><strong>05 · Manual da arena</strong><br>Apresentação das regras e navegação pelas instruções.
</p>

<p align="center">
  <img src="img-proj/jokenpo-party-paulaPSOx-5.png" alt="Seção Como jogar da página de instruções" width="100%">
  <br><strong>06 · Como jogar</strong><br>Passo a passo para iniciar e concluir uma partida.
</p>

<p align="center">
  <img src="img-proj/jokenpo-party-paulaPSOx-6.png" alt="Seção de dúvidas comuns" width="100%">
  <br><strong>07 · Dúvidas comuns</strong><br>Perguntas frequentes e acesso de retorno ao jogo.
</p>

---

## Funcionalidades

- Cartas de Pedra, Papel e Tesoura com atalhos de teclado (1, 2 e 3).
- **Página de regras e instruções (`regras.html`):** regras do jogo, passo a passo, modos e dificuldade, atalhos de teclado, conquistas, personalização, guia do Pip, explicação sobre os dados salvos e perguntas frequentes. A página usa o mesmo tema e as mesmas cores escolhidos no jogo.
- **Botão flutuante de ajuda:** um botão **?** fixo no canto da tela leva às regras e instruções. Em computadores ele mostra o rótulo "Regras" ao passar o mouse ou receber foco; na primeira visita ele pulsa três vezes para chamar atenção. Respeita áreas seguras de celular e `prefers-reduced-motion`.
- **Pip arrastável (no jogo e na página de regras):** o mascote pode ser arrastado pelo site com mouse ou toque (Pointer Events), fica dentro dos limites da tela, rola a página sozinho ao chegar na borda, tem controle por teclado (setas movem; `Shift` + setas movem mais; `Home` ou clique duplo devolvem ao lugar), reage com falas e lembra onde foi deixado.
- CPU com comportamento probabilístico que observa somente as últimas 10 jogadas do jogador (nunca a jogada atual), por isso se adapta quando você muda de estratégia.
- Estatísticas de carreira, sequência de vitórias e carta mais utilizada. A taxa de vitória considera vitórias e derrotas, excluindo empates.
- Cinco conquistas desbloqueáveis.
- Personalização visual: temas Festa, Candy, Oceano, Lavanda e Noite; seletores independentes de cor do fundo e cor de destaque; upload de imagem PNG/JPG/WEBP de até 5 MB (a imagem é redimensionada e otimizada antes de ser salva).
- Efeitos sonoros de resultado, reinício e encerramento da partida, gerados pela Web Audio API sem arquivos externos; controle para ativar ou silenciar.
- Preferências (tema, cores, imagem de fundo, som, modo e dificuldade), progresso e posição do Pip persistidos com `localStorage`.
- Ação **Apagar progresso e configurações** com diálogo de confirmação próprio (acessível, com `Esc` para cancelar), para zerar estatísticas, conquistas e personalizações e recomeçar do padrão.
- Layout responsivo para desktop, tablet e celulares a partir de 320 px, com cabeçalho, cartões e painéis reorganizados por breakpoint e suporte a `prefers-reduced-motion`.

## Tecnologias

- HTML5 semântico
- CSS3 (custom properties, Grid, Flexbox, animações e media queries)
- JavaScript ES6+
- Web Audio API
- localStorage e FileReader API

## Estrutura do projeto

```text
jokenpo-paula/
├── assets/
│   ├── favicon.svg
│   ├── mascote-party.webp
│   └── og-image.png
├── img-proj/
│   ├── jokenpo-party-paulaPSOx-0.png
│   ├── jokenpo-party-paulaPSOx-1.png
│   ├── jokenpo-party-paulaPSOx-2.png
│   ├── jokenpo-party-paulaPSOx-3.webp
│   ├── jokenpo-party-paulaPSOx-4.webp
│   ├── jokenpo-party-paulaPSOx-5.png
│   └── jokenpo-party-paulaPSOx-6.png
├── index.html
├── regras.html
├── style.css
├── scripts.js
├── pip.js
├── regras.js
└── README.md
```

## Compartilhamento

As páginas têm meta tags Open Graph para gerar prévia ao compartilhar o link. Depois de publicar no GitHub Pages, troque `./assets/og-image.png` (em `index.html` e `regras.html`) pela URL completa da imagem, por exemplo `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/assets/og-image.png`.

## Como executar

1. Baixe ou clone este repositório.
2. Abra `index.html` no navegador ou utilize a extensão Live Server no VS Code.
3. Ative o botão de som para ouvir os efeitos.
4. Abra **Personalizar** no topo para trocar o fundo.

## Armazenamento e privacidade

O jogo não exige conta nem envia as escolhas para um servidor. O progresso, as preferências de som, o modo de partida, a dificuldade e o fundo personalizado são armazenados no `localStorage` do navegador. Imagens de fundo de até 5 MB são redimensionadas para no máximo 1280 px no maior lado e convertidas para WebP antes do armazenamento; arquivos otimizados acima de aproximadamente 1 MB são recusados para proteger o espaço local. A imagem escolhida para o fundo é convertida em Data URL e permanece no dispositivo. O botão **Apagar progresso e configurações** remove as chaves de progresso e preferências do jogo e restaura os valores padrão. Remover os dados do site no navegador também apaga essas informações.

## Acessibilidade

- Controles nativos e utilizáveis por teclado.
- Mensagens de resultado anunciadas por região `aria-live`.
- Estados de foco visíveis.
- Respeito à preferência do sistema por movimento reduzido.
- Textos com no mínimo 11 px em todas as larguras, inclusive celulares de 320 px.
- Fechar a tela de fim de partida com `Esc` inicia uma nova partida, sem deixar o jogo travado.

## Autoria

Desenvolvido por **Paula Oliveira**.

- GitHub: https://github.com/paulaPSOx
- LinkedIn: https://www.linkedin.com/in/oliveiraspaula/

A mascote Pip e a identidade visual desta versão foram criadas para o projeto Jokenpô Party!.

## Próximas fases (não implementadas)

- Modo para duas pessoas no mesmo dispositivo.
- Novas animações e expressões da mascote.
- Mais temas de tabuleiro e itens desbloqueáveis.
