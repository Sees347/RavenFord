import { toggleLesson } from '../ui/lesson.js';
import { interact } from '../actor/boarding.js';
import { audioToggle, sound } from '../audio/mixer.js';
import { notify } from '../core/feedback.js';
import { game } from '../core/state.js';
import { offerDeck } from '../deck/encounter.js';
import { deckState } from '../deck/state.js';
import { stage } from '../render/context.js';
import { charge, gate, start } from '../strategy/orders.js';
import { quickOrder } from '../strategy/quick.js';
import { choose, close, dismiss, help, menu, pause, reset, resetPrompt, tabs } from '../ui/dialogs.js';
import { $ } from '../ui/dom.js';
import { panels, ratios } from '../ui/state.js';
import { switchView, toggleStrike } from '../ui/view.js';

function bindActions() {
  $('orderToggle').onclick = toggleLesson;
  $('orderAction').onclick = () => {
    if (!panels.dialog && !panels.menuOpen && !deckState.duel) {
      if ($('orderAction').dataset.key === 'F') interact();
      else switchView();
    }
  };
  $('practice').onclick = () => {
    if (
      !panels.menuOpen &&
      !panels.dialog &&
      !deckState.duel &&
      !game.actor.transfer &&
      game.level === 1
    )
      offerDeck(0, true, true);
  };
  $('embarkKey').onclick = () => {
    if (!panels.dialog && !panels.menuOpen) interact();
  };
  $('skipDeck').onclick = () => {
    if (game.level === 1 && game.ship.team === 1) {
      game.actor.drilled = true;
      notify('继续指挥 · 登船为可选操作', 'page');
    }
  };
  $('fieldStrike').onclick = () => toggleStrike();
  $('fieldRush').onclick = () => charge();
  $('fast').onclick = () => quickOrder();
  $('switchMap').onclick = () => switchView(true);
  $('brand').onclick = () => menu(!panels.menuOpen);
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (panels.menuOpen && !e.target.closest('#brand,.chapters')) {
        menu(false);
        if (e.target === stage) e.stopPropagation();
      }
    },
    true,
  );
  tabs.forEach((button, i) => (button.onclick = () => choose(i + 1)));
  $('audio').onclick = audioToggle;
  $('help').onclick = help;
  $('pause').onclick = pause;
  $('reset').onclick = resetPrompt;
  $('follow').onclick = () => switchView(false);
  $('strike').onclick = toggleStrike;
  $('gate').onclick = $('fieldGate').onclick = gate;
  $('rush').onclick = charge;
  ratios.forEach(
    (b, i) =>
      (b.onclick = () => {
        if (game.level !== 1) {
          game.ratio = i;
          sound('ratio');
        }
      }),
  );
  $('start').onclick = () => (game.mode === 'ready' ? start() : pause());
  $('again').onclick = () => (panels.panelKind === 'pause' ? resetPrompt() : dismiss());
  $('ok').onclick = () => {
    if (panels.panelKind === 'switch') reset(panels.pending);
    else if (panels.panelKind === 'reset') reset();
    else if (panels.panelKind === 'win' && game.level < tabs.length) reset(game.level + 1);
    else if (panels.panelKind === 'win' || panels.panelKind === 'loss') {
      reset();
      start();
    } else close();
  };
}

export { bindActions };
