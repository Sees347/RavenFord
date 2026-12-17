import { syncMouseLook } from '../input/mouse-look.js';
import { sound } from '../audio/mixer.js';
import { clearSelection, setView } from '../core/controls.js';
import { game } from '../core/state.js';
import { over, stage, useCamera } from '../render/context.js';
import { canStrike } from '../strategy/orders.js';
import { $ } from './dom.js';
import { updateMarkers } from './markers.js';
import { change } from './projection.js';
import { panels } from './state.js';

function switchView(map = !game.map, quiet = false) {
  if (!panels.menuOpen && !panels.dialog) setView(map, quiet);
}

function viewChanged(map, quiet) {
  document.body.classList.toggle('field', !map);
  stage.style.cursor = map ? 'default' : '';
  syncMouseLook(!map && !quiet);
  change($('follow').firstElementChild, '返回前线');
  $('follow').title = '向前滚动滚轮或按 Tab 返回前线';
  if (!quiet) {
    sound('page');
    stage.animate(
      [
        {
          opacity: 0.62,
        },
        {
          opacity: 1,
        },
      ],
      {
        duration: 200,
      },
    );
  }
  // Reproject before the next event, even if the next frame is slow.
  if (map) {
    useCamera(over);
    over.updateMatrixWorld();
    updateMarkers();
  }
}

function toggleStrike() {
  if (game.aim) {
    clearSelection();
    return;
  }
  if (!canStrike()) return;
  if (!game.map) switchView(true);
  clearSelection();
  game.aim = true;
  sound('select');
}

export { switchView, toggleStrike, viewChanged };
