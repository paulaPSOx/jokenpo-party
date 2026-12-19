'use strict';

const OPTIONS = {
  rock: { label: 'Pedra', emoji: '✊', beats: 'scissors' },
  paper: { label: 'Papel', emoji: '✋', beats: 'rock' },
  scissors: { label: 'Tesoura', emoji: '✌️', beats: 'paper' }
};
const STORAGE_KEY = 'jokenpo-party-progress-v2';
const PREFERENCES_KEY = 'jokenpo-party-preferences-v1';
const MAX_HISTORY = 6;
const ACHIEVEMENTS = [
  { id: 'first-win', title: 'Primeira vitória', description: 'Vença uma rodada', icon: '🌟' },
  { id: 'streak-3', title: 'Em chamas', description: 'Consiga 3 vitórias seguidas', icon: '🔥' },
  { id: 'ten-wins', title: 'Dezena de ouro', description: 'Some 10 vitórias', icon: '💎' },
  { id: 'all-cards', title: 'Mão cheia', description: 'Vença usando as 3 cartas', icon: '🎯' },
  { id: 'streak-5', title: 'Lenda da arena', description: 'Consiga 5 vitórias seguidas', icon: '👑' }
];

const $ = (selector) => document.querySelector(selector);
const ui = {
  playerScore: $('#player-score'), machineScore: $('#machine-score'), roundCount: $('#round-count'),
  playerHand: $('#player-hand'), machineHand: $('#machine-hand'), playerChoice: $('#player-choice'), machineChoice: $('#machine-choice'),
  playerFighter: $('.fighter--player'), machineFighter: $('.fighter--cpu'), message: $('#round-message'),
  history: $('#history-list'), historyCount: $('#history-count'), winRate: $('#win-rate'), rateFill: $('#rate-fill'),
  wins: $('#wins-total'), draws: $('#draws-total'), losses: $('#losses-total'), bestStreak: $('#best-streak'),
  favoriteChoice: $('#favorite-choice'), achievementCount: $('#achievement-count'), achievementList: $('#achievement-list'),
  mode: $('#match-mode'), difficulty: $('#difficulty'), sound: $('#sound-toggle'), reset: $('#reset-game'),
  dialog: $('#end-dialog'), endSymbol: $('#end-symbol'), endTitle: $('#end-title'), endDescription: $('#end-description'),
  confirmDialog: $('#confirm-dialog'), finalPlayer: $('#final-player-score'), finalMachine: $('#final-machine-score'), playAgain: $('#play-again'), toast: $('#toast')
};

const freshCareer = () => ({ wins: 0, losses: 0, draws: 0, bestStreak: 0, currentStreak: 0, choices: { rock: 0, paper: 0, scissors: 0 }, winsByChoice: { rock: 0, paper: 0, scissors: 0 }, unlocked: [] });
const state = {
  match: { player: 0, machine: 0, draws: 0, rounds: 0, history: [], over: false },
  career: freshCareer(), recentChoices: [], soundEnabled: false, audioContext: null, toastTimer: null, backgroundUrl: null
};

function randomChoice() {
  const choices = Object.keys(OPTIONS);
  return choices[Math.floor(Math.random() * choices.length)];
}

// A CPU nunca recebe a jogada atual antes de escolher. Nos níveis Normal e Difícil,
// ela observa somente as últimas jogadas do jogador e tenta responder ao padrão mais frequente.
const CPU_MEMORY = 10;

function getMachineChoice() {
  const difficulty = ui.difficulty.value;
  const recent = state.recentChoices;
  if (difficulty === 'easy' || recent.length < 3) return randomChoice();

  const counts = { rock: 0, paper: 0, scissors: 0 };
  recent.forEach((choice) => { counts[choice] += 1; });
  const highest = Math.max(counts.rock, counts.paper, counts.scissors);
  const mostUsed = Object.keys(counts).filter((choice) => counts[choice] === highest);
  const predicted = mostUsed[Math.floor(Math.random() * mostUsed.length)];
  const counter = Object.keys(OPTIONS).find((choice) => OPTIONS[choice].beats === predicted);

  if (difficulty === 'normal' && Math.random() < 0.55) return randomChoice();
  if (difficulty === 'hard' && Math.random() < 0.2) return randomChoice();
  return counter;
}

