import { fieldRules, followRules } from '../config/rules.js';
import { keys } from '../core/controls.js';
import { clamp } from '../core/math.js';
import { game } from '../core/state.js';
import { spinDeck } from '../deck/camera.js';
import { deckState } from '../deck/state.js';
import { bindMouseLook } from './mouse-look.js';
import { stage } from '../render/context.js';
import { panels } from '../ui/state.js';

function turnView(x, y) {
  const v = deckState.duel?.view;
  if (v) {
    // 演练开场自动对敌。手动锁定后，轻微的鼠标移动不会意外解锁。
    if (!v.lock || v.autoLock) spinDeck(v, x * 0.0065, y * followRules.mousePitch);
    return;
  }
  const a = game.actor;
  if (a.lock) return;
  a.manual = true;
  a.steering = null;
  a.yaw += x * followRules.mouseYaw;
  a.pitch = clamp(a.pitch + y * followRules.mousePitch, -0.06, a.deck ? 0.335 : 0.62);
  a.looked = true;
}

function bindOrbit() {
  bindMouseLook(turnView);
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
}

export { bindOrbit };
