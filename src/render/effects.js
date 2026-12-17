import { destination } from '../strategy/tactics.js';
import { boatHeading, deckHeight } from '../actor/navigation.js';
import { fieldRules, voyage } from '../config/rules.js';
import { deltaAngle, PI, distance, groundHeight, river, riverWidth } from '../core/math.js';
import { game } from '../core/state.js';
import { Three, camera, world } from './context.js';
import { block, flat, pebble, std } from './geometry.js';
import { tokens } from './models.js';
import { flags, plumes, wake } from './terrain.js';
import { moving, vessel } from './world.js';
import { tutorialHold } from '../strategy/orders.js';
import { $ } from '../ui/dom.js';
import { change, place } from '../ui/projection.js';

// Static foothills, ribbons of foam, visual-only infantry and event bursts.
const flock = new Three.InstancedMesh(block, std(0xffffff), 1850);
flock.frustumCulled = false;
flock.instanceMatrix.setUsage(35048 /* GL_DYNAMIC_DRAW */);
world.add(flock);
const dust = new Three.InstancedMesh(pebble, flat(0xffffff), fieldRules.particles);
dust.frustumCulled = false;
world.add(dust);
const flares = [],
  colors = new Map();
const piece = new Three.Object3D(),
  base = new Three.Object3D();

function tint(value) {
  if (!colors.has(value)) colors.set(value, new Three.Color(value));
  return colors.get(value);
}

function flashAt(p, team) {
  if (!game.actor) return;
  flares.push({
    x: p.x,
    z: p.z,
    time: game.actor.clock,
    team,
  });
  if (flares.length > 8) flares.shift();
}

function effects(t) {
  const a = game.actor,
    b = game.ship,
    kit = vessel.userData;
  const sky = world.userData.sky;
  sky.visible = !game.map;
  sky.position.copy(camera.position);
  kit.flag.material = kit.cloth[b.team];
  kit.flag.material.opacity = a.deck && !game.map ? 0.065 : 1;
  kit.mast.visible = kit.braid.visible = !a.deck || game.map;
  kit.flag.rotation.y = 0.15 * Math.sin(4 * t);
  kit.flag.rotation.z = 0.048 * Math.sin(t * 5);
  for (const f of flags) f.rotation.y = 0.14 * Math.sin(3 * t + f.position.x);
  for (const o of plumes) o.scale.y = 0.67 + 0.17 * Math.sin(t * 10 + o.id) + 0.13 * Math.sin(t * 15);
  for (let j = 0; j < wake.length; j++) {
    const o = wake[j],
      u = (j / 24 + t * 0.61) % 1,
      x = b.x - 1.45 - 3 * u;
    o.visible =
      !game.arrived &&
      !tutorialHold() &&
      game.mode === 'play' &&
      !(game.gate && Math.abs(b.x - voyage.gateX) < 0.01);
    o.position.set(x, 0.038, river(x) + (j % 2 ? 1 : -1) * (0.6 + 0.43 * u + 0.1 * Math.sin(j)));
    o.scale.set(0.28 * (1 - u), 0.013, 0.065 * (1 - u));
    o.rotation.y = -Math.atan((river(x + 0.1) - river(x)) / 0.1);
  }
  let count = 0;
  function motes(x, y, z, r, color) {
    if (count >= fieldRules.particles) return;
    piece.position.set(x, y, z);
    piece.scale.setScalar(r);
    piece.updateMatrix();
    dust.setMatrixAt(count, piece.matrix);
    dust.setColorAt(count++, tint(color));
  }
  for (const e of flares) {
    const u = (t - e.time) / 0.82;
    if (u < 0 || u > 1) continue;
    for (let j = 0; j < 14; j++) {
      const q = j * 2.4;
      motes(
        e.x + Math.sin(q) * (1 + u),
        0.52 + u * (3 + (j % 3)) * 0.8 - 1.8 * u * u,
        e.z + Math.cos(q) * (1 + u),
        0.105 * (1 - u),
        j % 3 ? tokens[e.team] : 0xffefaf,
      );
    }
  }
  for (const m of game.armies) {
    if (groundHeight(m.x, m.z) < 0.2) continue;
    for (let j = 0; j < 3; j++) {
      const u = (t * 2 + j / 3) % 1;
      motes(m.x - 0.27 * u, 0.44 + 0.21 * u, m.z + 0.18 * Math.sin(j * 4), 0.089 * (1 - u), 0xe3c18a);
    }
  }
  dust.count = count;
  dust.instanceMatrix.needsUpdate = true;
  if (dust.instanceColor) dust.instanceColor.needsUpdate = true;
}

