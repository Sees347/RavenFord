import { combatRules, fieldRules } from '../config/rules.js';
import { PI, clamp } from '../core/math.js';
import { game } from '../core/state.js';
import { Three } from './context.js';
import { box, flat, group, mesh, std } from './geometry.js';

// Local forward is -Z. The mantle pivots independently of the hip and spine.
const mail = std(0x445367),
  steel = std(0xaabec9, {
    metalness: 0.33,
  }),
  dark = std(0x20293b),
  trim = std(0xf2ba54),
  hide = std(0x543527),
  azure = std(0x1459aa),
  cloth = std(0x113f80),
  skin = std(0xc88959);
const jointGeo = new Three.DodecahedronGeometry(0.5, 0);

function gem(parent, m, x, y, z, w, h, d) {
  const o = mesh(parent, jointGeo, m, x, y, z);
  o.scale.set(w, h, d);
  return o;
}

function taper(p, m, y, up, low, h, z = 1, count = 9) {
  const o = mesh(p, new Three.CylinderGeometry(up, low, h, count), m, 0, y, 0);
  o.scale.z = z;
  return o;
}

function officerModel() {
  const root = group(),
    hips = group(root, 0, 0.405, 0),
    body = group(hips),
    head = group(body, 0, 0.36, 0);
  const legs = [],
    arms = [];
  taper(body, cloth, 0.005, 0.135, 0.194, 0.17, 0.72);
  taper(body, trim, -0.072, 0.191, 0.196, 0.016, 0.72);
  taper(body, mail, 0.157, 0.186, 0.125, 0.245, 0.71);
  taper(body, hide, 0.057, 0.147, 0.15, 0.065, 0.8);
  box(body, trim, 0, 0.058, -0.118, 0.074, 0.047, 0.023);
  box(body, azure, 0, 0.183, -0.112, 0.145, 0.187, 0.026);
  box(body, trim, 0, 0.18, -0.13, 0.056, 0.056, 0.01).rotation.z = PI / 4;
  taper(body, azure, 0.292, 0.14, 0.211, 0.062, 0.74);
  taper(body, trim, 0.267, 0.208, 0.21, 0.012, 0.74);
  gem(head, skin, 0, 0.022, -0.006, 0.193, 0.221, 0.186);
  gem(head, steel, 0, 0.098, 0, 0.271, 0.249, 0.254);
  taper(head, mail, 0.023, 0.132, 0.135, 0.11, 0.96, 12);
  taper(head, trim, 0.071, 0.134, 0.136, 0.023, 1, 12);
  box(head, dark, 0, 0.016, -0.117, 0.171, 0.051, 0.032);
  box(head, steel, 0, -0.014, -0.14, 0.028, 0.108, 0.024);
  box(head, trim, 0, 0.149, 0, 0.032, 0.137, 0.198);
  for (let j = 0; j < 5; j++) {
    const feather = gem(
      head,
      j < 3 ? azure : cloth,
      0,
      0.222 + 0.04 * Math.sin(j * 0.92) - 0.015 * j,
      0.016 + j * 0.046,
      0.068,
      0.12 - j * 0.012,
      0.1,
    );
    feather.rotation.x = 0.8;
  }
  const cape = group(body, 0, 0.285, 0.104);
  const vs = [],
    cols = [];
  // Pleats change the silhouette and catch the key light.
  for (let k = 0; k < 8; k++) {
    const edge = (i) => [0.046 * (i - 4), 0.006, 0.012 * (i % 2)];
    const hem = (i) => [
      0.059 * (i - 4),
      -0.471 + 0.012 * (i % 2) + 0.026 * Math.abs(i - 4),
      0.065 + 0.028 * (i % 2),
    ];
    const a = edge(k),
      b = edge(k + 1),
      c = hem(k),
      d = hem(k + 1);
    vs.push(...a, ...c, ...b, ...b, ...c, ...d);
    for (let i = 0; i < 6; i++)
      cols.push(
        ...new Three.Color(k === 0 || k === 7 ? 0xe0aa4a : k % 2 ? 0x1764bf : 0x1258ae).toArray(),
      );
  }
  const geo = new Three.BufferGeometry();
  geo.setAttribute('position', new Three.Float32BufferAttribute(vs, 3));
  geo.setAttribute('color', new Three.Float32BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  mesh(
    cape,
    geo,
    std(0xffffff, {
      vertexColors: true,
      side: Three.DoubleSide,
    }),
  );
  // Gilded raven badge
  const crest = group(cape, 0, -0.17, 0.055);
  crest.rotation.x = -0.15;
  box(crest, trim, 0, 0, 0, 0.065, 0.065, 0.012).rotation.z = PI / 4;
  for (const s of [-1, 1]) {
    for (let j = 0; j < 3; j++)
      box(
        crest,
        trim,
        s * (0.067 - 0.01 * j),
        0.014 - 0.033 * j,
        0,
        0.108 - 0.021 * j,
        0.021,
        0.013,
      ).rotation.z = s * 0.45;
    const leg = group(hips, s * 0.076, 0, 0),
      knee = group(leg, 0, -0.179, 0);
    taper(leg, dark, -0.105, 0.071, 0.054, 0.21);
    gem(knee, steel, 0, 0, -0.027, 0.126, 0.12, 0.125);
    taper(knee, hide, -0.11, 0.057, 0.047, 0.18);
    taper(knee, trim, -0.054, 0.059, 0.059, 0.015);
    box(knee, hide, 0, -0.188, -0.029, 0.108, 0.078, 0.165);
    legs.push({
      leg,
      knee,
      s,
    });
    const arm = group(body, s * 0.186, 0.241, 0),
      elbow = group(arm, 0, -0.154, 0);
    gem(arm, steel, 0, -0.019, 0, 0.175, 0.167, 0.216);
    taper(arm, trim, -0.055, 0.091, 0.085, 0.029, 1.1);
    taper(arm, azure, -0.113, 0.064, 0.046, 0.112);
    taper(elbow, mail, -0.058, 0.048, 0.06, 0.119);
    taper(elbow, trim, -0.116, 0.061, 0.061, 0.016);
    gem(elbow, hide, 0, -0.155, -0.012, 0.106, 0.128, 0.113);
    arms.push({
      arm,
      elbow,
      s,
    });
  }
  const shade = mesh(
    root,
    new Three.CircleGeometry(0.226, 16),
    flat(0x1a2020, {
      opacity: 0.35,
      transparent: true,
      depthWrite: false,
    }),
    0,
    0.012,
    0,
  );
  shade.rotation.x = -PI / 2;
  return {
    root,
    hips,
    body,
    head,
    cape,
    legs,
    arms,
    shade,
  };
}
const hero = officerModel();
equipKnight(hero);

function pose(a, dt, rig = hero) {
  const { hips, body, head, cape, legs, arms } = rig,
    t = a.clock,
    k = a.phase;
  const w = a.move,
    run = clamp((a.speed - fieldRules.walk) / 1.65, 0, 1),
    step = Math.sin(k) * w;
  const state =
    game.mode === 'win'
      ? 'Victory'
      : a.clock < a.until
        ? a.action
        : w < 0.07
          ? 'Idle'
          : run > 0.35
            ? 'Run'
            : 'Walk';
  a.state = state;
  const gesture =
    state === 'Victory'
      ? 1
      : state === 'Command' || state === 'Interact'
        ? Math.sin(clamp((a.until - t) / 0.72, 0, 1) * PI)
        : 0;
  const smooth = dt ? 1 - Math.exp(-16 * dt) : 1;
  hips.position.y = 0.405 + 0.008 * Math.sin(t * 3) + (0.035 + 0.016 * run) * w * Math.sin(k) ** 2;
  body.rotation.x = -w * (0.08 + 0.19 * run) - (state === 'Interact' ? 0.23 * gesture : 0);
  body.rotation.y = 0.13 * step;
  head.rotation.y = -0.105 * step + 0.06 * Math.sin(t * 1.9);
  cape.rotation.x = -0.065 - w * (0.42 + 0.22 * run) - (0.045 + 0.08 * w) * Math.sin(k * 2 + t * 2.2);
  cape.rotation.z = 0.05 * Math.sin(t * 3.1) + 0.05 * step;
  for (const { leg, knee, s } of legs) {
    const lift = Math.max(0, Math.cos(k) * s) * w;
    leg.rotation.x = step * s * (0.57 + run * 0.21) + 0.36 * lift;
    knee.rotation.x = -0.065 - lift * (0.79 + run * 0.51);
  }
  for (const { arm, elbow, s } of arms) {
    const signal = s === 1 || state === 'Victory' ? gesture : 0;
    arm.rotation.x +=
      smooth *
      (-s * step * (0.49 + 0.34 * run) + signal * (state === 'Victory' ? 2.65 : 1.46) - arm.rotation.x);
    arm.rotation.z +=
      smooth * (s * (0.13 + (state === 'Board' ? 0.62 : 0) + signal * 0.22) - arm.rotation.z);
    elbow.rotation.x = 0.19 + 0.52 * w + 0.13 * Math.sin(t * 2) * (0.5 - w);
  }
}

function equipKnight(rig) {
  const hand = group(rig.arms[0].elbow, 0, -0.15, -0.025);
  const blade = group(hand);
  box(blade, hide, 0, 0, 0, 0.045, 0.045, 0.19);
  gem(blade, trim, 0, 0, 0.11, 0.069, 0.069, 0.068);
  box(blade, trim, 0, 0, -0.1, 0.25, 0.046, 0.045);
  box(blade, steel, 0, 0, -0.365, 0.082, 0.034, 0.51);
  box(blade, flat(0xeafaff), 0, 0.018, -0.365, 0.021, 0.009, 0.51);
  mesh(blade, new Three.ConeGeometry(0.047, 0.143, 4), steel, 0, 0, -0.682).rotation.x = -PI / 2;
  blade.rotation.x = 0.96;
  const shield = group(rig.arms[1].elbow, 0.075, -0.129, -0.081);
  const disc = (m, r, z, d) => {
    let o = mesh(shield, new Three.CylinderGeometry(r, r, d, 12), m, 0, 0, z);
    o.rotation.x = PI / 2;
    return o;
  };
  disc(mail, 0.239, 0, 0.054);
  disc(trim, 0.232, -0.028, 0.024);
  disc(azure, 0.208, -0.045, 0.02);
  box(shield, trim, 0, 0, -0.061, 0.154, 0.154, 0.025).rotation.z = PI / 4;
  gem(shield, steel, 0, 0, -0.08, 0.118, 0.118, 0.073);
  for (let k = 0; k < 8; k++)
    gem(
      shield,
      trim,
      0.184 * Math.cos((k * PI) / 4),
      0.184 * Math.sin((k * PI) / 4),
      -0.061,
      0.033,
      0.033,
      0.029,
    );
  shield.rotation.y = -0.94;
  rig.sword = blade;
  rig.shield = shield;
}
// Same river, flags, ship fittings, skyline and settlements. Keep their materials shared.

function combatPose() {
  const a = game.actor;
  hero.root.visible = !a.down;
  if (a.down) return;
  const u = a.slash ? 1 - a.slash / (combatRules.anticipation + combatRules.recover) : 0,
    s = Math.sin(PI * u),
    side = a.chain % 2 ? 1 : -1;
  hero.body.rotation.y += side * s * (1.32 - u * 2.74);
  hero.body.rotation.x += Math.max(0, a.hurt - 0.56) * 1.32;
  hero.arms[0].arm.rotation.x += s * 1.48;
  hero.arms[0].arm.rotation.z -= s * 0.94;
  hero.sword.rotation.x = 0.68 - 1.83 * s;
  hero.sword.rotation.y = side * s * (1.85 - 4.2 * u);
  hero.shield.rotation.y = -0.6;
  hero.shield.rotation.x = -0.46;
}

export { combatPose, dark, equipKnight, gem, hero, hide, mail, officerModel, pose, steel, taper };
