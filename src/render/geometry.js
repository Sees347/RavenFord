import { Three, world } from './context.js';

const TERRAIN_SEED = 1234567;
let seed = TERRAIN_SEED;

function resetSeed(offset=0) {
  seed = TERRAIN_SEED + offset * 7817;
}

function rnd() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
const rand = (a, b) => a + (b - a) * rnd(),
  pick = (a) => a[Math.floor(rnd() * a.length)];
const add = (parent, o, x = 0, y = 0, z = 0) => {
  o.position.set(x, y, z);
  parent.add(o);
  return o;
};
const group = (p = world, ...xyz) => add(p, new Three.Group(), ...xyz);
const std = (color, opts = {}) =>
  new Three.MeshStandardMaterial({
    color,
    roughness: 0.94,
    ...opts,
  });
const flat = (color, opts = {}) =>
  new Three.MeshBasicMaterial({
    color,
    ...opts,
  });
const mesh = (p, g, m, ...xyz) => add(p, new Three.Mesh(g, m), ...xyz);
const block = new Three.BoxGeometry(1, 1, 1),
  needle = new Three.ConeGeometry(1, 1, 7),
  pebble = new Three.IcosahedronGeometry(1, 0);

function box(p, m, x, y, z, w, h, d) {
  let a = mesh(p, block, m, x, y, z);
  a.scale.set(w, h, d);
  return a;
}

export { add, block, box, flat, group, mesh, needle, pebble, pick, rand, resetSeed, rnd, std };