function getRoundResult(player, machine) {
  if (player === machine) return 'draw';
  return OPTIONS[player].beats === machine ? 'win' : 'loss';
}

function playSound(result) {
  if (!state.soundEnabled) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  try {
    if (!state.audioContext) state.audioContext = new AudioContextClass();
  } catch {
    return;
  }
  const context = state.audioContext;
  if (context.state === 'suspended') context.resume().catch(() => {});
  const noteSets = {
    win: [523, 659, 784], loss: [330, 262, 196], draw: [392, 440],
    reset: [659, 784], 'match-win': [523, 659, 784, 1047], 'match-loss': [392, 330, 262, 196]
  };
  const notes = noteSets[result] || noteSets.draw;
  const now = context.currentTime;
  notes.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = result === 'reset' ? 'sine' : 'triangle';
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(.0001, now + index * .09);
    const volume = result === 'reset' ? .04 : result.startsWith('match-') ? .065 : .055;
    const duration = result.startsWith('match-') ? .23 : result === 'reset' ? .2 : .17;
    gain.gain.exponentialRampToValueAtTime(volume, now + index * .09 + .02);
    gain.gain.exponentialRampToValueAtTime(.0001, now + index * .09 + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now + index * .09);
    oscillator.stop(now + index * .09 + (result.startsWith('match-') ? .24 : result === 'reset' ? .21 : .18));
  });
}

function setMessage(title, description, result = '') {
  ui.message.className = `round-message${result ? ` is-${result}` : ''}`;
  ui.message.querySelector('.message-icon').textContent = ({ win: '🎉', loss: '💥', draw: '🤝' })[result] || '✨';
  ui.message.querySelector('strong').textContent = title;
  ui.message.querySelector('small').textContent = description;
}

function saveCareer() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.career)); }
  catch { showToast('Não foi possível salvar o progresso neste navegador.'); }
}

function savePreferences() {
  const preferences = {
    soundEnabled: state.soundEnabled,
    theme: document.body.dataset.theme || 'party',
    customColor: document.body.dataset.customColor || '',
    backgroundUrl: state.backgroundUrl || '',
    accentColor: document.body.dataset.customAccent || '',
    matchMode: ui.mode.value,
    difficulty: ui.difficulty.value
  };
  try { localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences)); }
  catch { showToast('Não foi possível salvar esta personalização.'); }
}

function applyTheme(theme, resetAccent = false) {
  document.body.dataset.theme = theme;
  if (resetAccent) {
    delete document.body.dataset.customAccent;
    document.body.style.removeProperty('--custom-accent');
    $('#accent-color').value = '#e74747';
  }
  delete document.body.dataset.customColor;
  document.body.classList.remove('custom-background');
  document.body.style.backgroundColor = '';
  document.body.style.backgroundImage = '';
  $('#background-color').value = '#f5c94b';
  $('#background-upload').value = '';
  state.backgroundUrl = null;
  savePreferences();
}

function loadPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFERENCES_KEY) || '{}');
    state.soundEnabled = saved.soundEnabled === true;
    ui.sound.setAttribute('aria-pressed', String(state.soundEnabled));
    ui.sound.querySelector('span').textContent = state.soundEnabled ? 'Som ligado' : 'Som desligado';
    ui.sound.setAttribute('aria-label', state.soundEnabled ? 'Desativar sons' : 'Ativar sons');
    if (['party', 'candy', 'ocean', 'lavender', 'night'].includes(saved.theme)) document.body.dataset.theme = saved.theme;
    if (typeof saved.accentColor === 'string' && /^#[0-9a-f]{6}$/i.test(saved.accentColor)) {
      document.body.dataset.customAccent = saved.accentColor;
      document.body.style.setProperty('--custom-accent', saved.accentColor);
      $('#accent-color').value = saved.accentColor;
    }
    if (['3', '5', '0'].includes(String(saved.matchMode))) ui.mode.value = String(saved.matchMode);
    if (['easy', 'normal', 'hard'].includes(saved.difficulty)) ui.difficulty.value = saved.difficulty;
    if (typeof saved.customColor === 'string' && /^#[0-9a-f]{6}$/i.test(saved.customColor)) {
      document.body.dataset.customColor = saved.customColor;
      document.body.style.backgroundColor = saved.customColor;
      $('#background-color').value = saved.customColor;
    }
    if (typeof saved.backgroundUrl === 'string' && saved.backgroundUrl.startsWith('data:image/')) {
      state.backgroundUrl = saved.backgroundUrl;
      document.body.classList.add('custom-background');
      $('#background-color').value = '#f5c94b';
      document.body.style.backgroundImage = `linear-gradient(#102b5730,#102b5730),url("${saved.backgroundUrl}")`;
    }
  } catch { /* Preferências inválidas são ignoradas; o jogo continua normalmente. */ }
}

