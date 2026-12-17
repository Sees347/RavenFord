import { boatHeading } from '../actor/navigation.js';
import { SHIP } from '../config/levels.js';
import { MAX_FOES } from '../config/rules.js';
import { PI, river } from '../core/math.js';
import { game } from '../core/state.js';
import { Three, world } from '../render/context.js';
import { dust, flock } from '../render/effects.js';
import { add, box, flat, group, mesh, std } from '../render/geometry.js';
import { dark, equipKnight, gem, hide, mail, officerModel, steel, taper } from '../render/knight.js';
import {
  forts,
  hunter,
  landscapes,
  locks,
  posts,
  shutter,
  teamMat,
  towns,
  vessel,
} from '../render/world.js';

function deckScenery(scene) {
  const pivot = group(scene),
    riverbank = group(pivot),
    props = [];
  scene.fog = new Three.Fog(0xc1d4cb, 13, 78);
  const sky = world.userData.sky.clone();
  sky.scale.setScalar(2.3);
  scene.add(sky);
  const hull = vessel.children[0];
  // Copy only the winch, with the original spool and brass discs, into the reserved bow space.
  const spool = group(scene, 5.54, -0.92, 0);
  for (const o of hull.children) {
    if (Math.abs(o.position.x - 1.13) < 0.001) {
      const m = o.clone();
      m.position.x -= 1.13;
      spool.add(m);
    }
  }
  spool.scale.setScalar(1.56);
  props.push([spool, 0.97]);
  const mast = group(scene, -5.45, -0.83, 0);
  for (const o of [vessel.userData.mast, vessel.userData.flag, vessel.userData.braid]) {
    let q = o.clone();
    q.position.x += 1.57;
    if (o === vessel.userData.flag) q.material = teamMat[1];
    mast.add(q);
  }
  mast.scale.setScalar(1.58);
  props.push([mast, 1.13]);
  const clones = new Map();
  function instance(o) {
    if (!clones.has(o)) {
      const copy = o.clone();
      copy.traverse((m) => {
        m.castShadow = m.receiveShadow = false;
      });
      clones.set(o, copy);
    }
    const q = clones.get(o);
    q.position.copy(o.position);
    q.visible = true;
    riverbank.add(q);
    return q;
  }
  function refresh() {
    riverbank.clear();
    const b = game.ship;
    pivot.scale.set(5.45, 3.35, 5.45);
    pivot.rotation.y = boatHeading();
    pivot.position.y = -1.04;
    riverbank.position.set(-b.x, 0, -b.z);
    instance(landscapes[game.level-1].g);
    for (const o of world.children) {
      if (o.visible && o.isInstancedMesh && o !== flock && o !== dust) instance(o);
    }
    if (game.level > 1) instance(forts);
    for (let node of game.nodes.slice(0, SHIP)) {
      if (node.off) continue;
      const town = towns[node.id];
      if (!town) continue;
      // The settlement's flags can change team between boardings.
      const q = town.a.clone();
      q.position.copy(town.root.position);
      q.position.y += 0.09;
      q.scale.copy(town.root.scale);
      q.traverse((m) => {
        m.castShadow = m.receiveShadow = false;
      });
      riverbank.add(q);
    }
    if (game.level > 1) {
      const bridge = instance(locks);
      bridge.children[locks.children.indexOf(shutter)].visible = game.gate > 0 && Math.abs(b.x) > 1.95;
    }
    if (game.nodes.length > 9) for (const o of posts) instance(o.root);
    if (game.patrol !== null && Math.abs(game.patrol - b.x) > 2.2) {
      const chaser = instance(hunter);
      chaser.position.set(game.patrol, 0.067, river(game.patrol));
      chaser.rotation.copy(hunter.rotation);
      chaser.scale.setScalar(1.47);
    }
  }
  return {
    props,
    refresh,
  };
}

