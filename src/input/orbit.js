import { fieldRules, followRules } from '../config/rules.js';
import { clearKeys, keys } from '../core/controls.js';
import { clamp } from '../core/math.js';
import { game } from '../core/state.js';
import { stage } from '../render/context.js';
import { panels } from '../ui/state.js';

function turnView(x, y) {
  const a = game.actor;
  a.lock = null;
  a.manual = followRules.manualDelay;
  a.steering = null;
  a.yaw += x * 0.005;
  a.pitch = clamp(a.pitch + y * 0.004, -0.06, a.deck ? 0.335 : 0.62);
  a.looked = true;
}

function bindOrbit() {
  stage.addEventListener(
    'wheel',
    (e) => {
      if (panels.dialog || panels.menuOpen || game.map) return;
      e.preventDefault();
      game.actor.zoom = clamp(
        game.actor.zoom + e.deltaY * 0.0027,
        game.actor.deck ? 2.55 : fieldRules.near,
        game.actor.deck ? 4.32 : fieldRules.far,
      );
    },
    {
      passive: false,
    },
  );
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', clearKeys);
}

export { bindOrbit, turnView };
