// 移动船体与局部甲板坐标之间的转换。

import { fieldRules } from '../config/rules.js';
import { clamp, river } from '../core/math.js';
import { game } from '../core/state.js';

// All deck coordinates are local to the same moving hull.
const boatHeading = () => Math.atan((river(game.ship.x + 0.12) - game.ship.z) / 0.12);
const deckHeight = () => fieldRules.deckY + 0.023 * Math.sin(game.actor.clock * 2.5);

function walkDeck(a, dx, dz) {
  const h = boatHeading(),
    c = Math.cos(h),
    s = Math.sin(h),
    x = a.lx,
    z = a.lz;
  let u = clamp(x + dx * c + dz * s, -fieldRules.deckX, fieldRules.deckX),
    v = clamp(z - dx * s + dz * c, -fieldRules.deckZ, fieldRules.deckZ);
  // Keep the central aisle clear of the winch and aft standard.
  if (u > 0.49 && Math.abs(v) < 0.58) {
    if (x <= 0.49) u = 0.49;
    else v = Math.sign(z) * 0.58;
  }
  if (u < -1.21 && Math.abs(v) < 0.24) {
    if (x >= -1.21) u = -1.21;
    else v = Math.sign(z) * 0.24;
  }
  a.lx = u;
  a.lz = v;
  a.x = game.ship.x + c * u - s * v;
  a.z = game.ship.z + s * u + c * v;
  return Math.hypot(u - x, v - z);
}

export { boatHeading, deckHeight, walkDeck };
