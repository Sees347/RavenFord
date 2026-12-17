import { gateDelay } from '../strategy/orders.js';
import { game } from '../core/state.js';
import { Three, camera, viewportHeight, viewportWidth } from '../render/context.js';
import { $ } from './dom.js';

const projected = new Three.Vector3();
function project(x, y, z) {
  const v = projected.set(x, y, z).project(camera);
  return [((1 + v.x) * viewportWidth) / 2, ((1 - v.y) * viewportHeight) / 2, v.z];
}

function place(el, x, y, z, dy = 0) {
  const pos = project(x, y, z);
  el.hidden =
    pos[2] > 1 ||
    pos[2] < -1 ||
    pos[0] < -10 ||
    pos[0] > viewportWidth + 10 ||
    pos[1] < -10 ||
    pos[1] > viewportHeight + 10;
  el.style.transform =
    'translate(' + Math.round(pos[0]) + 'px,' + Math.round(pos[1] + dy) + 'px) translate(-50%,-50%)';
  return pos;
}

function change(el, v) {
  if (el.textContent !== String(v)) el.textContent = v;
}

function eta(x) {
  return Math.max(0, Math.ceil((x - game.ship.x) / game.speed + gateDelay(x)));
}

function contents(id, text, accent = false) {
  const el = $(id);
  el.textContent = text;
  if (accent) {
    el.insertAdjacentHTML('afterbegin', '<i class="stud"></i>');
    el.insertAdjacentHTML('beforeend', '<i class="stud"></i>');
  }
}

export { change, contents, eta, place, project };
