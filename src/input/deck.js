import { audioToggle } from '../audio/mixer.js';
import { keys } from '../core/controls.js';
import { clamp } from '../core/math.js';
import { deckTarget, spinDeck, toggleFocus } from '../deck/camera.js';
import { pauseFight, resumeFight } from '../deck/encounter.js';
import { deckState } from '../deck/state.js';
import { $ } from '../ui/dom.js';

function bindDeck() {
  $('hearts').innerHTML = '<i></i>'.repeat(10);
  $('dPause').onclick = pauseFight;
  $('deckMode').oncontextmenu = (e) => e.preventDefault();
  $('deckMode').addEventListener('pointerdown', (e) => {
    if (!deckState.duel || deckState.duel.phase !== 'fight' || e.target.closest('button')) return;
    if (e.button === 0) {
      deckState.duel.left = true;
      deckState.duel.tap = 0.17;
    }
    if (e.button === 1) {
      e.preventDefault();
      toggleFocus(deckState.duel);
    }
    if (e.button === 2) {
      deckState.duel.right = true;
      deckState.duel.view.press = {
        x: e.clientX,
        y: e.clientY,
        orbit: false,
      };
      $('deckMode').setPointerCapture(e.pointerId);
    }
  });
  window.addEventListener('pointerup', (e) => {
    if (deckState.duel) {
      if (!e.button) deckState.duel.left = false;
      if (e.button === 2) {
        deckState.duel.right = false;
        deckState.duel.view.press = null;
      }
    }
  });
  window.addEventListener('pointercancel', () => {
    if (deckState.duel) {
      deckState.duel.left = deckState.duel.right = false;
      deckState.duel.view.press = null;
    }
  });
  $('deckMode').addEventListener('pointermove', (e) => {
    if (deckState.duel?.phase !== 'fight' || !deckState.duel.view.press) return;
    const v = deckState.duel.view,
      h = v.press;
    const dx = e.clientX - h.x,
      dy = e.clientY - h.y;
    if (!h.orbit && Math.hypot(dx, dy) < 6) return;
    h.orbit = true;
    h.x = e.clientX;
    h.y = e.clientY;
    deckState.duel.right = false;
    spinDeck(v, dx * 0.0065, dy * 0.004);
  });
  $('deckMode').addEventListener(
    'wheel',
    (e) => {
      if (deckState.duel?.phase !== 'fight') return;
      e.preventDefault();
      const v = deckState.duel.view;
      v.want = clamp(v.want + e.deltaY * 0.0023, 2.95, 4.28);
    },
    {
      passive: false,
    },
  );
  window.addEventListener('blur', pauseFight);
  window.addEventListener(
    'keydown',
    (e) => {
      if (!deckState.duel) return;
      const d = deckState.duel,
        k = e.code;
      e.stopImmediatePropagation();
      if (k === 'Tab') {
        e.preventDefault();
        (document.activeElement === $('dYes') && !$('dNo').hidden ? $('dNo') : $('dYes')).focus();
        return;
      }
      e.preventDefault();
      if (e.repeat) return;
      if (k === 'KeyM') {
        audioToggle();
        return;
      }
      if (d.phase === 'fight') {
        if (['Escape', 'KeyP', 'Space'].includes(k)) {
          pauseFight();
          return;
        }
        if (k === 'KeyQ') {
          toggleFocus(d);
          return;
        }
        if (k === 'KeyE' || k === 'KeyC') {
          deckTarget(d, true);
          return;
        }
        if (k === 'ShiftLeft' || k === 'ShiftRight') d.dodge = true;
        keys.add(k);
        if (k === 'KeyJ') d.tap = 0.18;
      } else if (k === 'Enter' || k === 'Space') {
        if (document.activeElement === $('dNo') && !$('dNo').hidden) $('dNo').click();
        else $('dYes').click();
      } else if (d.phase === 'pause' && ['Escape', 'KeyP'].includes(k)) resumeFight();
    },
    true,
  );
}

export { bindDeck };