function marches() {
  let n = 0;
  function part(x, y, z, w, h, d, color, rx = 0) {
    if (n >= flock.instanceMatrix.count) return;
    piece.position.set(x, y, z);
    piece.scale.set(w, h, d);
    piece.rotation.set(rx, 0, 0);
    piece.updateMatrix();
    piece.matrix.premultiply(base.matrix);
    flock.setMatrixAt(n, piece.matrix);
    flock.setColorAt(n++, tint(color));
  }
  function soldier(x, y, z, angle, team, step, size = 1) {
    const c = team === 1 ? 0x1462b6 : 0xbd3223;
    base.position.set(x, y + 0.025 * Math.abs(step), z);
    base.rotation.y = angle;
    base.scale.setScalar(size);
    base.updateMatrix();
    part(0, 0.31, 0, 0.193, 0.234, 0.145, c);
    part(0, 0.48, 0, 0.142, 0.144, 0.142, 0x9a6647);
    part(0, 0.524, 0, 0.164, 0.106, 0.164, 0x6a7884);
    part(0, 0.531, 0, 0.177, 0.022, 0.177, 0xffdb8c);
    part(0, 0.485, -0.078, 0.16, 0.037, 0.021, 0x212936);
    part(0, 0.24, 0, 0.21, 0.045, 0.167, 0x55382a);
    part(0, 0.293, 0.092, 0.177, 0.259, 0.036, c, -0.2);
    if (team === 1) {
      part(0.13, 0.294, -0.088, 0.149, 0.172, 0.039, 0xfcd070);
      part(0.13, 0.294, -0.113, 0.126, 0.143, 0.023, 0x235ca9);
      part(0.13, 0.294, -0.13, 0.047, 0.048, 0.018, 0xffd077);
      part(-0.136, 0.277, -0.065, 0.106, 0.027, 0.028, 0xffcf6b);
      part(-0.136, 0.345, -0.18, 0.038, 0.026, 0.279, 0xe4effa, 0.54);
    }
    for (let s of [-1, 1]) {
      part(0.054 * s, 0.112, -0.06 * s * step, 0.079, 0.217, 0.085, 0x433735, 0.55 * s * step);
      part(0.122 * s, 0.321, 0.047 * s * step, 0.063, 0.189, 0.084, 0x69757f, -0.5 * s * step);
      part(0.122 * s, 0.397, 0, 0.079, 0.047, 0.105, c);
    }
  }
  for (const [id, item] of moving)
    if (!game.armies.some((a) => a.id === id)) {
      item.label.remove();
      moving.delete(id);
    }
  for (const a of game.armies) {
    const t = a.enemy?.hp ? a.enemy : destination(a),
      turn = Math.atan2(a.x - t.x, a.z - t.z);
    let item = moving.get(a.id);
    if (!item) {
      const label = document.createElement('span');
      label.className = 'army tm' + a.team;
      label.textContent = a.n;
      $('markers').appendChild(label);
      moving.set(
        a.id,
        (item = {
          label,
          yaw: turn,
        }),
      );
    }
    change(item.label, a.n);
    item.label.classList.toggle('commanded', a.id === game.unitId);
    item.label.dataset.squad = a.id;
    item.yaw += deltaAngle(turn - item.yaw) * 0.36;
    const v = item.yaw,
      far = !game.map && distance(a, game.actor) > 12;
    for (let j = 0; j < Math.min(far ? 2 : a.n > 20 ? 10 : a.n > 10 ? 8 : a.n > 5 ? 6 : 5, a.n); j++) {
      const dx = ((j % 3) - 1) * 0.31,
        dz = Math.floor(j / 3) * 0.32,
        x = a.x + dx * Math.cos(v) + dz * Math.sin(v),
        z = a.z + dz * Math.cos(v) - dx * Math.sin(v);
      const riverbound = Math.abs(z - river(x)) < riverWidth(x);
      if (riverbound) {
        base.position.set(x, 0.049, z);
        base.rotation.y = v;
        base.scale.setScalar(1);
        base.updateMatrix();
        part(0, 0, 0, 0.34, 0.064, 0.42, 0x985e35);
      }
      soldier(
        x,
        Math.max(0.085, groundHeight(x, z)),
        z,
        v,
        a.team,
        Math.sin(game.time * (a.enemy ? 9 : 16) + j),
      );
    }
    if (game.map) place(item.label, a.x, 1.69, a.z);
  }
  const b = game.ship,
    h = boatHeading();
  for (let j = 0; j < Math.min(4, Math.ceil(b.n / 5)); j++) {
    const x = j < 2 ? -0.93 : 0.21,
      z = (j % 2 ? 1 : -1) * 0.87;
    if (game.actor.deck && Math.hypot(x - game.actor.lx, z - game.actor.lz) < 0.31) continue;
    soldier(
      b.x + x * Math.cos(h) - z * Math.sin(h),
      deckHeight(),
      b.z + x * Math.sin(h) + z * Math.cos(h),
      -PI / 2 - h,
      b.team,
      0,
      1.08,
    );
  }
  flock.count = n;
  flock.instanceMatrix.needsUpdate = true;
  if (flock.instanceColor) flock.instanceColor.needsUpdate = true;
}

export { dust, effects, flares, flashAt, flock, marches };
