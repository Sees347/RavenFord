// 持续按键、拖选与视角状态。浏览器事件在 input 中绑定。

import { presentation } from './presentation.js';
import { game } from './state.js';

export const viewOptions = { follow: true };
const keys = new Set();
const pointer = {
  drag: null,
  hover: -1,
};

function clearKeys() {
  keys.clear();
  if (game.actor) {
    game.actor.held = false;
    game.actor.steering = null;
  }
  if (game.actor) game.actor.vx = game.actor.vz = game.actor.speed = game.actor.move = 0;
}

function clearSelection() {
  game.aim = false;
  game.unitId = null;
  pointer.drag = null;
  game.selected = [];
  pointer.hover = -1;
}

function setView(map, quiet = true) {
  if (!game.actor || !['ready', 'play'].includes(game.mode)) return;
  if (!map && game.actor.down) return;
  game.actor.slash = 0;
  game.actor.pull = 0;
  clearSelection();
  clearKeys();
  presentation.resetCamera();
  game.map = map;
  game.actor.seenMap ||= map;
  presentation.viewChanged(map, quiet);
}

export { clearKeys, clearSelection, keys, pointer, setView };
