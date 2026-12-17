import { movementYaw, followHeading } from './follow.js';
import { walkDeck } from './navigation.js';
import { fieldRules } from '../config/rules.js';
import { landPoint, safe, bridgeAt } from '../core/collision.js';
import { keys } from '../core/controls.js';
import { PI, clamp, deltaAngle, distance, river } from '../core/math.js';
import { presentation } from '../core/presentation.js';
import { game } from '../core/state.js';

function orderPose(action, duration = 0.72) {
  const a = game.actor;
  if (a) {
    a.action = action;
    a.until = a.clock + duration;
  }
}

function travel(dt) {
  const a = game.actor;
  a.clock += dt;
  if (Math.floor(a.clock * 60) % 10 === 0)
    presentation.riverVolume(
      a.deck ? 0.09 : clamp(0.09 - Math.abs(a.z - river(a.x)) * 0.01, 0.022, 0.08),
    );
  const forward = Number(keys.has('KeyW')) - Number(keys.has('KeyS'));
  const side = Number(keys.has('KeyD')) - Number(keys.has('KeyA'));
  const move = !a.down && !a.transfer;
  const v = move
    ? (keys.has('ShiftLeft') || keys.has('ShiftRight') ? fieldRules.run : fieldRules.walk) /
      Math.max(1, Math.hypot(side, forward))
    : 0;
  const basis = game.map ? 0 : movementYaw(a, forward, side, dt);
  const sn = Math.sin(basis),
    cs = Math.cos(basis),
    k = 1 - Math.exp(-fieldRules.accel * dt);
  a.vx += ((sn * forward + cs * side) * v - a.vx) * k;
  a.vz += ((-cs * forward + sn * side) * v - a.vz) * k;
  let dx = a.vx * dt,
    dz = a.vz * dt;
  if (a.lock && !game.map) {
    const d = distance(a, a.lock) || 1,
      x = (a.lock.x - a.x) / d,
      z = (a.lock.z - a.z) / d;
    const k = Math.max(0, dx * x + dz * z - Math.max(0, d - 0.96));
    dx -= x * k;
    dz -= z * k;
  }
  let step = 0;
  if (a.deck) step = walkDeck(a, dx, dz);
  else if (Math.abs(dx) + Math.abs(dz) > 0.00001) {
    const q = landPoint(a.x + dx, a.z + dz, 0);
    if (safe(q) && distance(a, q) < 0.14) {
      step = distance(a, q);
      a.x = q.x;
      a.z = q.z;
      a.bank = a.z >= river(a.x) ? 1 : -1;
    }
  }
  a.speed = step / dt;
  a.walked += step;
  if (a.speed > 0.05 && (game.map || !a.lock) && !a.slash)
    a.face += deltaAngle(Math.atan2(a.vx, -a.vz) - a.face) * (1 - Math.exp(-dt * fieldRules.turn));
  if (!game.map) followHeading(a, dt);
  a.move += (clamp(a.speed / 1.38, 0, 1) - a.move) * k;
  a.phase += (step * PI) / (0.43 + 0.13 * clamp((a.speed - 1.8) / 1.7, 0, 1));
  if (Math.floor(a.phase / PI) > a.steps) {
    a.steps = Math.floor(a.phase / PI);
    presentation.sound((a.deck || bridgeAt(a.x,a.z)) ? 'plank' : a.speed > 2 ? 'running' : 'foot');
  }
  if (a.transfer && a.clock >= a.transfer.end) a.transfer = null;
}

export { orderPose, travel };