function loadCareer() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== 'object') return;
    for (const key of ['wins', 'losses', 'draws', 'bestStreak', 'currentStreak']) {
      if (Number.isSafeInteger(saved[key]) && saved[key] >= 0) state.career[key] = saved[key];
    }
    for (const key of ['choices', 'winsByChoice']) {
      if (saved[key] && typeof saved[key] === 'object') {
        for (const choice of Object.keys(OPTIONS)) {
          if (Number.isSafeInteger(saved[key][choice]) && saved[key][choice] >= 0) state.career[key][choice] = saved[key][choice];
        }
      }
    }
    if (Array.isArray(saved.unlocked)) state.career.unlocked = saved.unlocked.filter((id) => ACHIEVEMENTS.some((item) => item.id === id));
  } catch { try { localStorage.removeItem(STORAGE_KEY); } catch { /* Armazenamento indisponível: o jogo segue sem persistência. */ } }
}

function showToast(message) {
  ui.toast.textContent = message;
  ui.toast.classList.add('show');
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => ui.toast.classList.remove('show'), 2600);
}

function checkAchievements() {
  const career = state.career;
  const totalWins = career.wins;
  const allCardsUsedToWin = Object.values(career.winsByChoice).every((count) => count > 0);
  const checks = {
    'first-win': totalWins >= 1,
    'streak-3': career.currentStreak >= 3,
    'ten-wins': totalWins >= 10,
    'all-cards': allCardsUsedToWin,
    'streak-5': career.currentStreak >= 5
  };
  const newlyUnlocked = ACHIEVEMENTS.filter((achievement) => {
    if (!checks[achievement.id] || career.unlocked.includes(achievement.id)) return false;
    career.unlocked.push(achievement.id);
    return true;
  });
  if (newlyUnlocked.length === 1) {
    const achievement = newlyUnlocked[0];
    showToast(`Conquista desbloqueada: ${achievement.title}! ${achievement.icon}`);
  } else if (newlyUnlocked.length > 1) {
    showToast(`${newlyUnlocked.length} novas conquistas desbloqueadas! ${newlyUnlocked.map((item) => item.icon).join(' ')}`);
  }
}

function renderAchievements() {
  ui.achievementCount.textContent = `${state.career.unlocked.length}/${ACHIEVEMENTS.length}`;
  ui.achievementList.innerHTML = ACHIEVEMENTS.map((item) => {
    const unlocked = state.career.unlocked.includes(item.id);
    return `<li class="achievement${unlocked ? ' unlocked' : ''}"><span aria-hidden="true">${item.icon}</span><div><strong>${item.title}</strong><small>${item.description}</small></div><i aria-label="${unlocked ? 'Conquista desbloqueada' : 'Conquista bloqueada'}">${unlocked ? '✓' : '🔒'}</i></li>`;
  }).join('');
}

function renderHistory() {
  ui.historyCount.textContent = `${state.match.history.length}/${MAX_HISTORY}`;
  if (!state.match.history.length) {
    ui.history.innerHTML = '<li class="history-empty">Suas jogadas aparecerão aqui.</li>';
    return;
  }
  ui.history.innerHTML = state.match.history.map((item, index) => `
    <li class="history-item"><span class="history-number">${String(state.match.rounds - index).padStart(2, '0')}</span>
    <span class="history-match">${OPTIONS[item.player].emoji} ${OPTIONS[item.player].label}<small>vs. ${OPTIONS[item.machine].emoji} ${OPTIONS[item.machine].label}</small></span>
    <span class="history-result ${item.result}">${({ win: 'VITÓRIA', loss: 'DERROTA', draw: 'EMPATE' })[item.result]}</span></li>`).join('');
}

