'use strict';

/* Pip arrastável, compartilhado pela página do jogo e pela página de regras. */
(() => {
  if (!document.querySelector('#pip') || !document.querySelector('#pip-handle')) return;
  const PIP_KEYS = ['jokenpo-party-pip-v1', 'jokenpo-party-pip-regras-v1'];
  const PIP_KEY = document.body.classList.contains('rules-page') ? PIP_KEYS[1] : PIP_KEYS[0];
  const $ = (selector) => document.querySelector(selector);
  const PIP_PHRASES = ['BORA JOGAR? ✦', 'CUIDADO COM A CPU! ✦', 'ME LEVA PRA PASSEAR! ✦', 'EU TORÇO POR VOCÊ! ✦'];
  const PIP_DEFAULT_CAPTION = ($('#pip-caption').textContent || '').trim();
  const pip = { box: $('#pip'), handle: $('#pip-handle'), caption: $('#pip-caption'), x: 0, y: 0, drag: null, captionTimer: null, returnTimer: null };

  function pipBounds() {
    // Posição natural do Pip (sem o deslocamento atual), em coordenadas da página.
    const rect = pip.box.getBoundingClientRect();
    const left = rect.left + window.scrollX - pip.x;
    const top = rect.top + window.scrollY - pip.y;
    const pageWidth = document.documentElement.clientWidth;
    const pageHeight = Math.max(document.body.offsetHeight, window.innerHeight);
    return { minX: -left, maxX: pageWidth - rect.width - left, minY: -top, maxY: pageHeight - rect.height - top };
  }

  function setPipPosition(x, y, save = false) {
    const bounds = pipBounds();
    pip.x = Math.round(Math.min(Math.max(x, bounds.minX), Math.max(bounds.minX, bounds.maxX)));
    pip.y = Math.round(Math.min(Math.max(y, bounds.minY), Math.max(bounds.minY, bounds.maxY)));
    pip.box.style.setProperty('--pip-x', `${pip.x}px`);
    pip.box.style.setProperty('--pip-y', `${pip.y}px`);
    if (save) savePip();
  }

  function savePip() {
    try {
      if (pip.x === 0 && pip.y === 0) localStorage.removeItem(PIP_KEY);
      else localStorage.setItem(PIP_KEY, JSON.stringify({ x: pip.x, y: pip.y }));
    } catch { /* Sem armazenamento: o Pip simplesmente não lembra onde foi deixado. */ }
  }

  function loadPip() {
    try {
      const saved = JSON.parse(localStorage.getItem(PIP_KEY));
      if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) setPipPosition(saved.x, saved.y);
    } catch { /* Posição inválida é ignorada. */ }
  }

  function pipSay(text, duration = 1800) {
    pip.caption.textContent = text;
    window.clearTimeout(pip.captionTimer);
    if (duration) pip.captionTimer = window.setTimeout(() => { pip.caption.textContent = PIP_DEFAULT_CAPTION; }, duration);
  }

  function resetPip(animate = true) {
    window.clearTimeout(pip.returnTimer);
    if (animate) {
      pip.box.classList.add('is-returning');
      pip.returnTimer = window.setTimeout(() => pip.box.classList.remove('is-returning'), 500);
    }
    setPipPosition(0, 0, true);
  }

  function pipDragMove() {
    const drag = pip.drag;
    if (!drag) return;
    const dx = (drag.clientX + window.scrollX) - (drag.startX + drag.startScrollX);
    const dy = (drag.clientY + window.scrollY) - (drag.startY + drag.startScrollY);
    if (!drag.moved && Math.hypot(dx, dy) > 4) {
      drag.moved = true;
      pip.box.classList.add('is-dragging');
      pipSay('UIIII! ✦', 0);
    }
    if (drag.moved) setPipPosition(drag.originX + dx, drag.originY + dy);
  }

  // Enquanto arrasta perto da borda da tela, a página rola sozinha (essencial no celular).
  function pipAutoScroll() {
    const drag = pip.drag;
    if (!drag) return;
    const edge = 64;
    let speed = 0;
    if (drag.moved && drag.clientY < edge) speed = -Math.ceil((edge - drag.clientY) / 5);
    else if (drag.moved && drag.clientY > window.innerHeight - edge) speed = Math.ceil((drag.clientY - (window.innerHeight - edge)) / 5);
    if (speed) { window.scrollBy(0, speed); pipDragMove(); }
    drag.frame = window.requestAnimationFrame(pipAutoScroll);
  }

  function endPipDrag(event) {
    const drag = pip.drag;
    if (!drag || (event && event.pointerId !== drag.id)) return;
    window.cancelAnimationFrame(drag.frame);
    pip.drag = null;
    pip.box.classList.remove('is-dragging');
    if (drag.moved) { savePip(); pipSay('BOA! ✦'); }
    else if (event && event.type === 'pointerup') pipSay(PIP_PHRASES[Math.floor(Math.random() * PIP_PHRASES.length)]);
    else pipSay(PIP_DEFAULT_CAPTION, 0);
  }

  pip.handle.addEventListener('pointerdown', (event) => {
    if (pip.drag || (event.pointerType === 'mouse' && event.button !== 0)) return;
    window.clearTimeout(pip.returnTimer);
    pip.box.classList.remove('is-returning');
    pip.handle.setPointerCapture(event.pointerId);
    pip.drag = {
      id: event.pointerId, startX: event.clientX, startY: event.clientY, clientX: event.clientX, clientY: event.clientY,
      startScrollX: window.scrollX, startScrollY: window.scrollY, originX: pip.x, originY: pip.y, moved: false, frame: 0
    };
    pip.drag.frame = window.requestAnimationFrame(pipAutoScroll);
  });
  pip.handle.addEventListener('pointermove', (event) => {
    if (!pip.drag || event.pointerId !== pip.drag.id) return;
    pip.drag.clientX = event.clientX;
    pip.drag.clientY = event.clientY;
    pipDragMove();
  });
  pip.handle.addEventListener('pointerup', endPipDrag);
  pip.handle.addEventListener('pointercancel', endPipDrag);
  pip.handle.addEventListener('lostpointercapture', endPipDrag);
  pip.handle.addEventListener('dragstart', (event) => event.preventDefault());
  pip.handle.addEventListener('contextmenu', (event) => { if (pip.drag) event.preventDefault(); });
  pip.handle.addEventListener('dblclick', () => { resetPip(); pipSay('VOLTEI PRA CASA! ✦'); });
  pip.handle.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 64 : 16;
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (event.key === 'Home') { event.preventDefault(); resetPip(); return; }
    if (!moves[event.key]) return;
    event.preventDefault();
    setPipPosition(pip.x + moves[event.key][0], pip.y + moves[event.key][1], true);
  });
  window.addEventListener('resize', () => setPipPosition(pip.x, pip.y, true));
  window.addEventListener('load', () => setPipPosition(pip.x, pip.y));
  loadPip();

  window.JokenpoPip = {
    reset: resetPip,
    clearStorage() {
      try { PIP_KEYS.forEach((key) => localStorage.removeItem(key)); } catch { /* Armazenamento indisponível. */ }
    }
  };

})();
