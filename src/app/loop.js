// 唯一的动画循环。正常战局和独立甲板战各自维护计时。

import { syncMouseLook } from '../input/mouse-look.js';
import { frameClock } from './clock.js';
import { fieldRules } from '../config/rules.js';
import { clearKeys, clearSelection } from '../core/controls.js';
import { clamp } from '../core/math.js';
import { fixedFrame } from '../core/session.js';
import { game } from '../core/state.js';
import { duelFrame } from '../deck/encounter.js';
import { deckState } from '../deck/state.js';
import { resetCamera } from '../render/camera.js';
import { adaptFrameCost } from '../render/context.js';
import { renderWorld } from '../render/frame.js';
import { result } from '../ui/dialogs.js';
import { updateHud } from '../ui/hud.js';
import { drawRoutes } from '../ui/routes.js';
import { panels } from '../ui/state.js';

function celebrate(ts, dt) {
  if (!game.celebrate) {
    game.celebrate = ts + 1150;
    syncMouseLook();
    clearKeys();
    clearSelection();
    game.map = false;
    document.body.classList.add('field');
    resetCamera();
    for (const selector of ['header', 'footer', '#game']) document.querySelector(selector).inert = true;
  }
  game.actor.clock += dt;
  renderWorld(game.actor.clock, dt);
  updateHud();
  if (ts >= game.celebrate) {
    game.celebrate = 0;
    result();
  }
}

function campaignFrame(ts, dt) {
  if (panels.dialog || panels.menuOpen) return;
  if (game.mode === 'win') return celebrate(ts, dt);

  frameClock.accum += dt;
  while (frameClock.accum >= fieldRules.step) {
    fixedFrame();
    // 追艇事件可能在本步进入甲板战，余下时间不能带回战役。
    if (deckState.duel) {
      frameClock.accum = 0;
      return;
    }
    frameClock.accum -= fieldRules.step;
  }
  renderWorld(game.actor.clock, dt);
  drawRoutes();
  updateHud();
  if (game.mode === 'loss') result();
}

export function loop(ts) {
  const dt = clamp((ts - frameClock.last) / 1000, 0, 0.25);
  frameClock.last = ts;
  adaptFrameCost(dt);
  if (deckState.duel) duelFrame(dt);
  else campaignFrame(ts, dt);
  requestAnimationFrame(loop);
}