function renderStats() {
  const career = state.career;
  const played = career.wins + career.losses + career.draws;
  const decisiveRounds = career.wins + career.losses;
  const rate = decisiveRounds ? Math.round((career.wins / decisiveRounds) * 100) : 0;
  ui.winRate.textContent = `${rate}%`;
  ui.rateFill.style.width = `${rate}%`;
  ui.wins.textContent = career.wins;
  ui.draws.textContent = career.draws;
  ui.losses.textContent = career.losses;
  ui.bestStreak.textContent = career.bestStreak;
  const favorite = Object.entries(career.choices).sort((a, b) => b[1] - a[1])[0];
  ui.favoriteChoice.textContent = played && favorite[1] > 0 ? `${OPTIONS[favorite[0]].emoji} ${OPTIONS[favorite[0]].label}` : '—';
  renderAchievements();
}

function renderMatch() {
  const match = state.match;
  ui.playerScore.textContent = match.player;
  ui.machineScore.textContent = match.machine;
  ui.roundCount.textContent = `RODADA ${String(match.rounds + 1).padStart(2, '0')}`;
  document.querySelectorAll('[data-choice]').forEach((button) => { button.disabled = match.over; });
  renderHistory();
}

function render() { renderMatch(); renderStats(); }

function resetRoundDisplay() {
  ui.playerFighter.className = 'fighter fighter--player';
  ui.machineFighter.className = 'fighter fighter--cpu';
  ui.playerHand.textContent = '?';
  ui.machineHand.textContent = '?';
  ui.playerChoice.textContent = 'SUA CARTA';
  ui.machineChoice.textContent = 'CARTA DA CPU';
}

function playRound(playerChoice) {
  if (state.match.over || !OPTIONS[playerChoice]) return;
  const machineChoice = getMachineChoice();
  const result = getRoundResult(playerChoice, machineChoice);
  const match = state.match;
  const career = state.career;

  match.rounds += 1;
  career.choices[playerChoice] += 1;
  state.recentChoices.push(playerChoice);
  state.recentChoices = state.recentChoices.slice(-CPU_MEMORY);
  if (result === 'win') {
    match.player += 1;
    career.wins += 1;
    career.winsByChoice[playerChoice] += 1;
    career.currentStreak += 1;
    career.bestStreak = Math.max(career.bestStreak, career.currentStreak);
  } else if (result === 'loss') {
    match.machine += 1;
    career.losses += 1;
    career.currentStreak = 0;
  } else {
    match.draws += 1;
    career.draws += 1;
    career.currentStreak = 0;
  }

  match.history.unshift({ player: playerChoice, machine: machineChoice, result });
  match.history = match.history.slice(0, MAX_HISTORY);
  ui.playerHand.textContent = OPTIONS[playerChoice].emoji;
  ui.machineHand.textContent = OPTIONS[machineChoice].emoji;
  ui.playerChoice.textContent = OPTIONS[playerChoice].label.toUpperCase();
  ui.machineChoice.textContent = OPTIONS[machineChoice].label.toUpperCase();
  ui.playerFighter.className = `fighter fighter--player reveal ${result === 'win' ? 'is-winner' : result === 'loss' ? 'is-loser' : 'is-draw'}`;
  ui.machineFighter.className = `fighter fighter--cpu reveal ${result === 'loss' ? 'is-winner' : result === 'win' ? 'is-loser' : 'is-draw'}`;

  const messages = {
    win: ['Você venceu a rodada!', `${OPTIONS[playerChoice].label} vence ${OPTIONS[machineChoice].label}. Mandou bem!`],
    loss: ['A CPU levou essa!', `${OPTIONS[machineChoice].label} vence ${OPTIONS[playerChoice].label}. Tente outra carta!`],
    draw: ['Deu empate!', 'As duas escolhas foram iguais. Bora de novo?']
  };
  setMessage(messages[result][0], messages[result][1], result);
  playSound(result);
  checkAchievements();
  render();
  saveCareer();
  checkMatchEnd();
}

