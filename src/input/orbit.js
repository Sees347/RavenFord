import { fieldRules, followRules } from '../config/rules.js';
import { pointer, keys } from '../core/controls.js';
import { clamp } from '../core/math.js';
import { game } from '../core/state.js';
import { spinDeck } from '../deck/camera.js';
import { deckState } from '../deck/state.js';
import { bindMouseLook } from './mouse-look.js';
import { stage } from '../render/context.js';
import { switchView } from '../ui/view.js';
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
  // Listen on the board wrapper so flags and the tactical overlay also receive wheel input.
  stage.parentElement.addEventListener('wheel', (e) => {
    const a = game.actor;
    if (!a || !e.deltaY || e.ctrlKey || e.metaKey || panels.dialog || panels.menuOpen ||
        deckState.duel || !['ready','play'].includes(game.mode)) return;
    e.preventDefault();
    if (a.down || a.transfer || pointer.drag) return;
    const pixels = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 800 : 1);
    const near = a.deck ? 2.55 : fieldRules.near;
    const far = a.deck ? 4.32 : fieldRules.far;
    if (game.map) {
      // Small touchpad rebounds should not close the map.
      if (pixels > 0 || e.timeStamp - (a.wheelTime ?? 0) > 220) a.pull = 0;
      a.wheelTime = e.timeStamp;
      if (pixels > 0) return;
      a.pull = (a.pull || 0) - pixels;
      if (a.pull < 28) return;
      a.zoom = clamp(a.zoom - clamp(a.pull * .003, .28, .65), near, far);
      switchView(false);
      return;
    }
    a.zoom = clamp(a.zoom + pixels * .003, near, far);
    if (pixels > 0 && a.zoom >= far - 1e-6) {
      a.zoom = far;
      switchView(true);
    }
  }, { passive: false });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
}

export { bindOrbit };
