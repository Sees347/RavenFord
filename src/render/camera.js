import { boatHeading, deckHeight } from '../actor/navigation.js';
import { fieldRules, followRules } from '../config/rules.js';
import { barriers, officerFloor } from '../core/collision.js';
import { viewOptions } from '../core/controls.js';
import { PI, clamp, distance, groundHeight } from '../core/math.js';
import { game } from '../core/state.js';
import { Three, camera, fieldCam, mist, useCamera, world } from './context.js';
import { combatPose, hero, pose } from './knight.js';
import { vessel } from './world.js';

const look = new Three.Vector3(),
  eye = new Three.Vector3(),
  focus = new Three.Vector3(),
  aimPoint = new Three.Vector3(),
  viewDir = new Three.Vector3();
let snap = true,
  armLength = fieldRules.distance;

function resetCamera() {
  snap = true;
  armLength = fieldRules.distance;
}

function officerVisual(dt) {
  const a = game.actor,
    p = hero.root.position;
  let y = a.deck ? deckHeight() : officerFloor(a.x, a.z);
  p.set(a.x, y, a.z);
  if (a.transfer) {
    const j = a.transfer,
      t = clamp(1 - (j.end - a.clock) / 0.47, 0, 1);
    p.lerp(j.from, 1 - t * t * (3 - 2 * t));
    p.y += Math.sin(t * PI) * 0.48;
  }
  hero.root.rotation.y = -a.face;
  pose(a, 0);
  combatPose();
}

function fieldCamera(dt) {
  const a = game.actor;
  useCamera(fieldCam);
  world.fog = mist;
  aimPoint.copy(hero.root.position);
  aimPoint.y += 0.79;
  const damping = viewOptions.follow && !a.lock ? followRules.positionDamping : 23;
  const f = snap ? 1 : 1 - Math.exp(-dt * damping);
  look.lerp(aimPoint, f);
  const c = Math.cos(a.pitch);
  viewDir.set(-Math.sin(a.yaw) * c, Math.sin(a.pitch), Math.cos(a.yaw) * c);
  let length = a.zoom;
  // Shorten the boom before a roof or wall. Ease back out once clear.
  for (const o of barriers) {
    if (Math.abs(o.x - look.x) > length + o.rx + 0.1 || Math.abs(o.z - look.z) > length + o.rz + 0.1)
      continue;
    let enter = 0,
      exit = length;
    for (const key of ['x', 'z']) {
      const d = viewDir[key] || 1e-8,
        r = o['r' + key] + 0.105,
        v = o[key] - look[key];
      enter = Math.max(enter, v / d - r / Math.abs(d));
      exit = Math.min(exit, v / d + r / Math.abs(d));
    }
    if (exit > enter && look.y + viewDir.y * enter < o.top + 0.08)
      length = Math.min(length, Math.max(0.24, enter - 0.06));
  }
  if (a.deck) length = Math.max(length, Math.min(a.zoom, 2.4));
  armLength = snap
    ? length
    : Math.min(length, armLength + (length - armLength) * (1 - Math.exp(-dt * 8)));
  eye.copy(look).addScaledVector(viewDir, armLength);
  eye.y = Math.max(eye.y, groundHeight(eye.x, eye.z) + 0.25);
  suitCamera(dt);
  snap = false;
}

function suitCamera(dt) {
  const a = game.actor;
  const facing = Math.sin(a.yaw),
    lat = Math.cos(a.yaw);
  const tight = a.lock ? clamp((3.6 - distance(a, a.lock)) / 2, 0, 1) : 0;
  // 常规跟随把主角置于画面中心，锁敌后让出肩侧空间显示巨人。
  const centered = viewOptions.follow && !a.lock;
  const side = centered ? 0 : a.deck || a.lock ? 0.43 + 0.61 * tight : 0.13;
  a.shoulder = snap ? side : (a.shoulder || 0) + (side - (a.shoulder || 0)) * (1 - Math.exp(-dt * 8));
  const spacing = Math.min(a.shoulder, armLength * 0.42);
  eye.x += lat * spacing;
  eye.z += facing * spacing;
  focus.copy(look);
  const lead = centered ? 0 : 0.36;
  focus.x += lat * spacing * 0.5 + facing * lead;
  focus.z += facing * spacing * 0.5 - lat * lead;
  if (a.lock) focus.y += 0.13;
  camera.position.copy(eye);
  camera.lookAt(focus);
  const dx = eye.x - a.x,
    dz = eye.z - a.z;
  for (const o of vessel.children[0].children) {
    const mast = o === vessel.userData.flag || o === vessel.userData.mast || o === vessel.userData.braid;
    if (!mast && Math.abs(o.position.x - 1.13) > 0.001) continue;
    o.visible = true;
    if (!a.deck || game.map) continue;
    const x = (mast ? -1.57 : 1.13) - a.lx,
      z = -a.lz,
      h = boatHeading();
    const ax = x * Math.cos(h) - z * Math.sin(h),
      az = x * Math.sin(h) + z * Math.cos(h);
    const k = clamp((ax * dx + az * dz) / (dx * dx + dz * dz || 1), 0, 1);
    if (k > 0.025 && Math.hypot(ax - k * dx, az - k * dz) < (mast ? 0.47 : 0.55)) o.visible = false;
  }
}

export { fieldCamera, officerVisual, resetCamera };