function checkMatchEnd() {
  const target = Number(ui.mode.value);
  if (!target || state.match.over) return;
  const winsNeeded = Math.ceil(target / 2);
  if (state.match.player < winsNeeded && state.match.machine < winsNeeded) return;
  state.match.over = true;
  renderMatch();
  const playerWon = state.match.player > state.match.machine;
  playSound(playerWon ? 'match-win' : 'match-loss');
  showEndDialog();
}

function showEndDialog() {
  const playerWon = state.match.player > state.match.machine;
  ui.endSymbol.textContent = playerWon ? '🏆' : '🤖';
  ui.endTitle.textContent = playerWon ? 'Você é o campeão!' : 'A CPU venceu!';
  ui.endDescription.textContent = playerWon ? 'A arena é sua! Preparado para defender o título?' : 'Foi por pouco! Uma revanche pode mudar tudo.';
  ui.finalPlayer.textContent = state.match.player;
  ui.finalMachine.textContent = state.match.machine;
  if (!ui.dialog.open) ui.dialog.showModal();
}

function resetGame() {
  if (ui.dialog.open) ui.dialog.close();
  state.match = { player: 0, machine: 0, draws: 0, rounds: 0, history: [], over: false };
  resetRoundDisplay();
  setMessage('É sua vez!', 'Escolha uma carta para começar a partida.');
  playSound('reset');
  renderMatch();
}

document.querySelectorAll('[data-choice]').forEach((button) => button.addEventListener('click', () => playRound(button.dataset.choice)));
ui.reset.addEventListener('click', resetGame);
ui.mode.addEventListener('change', () => { resetGame(); savePreferences(); showToast('Formato de partida atualizado.'); });
ui.difficulty.addEventListener('change', () => { savePreferences(); showToast(`Dificuldade alterada para ${ui.difficulty.selectedOptions[0].text}.`); });
ui.playAgain.addEventListener('click', resetGame);
// Fechar a tela final de qualquer jeito (inclusive com Esc) começa uma nova partida.
ui.dialog.addEventListener('close', () => { if (state.match.over) resetGame(); });
ui.sound.addEventListener('click', () => {
  state.soundEnabled = !state.soundEnabled;
  ui.sound.setAttribute('aria-pressed', String(state.soundEnabled));
  ui.sound.querySelector('span').textContent = state.soundEnabled ? 'Som ligado' : 'Som desligado';
  ui.sound.setAttribute('aria-label', state.soundEnabled ? 'Desativar sons' : 'Ativar sons');
  savePreferences();
  if (state.soundEnabled) playSound('draw');
});
document.querySelectorAll('.theme-swatches [data-theme]').forEach((button) => button.addEventListener('click', () => {
  applyTheme(button.dataset.theme);
  document.querySelectorAll('.theme-swatches [data-theme]').forEach((swatch) => swatch.setAttribute('aria-pressed', String(swatch === button)));
  showToast('Tema atualizado!');
}));

$('#background-color').addEventListener('input', (event) => {
  const color = event.target.value;
  document.body.dataset.theme = 'party';
  document.body.dataset.customColor = color;
  document.body.style.backgroundColor = color;
  document.body.style.backgroundImage = 'radial-gradient(#173b7518 1.5px,transparent 1.5px)';
  document.body.classList.remove('custom-background');
  $('#background-upload').value = '';
  document.querySelectorAll('.theme-swatches [data-theme]').forEach((swatch) => swatch.setAttribute('aria-pressed', 'false'));
  state.backgroundUrl = null;
  savePreferences();
});

$('#accent-color').addEventListener('input', (event) => {
  const color = event.target.value;
  document.body.dataset.customAccent = color;
  document.body.style.setProperty('--custom-accent', color);
  savePreferences();
});

