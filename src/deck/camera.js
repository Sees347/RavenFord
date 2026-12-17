import { deltaAngle } from '../actor/movement.js';
import { sound } from '../audio/mixer.js';
import { keys } from '../core/controls.js';
import { PI, clamp, distance } from '../core/math.js';
import { deckState } from './state.js';
import { viewportHeight, viewportWidth } from '../render/context.js';

function deckView() {
  return {
    yaw: PI / 2,
    pitch: 0.282,
    lean: 0,
    radius: 3.34,
    want: 3.34,
    lock: true,
    target: null,
    manual: 0,
    press: null,
  };
}

function deckTarget(d, cycle = false) {
  const v = d.view,
    p = d.player;
  const list = d.foes.filter((o) => o.hp > 0);
  if (!list.length) {
    v.target = null;
    return null;
  }
  const facing = (e) => Math.atan2(e.x - p.x, p.z - e.z);
  const score = (e) => distance(p, e) + 0.52 * (1 - Math.cos(facing(e) - v.yaw));
  if (cycle) {
    const at = list.indexOf(v.target);
    v.lock = true;
    v.target = list[(at + 1) % list.length];
  } else if (!v.lock || !list.includes(v.target)) v.target = list.sort((a, b) => score(a) - score(b))[0];
  return v.target;
}

function unlockOrbit(v) {
  v.lock = false;
  v.manual = 1.35;
}

function toggleFocus(d) {
  const v = d.view;
  v.lock = !v.lock;
  v.target = null;
  v.manual = 1.2;
  deckTarget(d);
}

function spinDeck(v, x, y) {
  unlockOrbit(v);
  v.yaw += x;
  v.pitch = clamp(v.pitch + y, 0.095, 0.385);
}

function followStep(d, dt) {
  const v = d.view,
    p = d.player,
    t = deckTarget(d);
  const xx = +keys.has('ArrowRight') - keys.has('ArrowLeft'),
    yy = +keys.has('ArrowDown') - keys.has('ArrowUp');
  if (xx || yy) spinDeck(v, xx * dt * 2.8, yy * dt * 0.83);
  v.manual = Math.max(0, v.manual - dt);
  if (v.lock && t) {
    const aim = Math.atan2(t.x - p.x, p.z - t.z);
    const delta = deltaAngle(aim - v.yaw);
    if (distance(p, t) > 0.32) v.yaw += clamp(delta * (1 - Math.exp(-9 * dt)), -dt * 5.8, dt * 5.8);
  } else if (!v.manual && p.move && !p.roll && keys.has('KeyW')) {
    v.yaw += clamp(deltaAngle(p.face - v.yaw), -0.6, 0.6) * dt * 1.6;
  }
  const w = +keys.has('KeyW') - keys.has('KeyS'),
    s = +keys.has('KeyD') - keys.has('KeyA');
  let dx = w * Math.sin(v.yaw) + s * Math.cos(v.yaw),
    dz = -w * Math.cos(v.yaw) + s * Math.sin(v.yaw);
  p.rest = Math.max(0, p.rest - dt);
  if (d.dodge && !p.rest && p.swing < 0.12) {
    p.roll = 0.43;
    p.rest = 0.77;
    p.swing = 0;
    const n = Math.hypot(dx, dz);
    p.rx = n ? dx / n : -Math.sin(v.yaw);
    p.rz = n ? dz / n : Math.cos(v.yaw);
    sound('order');
  }
  d.dodge = false;
  p.roll = Math.max(0, p.roll - dt);
  p.block = !p.roll && (keys.has('KeyK') || d.right);
  if (p.roll) {
    dx = p.rx;
    dz = p.rz;
  }
  const speed = ((p.roll ? 5.25 : p.block ? 2.05 : 3.65) * dt) / Math.max(1, Math.hypot(dx, dz));
  // Preserve the lock-on distance while walking into the opponent. Rolls may pass through.
  if (v.lock && t && !p.roll) {
    const r = distance(t, p) || 1,
      tx = (t.x - p.x) / r,
      tz = (t.z - p.z) / r;
    const stepIn = Math.max(0, dx * tx + dz * tz - Math.max(0, r - 0.74) / speed);
    dx -= tx * stepIn;
    dz -= tz * stepIn;
  }
  p.x = clamp(p.x + dx * speed, -4.32, 4.32);
  p.z = clamp(p.z + dz * speed, -2.36, 2.36);
  p.move = dx || dz ? 1 : 0;
  p.phase += Math.hypot(dx, dz) * speed * 7;
  p.clock += dt;
  const attacking = keys.has('KeyJ') || d.left || d.tap > 0;
  if (!p.swing) {
    const a = p.roll
      ? Math.atan2(dx, -dz)
      : t && (v.lock || (attacking && distance(t, p) < 2.12))
        ? Math.atan2(t.x - p.x, p.z - t.z)
        : attacking || p.block
          ? v.yaw
          : p.move
            ? Math.atan2(dx, -dz)
            : p.face;
    p.face += deltaAngle(a - p.face) * (attacking || p.roll ? 1 : 1 - Math.exp(-19 * dt));
  }
  const close = v.lock && t && t.hp ? clamp((2.45 - distance(t, p)) / 1.5, 0, 1) : 0;
  v.lean += (close - v.lean) * (1 - Math.exp(-7 * dt));
  const goal = v.want + 0.12 * v.lean;
  v.radius += (goal - v.radius) * (1 - Math.exp(-9 * dt));
}

function followCamera(d) {
  const { camera, props } = deckState.arena,
    p = d.player,
    v = d.view;
  camera.aspect = viewportWidth / viewportHeight;
  camera.fov = clamp(53 + Math.max(0, 1.45 - viewportWidth / viewportHeight) * 17, 53, 68);
  camera.updateProjectionMatrix();
  const sn = Math.sin(v.yaw),
    cs = Math.cos(v.yaw),
    arm = v.radius * Math.cos(v.pitch);
  const offset = 0.69 + 1.12 * v.lean,
    aimSide = 0.42 + 0.11 * v.lean;
  camera.position.set(
    p.x - sn * arm + cs * offset,
    1.04 + 0.33 * v.lean + v.radius * Math.sin(v.pitch),
    p.z + cs * arm + sn * offset,
  );
  const kick = reduceMotion ? 0 : d.shake * 0.11;
  camera.position.y += Math.sin(117 * d.t) * kick;
  camera.lookAt(
    p.x + aimSide * cs + sn * 0.43 + kick * Math.cos(d.t * 160),
    0.975,
    p.z + aimSide * sn - cs * 0.43,
  );
  camera.updateMatrixWorld();
  // Protect the view from the flag, winch, lanterns and barrels as the boom crosses the rail.
  const cx = camera.position.x - p.x,
    cz = camera.position.z - p.z;
  for (const [o, r] of props) {
    const ax = o.position.x - p.x,
      az = o.position.z - p.z;
    const k = clamp((ax * cx + az * cz) / (cx * cx + cz * cz), 0, 1);
    o.visible = k < 0.04 || Math.hypot(ax - k * cx, az - k * cz) > r + 0.21;
  }
}
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

export { deckTarget, deckView, followCamera, followStep, spinDeck, toggleFocus };
