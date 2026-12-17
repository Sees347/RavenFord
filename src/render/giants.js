import { combatRules } from '../config/rules.js';
import { floorAt } from '../core/collision.js';
import { PI, clamp } from '../core/math.js';
import { game } from '../core/state.js';
import { Three } from './context.js';
import { box, flat, group, mesh, std } from './geometry.js';
import { dark, gem, taper } from './knight.js';
import { ring, wood } from './world.js';

function paintGiant() {
  const root = group(),
    hips = group(root, 0, 0.95, 0),
    chest = group(hips, 0, 0.04, 0),
    head = group(chest, 0, 1.04, -0.08);
  const red = std(0x962723),
    trim = std(0xe5ae55),
    skin = std(0x99513d),
    hair = std(0x4d2821),
    plate = std(0x3b4656),
    visor = flat(0xffcf76),
    bone = std(0xffe6bc);
  const limbs = [],
    legs = [];
  // Reuse the game's faceted components and metal palette.
  taper(chest, red, 0.36, 0.55, 0.39, 0.9, 0.73, 9);
  gem(chest, plate, 0, 0.57, -0.11, 1.18, 0.79, 0.74);
  taper(chest, wood, 0.04, 0.46, 0.43, 0.19, 0.84);
  box(chest, trim, 0, 0.04, -0.39, 0.22, 0.165, 0.08);
  for (const s of [-1, 1]) {
    const leg = group(hips, 0.243 * s, -0.09, 0);
    gem(leg, red, 0, -0.19, 0, 0.45, 0.67, 0.45);
    taper(leg, plate, -0.55, 0.197, 0.21, 0.47, 1);
    box(leg, wood, 0, -0.76, -0.08, 0.36, 0.23, 0.49);
    gem(leg, trim, 0, -0.39, -0.165, 0.23, 0.24, 0.13);
    legs.push(leg);
    const arm = group(chest, 0.59 * s, 0.7, 0),
      elbow = group(arm, 0, -0.5, 0);
    gem(arm, plate, 0, 0, 0, 0.65, 0.57, 0.69);
    taper(arm, trim, -0.08, 0.32, 0.31, 0.075, 1);
    taper(arm, skin, -0.35, 0.19, 0.185, 0.46);
    taper(elbow, plate, -0.18, 0.21, 0.25, 0.4);
    taper(elbow, trim, -0.39, 0.255, 0.24, 0.075);
    gem(elbow, skin, 0, -0.54, -0.035, 0.46, 0.42, 0.53);
    limbs.push({
      arm,
      elbow,
    });
    const horn = mesh(head, new Three.ConeGeometry(0.118, 0.5, 6), bone, s * 0.315, 0.165, 0.02);
    horn.rotation.z = -s * 0.72;
    const strap = box(chest, trim, 0.14 * s, 0.53, -0.454, 0.4, 0.066, 0.06);
    strap.rotation.z = s * 0.54;
  }
  gem(head, skin, 0, -0.04, 0, 0.63, 0.61, 0.56);
  gem(head, hair, 0, -0.225, -0.17, 0.58, 0.43, 0.45);
  taper(head, plate, 0.14, 0.24, 0.363, 0.33, 0.91);
  taper(head, trim, 0.064, 0.365, 0.365, 0.063, 0.92);
  box(head, dark, 0, -0.023, -0.273, 0.55, 0.115, 0.07);
  for (let s of [-1, 1])
    box(head, visor, 0.124 * s, -0.024, -0.313, 0.112, 0.04, 0.025).rotation.z = s * 0.17;
  box(head, plate, 0, 0.01, -0.318, 0.075, 0.238, 0.048);
  const plume = gem(head, red, 0, 0.33, 0, 0.145, 0.34, 0.51);
  const tell = ring(
    root,
    1,
    0.055,
    flat(0xff4829, {
      transparent: true,
      opacity: 0.91,
      depthWrite: false,
    }),
    0.085,
  );
  const shadow = mesh(
    root,
    new Three.CircleGeometry(0.64, 18),
    flat(0x2b1a16, {
      transparent: true,
      opacity: 0.27,
      depthWrite: false,
    }),
    0,
    0.039,
    0,
  );
  shadow.rotation.x = -PI / 2;
  return {
    root,
    hips,
    chest,
    head,
    limbs,
    legs,
    red,
    plate,
    trim,
    plume,
    tell,
  };
}
const giantPool = [];

function drawGiants() {
  for (const o of giantPool) o.root.visible = false;
  let slot = 0;
  for (const g of [...game.giants,...game.allies]) {
    const o = giantPool[slot] ?? (giantPool[slot] = paintGiant());
    slot++;
    const t = game.time,
      w = g.moving ? Math.sin(g.walk) : 0,
      r = g.wind ? 1 - g.wind / combatRules.wind : 0;
    const hit =
      g.cd > combatRules.period - combatRules.wind - 0.33 &&
      g.cd <= combatRules.period - combatRules.wind &&
      !g.wind
        ? Math.sin(((combatRules.period - combatRules.wind - g.cd) / 0.33) * PI)
        : 0;
    o.root.visible = true;
    o.root.position.set(g.x, floorAt(g.x, g.z), g.z);
    o.root.rotation.y = -g.face;
    o.root.scale.setScalar(g.hp ? 1 : clamp(g.dead * 2.3, 0, 1));
    o.hips.rotation.x = g.hp ? 0 : -(1 - g.dead / 0.8) * 1.48;
    o.hips.position.y = 0.95 + 0.049 * Math.abs(w) + Math.sin(t * 2.2 + g.id) * 0.017;
    o.chest.rotation.x = r * 0.27 - hit * 0.65 + g.flash * 0.92;
    o.chest.rotation.y = w * 0.15;
    o.red.color.set(g.blue?0x197cef:0x962723);
    o.plate.color.set(g.blue?0x205cb5:0x3b4656);
    o.tell.material.color.set(g.blue?0x5eeaff:0xff4829);
    o.plate.emissive.set(g.flash > 0 ? 0xf1bd8c : g.wind ? (g.blue?0x1265ac:0x841f0d) : 0);
    o.red.emissive.set(g.flash > 0 ? 0xffbe7d : g.wind ? (g.blue?0x1b8cd4:0x9a2b0c) : 0);
    o.trim.color.set(g.blue?0xacffff:[0xffcc61, 0xe9e7da, 0xff7333][g.kind]);
    o.plume.visible = g.kind !== 0;
    for (let i = 0; i < 2; i++) {
      let { arm, elbow } = o.limbs[i],
        s = i ? 1 : -1;
      o.legs[i].rotation.x = w * s * 0.53;
      arm.rotation.x = 0.18 - w * s * 0.52 + (g.wind ? 1.4 + r * 1.24 : hit * 1.2);
      arm.rotation.z = s * (0.19 + 0.37 * r);
      elbow.rotation.x = 0.36 + 0.42 * r;
    }
    o.tell.visible = !!g.wind && !!g.hp;
    o.tell.scale.setScalar((g.radius || 1) * (0.74 + r * 0.26));
  }
}

export { drawGiants, giantPool };