$('#background-upload').addEventListener('change', (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5_000_000) {
    showToast('Escolha PNG, JPG ou WEBP de até 5 MB.');
    event.target.value = '';
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      // Reduz dimensões e qualidade para evitar exceder a cota do localStorage.
      const maxDimension = 1280;
      const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext('2d');
      if (!context) {
        showToast('Seu navegador não conseguiu processar essa imagem.');
        return;
      }
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const optimizedImage = canvas.toDataURL('image/webp', 0.7);
      if (optimizedImage.length > 1_000_000) {
        showToast('Essa imagem ainda ficou muito grande. Escolha outra menor.');
        return;
      }
      state.backgroundUrl = optimizedImage;
      document.body.dataset.theme = 'party';
      document.body.classList.add('custom-background');
      $('#background-color').value = '#f5c94b';
      document.body.style.backgroundImage = `linear-gradient(#102b5720,#102b5720),url("${optimizedImage}")`;
      delete document.body.dataset.customColor;
      document.querySelectorAll('.theme-swatches [data-theme]').forEach((swatch) => swatch.setAttribute('aria-pressed', 'false'));
      savePreferences();
      showToast('Seu fundo foi aplicado e salvo neste navegador!');
    };
    image.onerror = () => showToast('Não foi possível abrir essa imagem.');
    image.src = String(reader.result);
  };
  reader.onerror = () => showToast('Não foi possível carregar essa imagem.');
  reader.readAsDataURL(file);
});

$('#clear-background').addEventListener('click', () => {
  applyTheme('party');
  document.querySelectorAll('.theme-swatches [data-theme]').forEach((swatch) => swatch.setAttribute('aria-pressed', String(swatch.dataset.theme === 'party')));
  $('#background-color').value = '#f5c94b';
  $('#accent-color').value = '#e74747';
  delete document.body.dataset.customAccent;
  document.body.style.removeProperty('--custom-accent');
  $('#background-upload').value = '';
  savePreferences();
  showToast('Aparência padrão restaurada.');
});

function askConfirmation() {
  return new Promise((resolve) => {
    const dialog = ui.confirmDialog;
    dialog.returnValue = '';
    dialog.addEventListener('close', () => resolve(dialog.returnValue === 'confirm'), { once: true });
    dialog.showModal();
  });
}

$('#clear-progress').addEventListener('click', async () => {
  $('#background-menu').open = false;
  const confirmed = await askConfirmation();
  if (!confirmed) return;

  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(PREFERENCES_KEY);
    if (window.JokenpoPip) window.JokenpoPip.clearStorage();
    localStorage.removeItem(HELP_SEEN_KEY);
  } catch {
    showToast('Não foi possível apagar os dados salvos neste navegador.');
    return;
  }

  state.career = freshCareer();
  state.soundEnabled = false;
  state.backgroundUrl = null;
  if (state.audioContext && state.audioContext.state !== 'closed') state.audioContext.close();
  state.audioContext = null;
  ui.sound.setAttribute('aria-pressed', 'false');
  ui.sound.setAttribute('aria-label', 'Ativar sons');
  ui.sound.querySelector('span').textContent = 'Som desligado';
  ui.mode.value = '5';
  ui.difficulty.value = 'normal';
  applyTheme('party', true);
  $('#background-color').value = '#f5c94b';
  $('#accent-color').value = '#e74747';
  $('#background-upload').value = '';
  document.querySelectorAll('.theme-swatches [data-theme]').forEach((swatch) => {
    swatch.setAttribute('aria-pressed', String(swatch.dataset.theme === 'party'));
  });
  if (window.JokenpoPip) window.JokenpoPip.reset(false);
  resetGame();
  render();
  saveCareer();
  savePreferences();
  showToast('Tudo zerado! Sua arena está pronta para recomeçar.');
});

document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || ui.dialog.open) return;
  const shortcuts = { '1': 'rock', '2': 'paper', '3': 'scissors' };
  if (shortcuts[event.key] && !['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) playRound(shortcuts[event.key]);
});

loadCareer();
loadPreferences();
const activeTheme = document.body.dataset.theme || 'party';
document.querySelectorAll('.theme-swatches [data-theme]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.theme === activeTheme)));
resetRoundDisplay();
render();

/* ---------- Botão flutuante de ajuda ---------- */
const HELP_SEEN_KEY = 'jokenpo-party-help-seen-v1';
const helpFab = $('#help-fab');
try {
  if (!localStorage.getItem(HELP_SEEN_KEY)) helpFab.classList.add('help-fab--new');
} catch { /* Sem armazenamento: o botão só não destaca a primeira visita. */ }
helpFab.addEventListener('click', () => {
  try { localStorage.setItem(HELP_SEEN_KEY, '1'); } catch { /* Sem armazenamento: ignora. */ }
});