function makeArena() {
  const scene = new Three.Scene(),
    camera = new Three.PerspectiveCamera(53, 1, 0.05, 185);
  scene.background = new Three.Color(0x277783);
  const sea = std(0x207f8b),
    planks = [0xb17748, 0xbd8555, 0xc98f59, 0xad7142, 0xb9804c].map((v) => std(v));
  const brass = std(0xd99b4d),
    rail = std(0x63412f),
    rim = std(0x473334),
    red = std(0xb12c1f),
    drab = std(0x57212b);
  const sun = add(scene, new Three.DirectionalLight(0xffebc9, 2.06), -5, 9, 4);
  scene.add(new Three.HemisphereLight(0xfff5e2, 0x94adc7, 1.92));
  add(scene, new Three.DirectionalLight(0x92dfff, 1.01), 5, 4, -7);
  const { props, refresh } = deckScenery(scene);
  // Offset seams and bevelled outer planks follow the silhouette of the river boat.
  for (let i = -9; i <= 9; i++) {
    let length = 11.9 - Math.max(0, Math.abs(i) - 5) * 0.38,
      z = i * 0.333;
    box(scene, rim, 0, -0.389, z, length, 0.7, 0.34);
    let x = -length / 2,
      j = 0;
    while (x < length / 2 - 0.001) {
      let w = Math.min(length / 2 - x, j === 0 ? 1.02 + (((i + 9) * 0.82) % 2.3) : 3.02);
      box(scene, planks[(i * 7 + j + 80) % 5], x + w / 2, -0.036, z, w - 0.014, 0.072, 0.319);
      if (w > 0.37) box(scene, rail, x + 0.079, 0.003, z, 0.035, 0.008, 0.036);
      x += w;
      j++;
    }
  }
  for (let side of [-1, 1]) {
    for (let x = -5; x <= 5; x += 1) {
      box(scene, rail, x, 0.245, side * 3.07, 0.113, 0.6, 0.15);
      box(scene, brass, x, 0.54, side * 3.07, 0.136, 0.056, 0.17);
    }
    box(scene, rail, 0, 0.426, side * 3.07, 10.18, 0.14, 0.147);
    box(scene, brass, 0, 0.49, side * 3.07, 10.15, 0.036, 0.154);
    for (let z of [-1, 1]) {
      const corner = group(scene, side * 5.45, 0, z * 2.29);
      corner.rotation.y = side * z * 1.05;
      box(corner, rail, 0, 0.25, 0, 1.82, 0.15, 0.135);
      box(corner, brass, 0, 0.33, 0, 1.83, 0.035, 0.15);
      const stand = group(scene, side * 5.03, 0, z * 2.98);
      props.push([stand, 0.39]);
      box(stand, rim, 0, 0.49, 0, 0.22, 1, 0.22);
      box(stand, brass, 0, 1, 0, 0.33, 0.08, 0.33);
      box(stand, flat(0xffdb7a), 0, 1.17, 0, 0.22, 0.32, 0.22);
      mesh(stand, new Three.ConeGeometry(0.278, 0.28, 4), mail, 0, 1.46, 0).rotation.y = PI / 4;
      for (let i = 0; i < 2; i++) {
        const barrel = group(scene, side * (5.44 - i * 0.53), 0, z * (1.41 + i * 0.73));
        props.push([barrel, 0.44]);
        taper(barrel, rail, 0.32, 0.297, 0.26, 0.64);
        for (const y of [0.1, 0.51]) taper(barrel, mail, y, 0.307, 0.307, 0.06);
        taper(barrel, planks[2], 0.65, 0.259, 0.259, 0.02);
      }
    }
    box(scene, rail, side * 5.86, 0.14, 0, 0.14, 0.28, 3.15);
    box(scene, brass, side * 5.86, 0.28, 0, 0.16, 0.05, 3.14);
    for (let k = 0; k < 4; k++)
      box(scene, planks[1], side * (6.5 + k * 0.12), -0.18 + k * 0.033, 0, 1.68, 0.13, 0.36).rotation.y =
        0.19 * (k - 1.5);
  }
  const paint = flat(0xf7cc80, {
    transparent: true,
    opacity: 0.37,
    depthWrite: false,
  });
  const circle = (p, m, r, w, y) => {
    let u = mesh(p, new Three.RingGeometry(r - w, r, 48), m, 0, y, 0);
    u.rotation.x = -PI / 2;
    return u;
  };
  circle(scene, paint, 1.53, 0.03, 0.014);
  circle(scene, paint, 1.42, 0.014, 0.014);
  for (let a = 0; a < 8; a++) {
    const u = group(scene);
    u.rotation.y = (a * PI) / 4;
    mesh(u, new Three.ConeGeometry(0.135, a % 2 ? 0.45 : 0.92, 4), paint, 0, 0.016, 0.71).rotation.x =
      PI / 2;
  }
  const knight = officerModel();
  scene.add(knight.root);
  equipKnight(knight);
  knight.root.scale.setScalar(1.33);
  const glow = flat(0x92efff),
    warn = flat(0xff533e, {
      transparent: true,
      opacity: 0.89,
      depthWrite: false,
    });
  circle(knight.root, glow, 0.39, 0.031, 0.019);
  const pool = [];
  for (let i = 0; i < MAX_FOES; i++) {
    let root = group(scene),
      chest = group(root, 0, 0.4, 0),
      arm = group(chest, -0.19, 0.22, 0);
    const coat = red.clone();
    taper(chest, coat, 0.076, 0.17, 0.225, 0.37, 0.76, 8);
    taper(chest, hide, 0.038, 0.197, 0.199, 0.068, 0.82);
    box(chest, brass, 0, 0.035, -0.16, 0.08, 0.07, 0.027);
    gem(chest, steel, 0, 0.392, 0, 0.393, 0.378, 0.376);
    taper(chest, mail, 0.343, 0.18, 0.162, 0.185, 1, 10);
    box(chest, dark, 0, 0.328, -0.16, 0.22, 0.06, 0.046);
    box(chest, steel, 0, 0.307, -0.186, 0.035, 0.13, 0.02);
    taper(chest, coat, 0.43, 0.192, 0.18, 0.078);
    gem(chest, red, 0, 0.535, 0, 0.107, 0.18, 0.24);
    box(chest, drab, 0, 0.135, 0.152, 0.334, 0.39, 0.05);
    const legs = [];
    for (let j of [-1, 1]) {
      const leg = group(root, j * 0.088, 0.35, 0);
      legs.push(leg);
      box(leg, dark, 0, -0.155, 0, 0.126, 0.31, 0.125);
      box(leg, hide, 0, -0.296, -0.035, 0.137, 0.113, 0.21);
      gem(chest, mail, j * 0.182, 0.22, 0, 0.21, 0.21, 0.23);
    }
    box(chest, coat, 0.222, 0.101, 0, 0.112, 0.265, 0.13);
    box(arm, coat, 0, -0.118, 0, 0.12, 0.25, 0.126);
    gem(arm, hide, 0, -0.277, 0, 0.145, 0.154, 0.149);
    box(arm, brass, 0, -0.277, -0.075, 0.171, 0.038, 0.051);
    box(arm, steel, 0, -0.277, -0.3, 0.088, 0.049, 0.411);
    const tele = circle(root, warn, 1.06, 0.046, 0.024);
    const shade = mesh(
      root,
      new Three.CircleGeometry(0.283, 12),
      flat(0x281510, {
        transparent: true,
        opacity: 0.39,
      }),
      0,
      0.015,
      0,
    );
    shade.rotation.x = -PI / 2;
    pool.push({
      root,
      chest,
      arm,
      legs,
      coat,
      tele,
    });
  }
  return {
    scene,
    camera,
    knight,
    pool,
    props,
    refresh,
  };
}

export { makeArena };
