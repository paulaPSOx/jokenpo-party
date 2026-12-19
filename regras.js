'use strict';

// Aplica na página de regras o mesmo tema e as mesmas cores escolhidos no jogo.
const PREFERENCES_KEY = 'jokenpo-party-preferences-v1';

try {
  const saved = JSON.parse(localStorage.getItem(PREFERENCES_KEY) || '{}');
  const isColor = (value) => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);

  if (['party', 'candy', 'ocean', 'lavender', 'night'].includes(saved.theme)) document.body.dataset.theme = saved.theme;
  if (isColor(saved.accentColor)) {
    document.body.dataset.customAccent = saved.accentColor;
    document.body.style.setProperty('--custom-accent', saved.accentColor);
  }
  if (isColor(saved.customColor)) document.body.style.backgroundColor = saved.customColor;
  if (typeof saved.backgroundUrl === 'string' && saved.backgroundUrl.startsWith('data:image/')) {
    document.body.classList.add('custom-background');
    document.body.style.backgroundImage = `linear-gradient(#102b5730,#102b5730),url("${saved.backgroundUrl}")`;
  }
} catch { /* Sem preferências salvas ou armazenamento indisponível: vale o tema padrão. */ }
