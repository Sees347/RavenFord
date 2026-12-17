import { cycle } from '../ui/companies.js';
import { interact } from '../actor/boarding.js';
import { audioToggle, quietBattle, sound } from '../audio/mixer.js';
import { toggleFollow } from '../actor/follow.js';
import { selectGiant } from '../combat/player.js';
import { clearKeys, clearSelection, keys } from '../core/controls.js';
import { game } from '../core/state.js';
import { pauseFight } from '../deck/encounter.js';
import { deckState } from '../deck/state.js';
import { charge, gate, start } from '../strategy/orders.js';
import { quickOrder } from '../strategy/quick.js';
import { dismiss, menu, pause, resetPrompt } from '../ui/dialogs.js';
import { $ } from '../ui/dom.js';
import { panels } from '../ui/state.js';
import { switchView, toggleStrike } from '../ui/view.js';

function bindKeyboard() {
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Tab' && !panels.dialog) e.preventDefault();
    if (e.repeat || !$('load').hidden || game.celebrate) return;
    if (e.code === 'Enter' && document.activeElement?.tagName === 'BUTTON') return;
    if (['Space', 'Enter'].includes(e.code)) e.preventDefault();
    if (e.code === 'KeyM') {
      audioToggle();
      return;
    }
    if (panels.menuOpen) {
      if (e.code === 'Escape' || e.code === 'Space') menu(false);
      return;
    }
    if (e.code === 'KeyR') {
      resetPrompt();
      return;
    }
    if (panels.dialog) {
      if (e.code === 'Escape') dismiss();
      else if (e.code === 'Space' || e.code === 'Enter') $('ok').click();
      return;
    }
    if (game.map && ['KeyA','KeyD','ShiftLeft','ShiftRight'].includes(e.code)) {
      if (game.actor.down || game.actor.transfer || deckState.duel) return;
      if (!e.code.startsWith('Shift')) start();
      keys.add(e.code);
      return;
    }
    if (!game.map && ['KeyA', 'KeyW', 'KeyS', 'KeyD', 'ShiftLeft', 'ShiftRight'].includes(e.code)) {
      if (!e.code.startsWith('Shift')) start();
      keys.add(e.code);
      return;
    }
    switch (e.code) {
      case 'KeyV':
        if (!game.map) toggleFollow();
        break;
      case 'KeyC':
        selectGiant(true);
        break;
      case 'Tab':
        switchView();
        break;
      case 'KeyQ':
        if (!game.map) {
          quickOrder();
          break;
        }
        cycle(-1);
        break;
      case 'KeyX':
        if (game.map && game.level !== 1) {
          game.ratio = (game.ratio + 1) % 3;
          sound('ratio');
        }
        break;
      case 'KeyG':
        toggleStrike();
        break;
      case 'KeyF':
        if (game.map) gate();
        else interact();
        break;
      case 'KeyH':
        gate();
        break;
      case 'KeyE':
        if (game.map) cycle(1);
        else charge();
        break;
      case 'KeyT':
        if (game.map) charge();
        break;
      case 'Escape':
        game.aim || game.selected.length || game.unitId != null ? clearSelection() : pause();
        break;
      case 'KeyP':
        pause();
        break;
      case 'Space':
      case 'Enter':
        $('start').click();
        break;
    }
  });
  document.addEventListener('visibilitychange', clearKeys);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (deckState.duel) {
        pauseFight();
        return;
      }
      if (game.mode === 'play' && !panels.dialog && !panels.menuOpen) pause();
      else quietBattle();
    }
  });
}

export { bindKeyboard };
