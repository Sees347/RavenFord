import {spansFor,deckSpec} from '../config/bridges.js';
import {maps} from '../config/maps.js';
import { PORT, SHIP } from '../config/levels.js';
import { fieldRules } from '../config/rules.js';
import { PI, river } from '../core/math.js';
import { createGame, game } from '../core/state.js';
import { Three, renderer, world } from './context.js';
import { block, box, flat, group, mesh, needle, std } from './geometry.js';
import { model, paints, tokens } from './models.js';
import { instances, landscapeFX, refreshEffects, sun, stemBatch, surface } from './terrain.js';

const wood = std(0x754526),
  oak = std(0xbc8754),
  iron = std(0x383331),
  cream = std(0xffe7b3),
  gold = std(0xffb92e),
  teamMat = paints.map((c) => std(c)),
  baseM = std(0x65573f);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = 2;
renderer.shadowMap.autoUpdate = false;
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -27,
  right: 27,
  top: 22,
  bottom: -22,
  near: 0.5,
  far: 80,
});
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.mapSize.set(fieldRules.shadow, fieldRules.shadow);
sun.shadow.bias = -0.00038;
sun.shadow.normalBias = 0.028;

function shadows(obj) {
  obj.traverse((o) => {
    if (o.isMesh && !o.material.isMeshBasicMaterial) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  renderer.shadowMap.needsUpdate = true;
}
const towns = [],
  moving = new Map(),
  roof = [std(0x866036), std(0x234479), std(0x9a2820)];
let vessel, hunter, shutter, waterFlow, locks, forts;
const piers=[], landscapes = [],
  posts = [];

function ring(p, r, width, m, y) {
  const ob = mesh(p, new Three.RingGeometry(r - width, r, 64), m, 0, y, 0);
  ob.rotation.x = -PI / 2;
  return ob;
}

function village(p) {
  let obj = towns[p.id];
  if (p.off) {
    if (obj) obj.root.visible = false;
    return;
  }
  if (!obj) {
    let root = group(world, p.x, 0.42, p.z),
      a = group(root);
    obj = {
      root,
      a,
      team: -1,
    };
    towns[p.id] = obj;
    const radius = p.lv === 2 ? 2.1 : 1.76;
    obj.edge = ring(root, radius, 0.13, flat(0xffffff), 0.13);
    ring(root, radius - 0.16, 0.036, flat(0xffedbd), 0.136);
    obj.mark = ring(root, radius + 0.14, 0.11, flat(0xffd05a), 0.14);
    mesh(root, new Three.CylinderGeometry(radius - 0.18, radius - 0.06, 0.3, 18), baseM, 0, -0.12, 0);
    mesh(
      root,
      new Three.CylinderGeometry(radius - 0.24, radius - 0.24, 0.12, 18),
      std(0xc5ad80),
      0,
      0.04,
      0,
    );
    a.position.y = 0.09;
  }
  obj.root.visible = true;
  obj.root.position.set(p.x, 0.42, p.z);
  obj.root.scale.setScalar(game.level === 1 ? 1.18 : 1);
  if (obj.team === p.team) return;
  obj.a.clear();
  obj.edge.material.color.set(tokens[p.team]);
  obj.team = p.team;
  let g = obj.a,
    blue = p.team === 1,
    red = p.team === 2,
    flag = blue ? 'FlagBlue' : 'FlagRed';
  function tower(x, z, scale) {
    model(blue ? 'TowerBlue' : 'TowerRed', g, x, 0, z, scale);
  }
  if (p.id === PORT) {
    model('StoneQuay', g, 0, -0.05, -0.76, 0.27);
    model('TimberPier', g, -0.2, -0.13, -1.84, 0.33);
    model('WharfHouse', g, 0.46, 0.1, 0.05, 0.29, -0.32);
    tower(-0.86, 0.06, 0.161);
    model(flag, g, 0.86, 0.1, -0.58, 0.45);
  } else if (p.lv === 2 && p.id !== 2) {
    model('Battlement', g, 0, 0, 0.61, 0.43);
    model('Battlement', g, 0, 0, -0.75, 0.43);
    model('Battlement', g, -1.25, 0, -0.1, 0.27, PI / 2);
    model('Battlement', g, 1.25, 0, -0.1, 0.27, PI / 2);
    tower(-1.12, 0.55, 0.156);
    tower(1.12, 0.55, 0.156);
    tower(0, -0.47, 0.231);
    box(g, wood, 0, 0.38, 0.92, 0.48, 0.75, 0.23);
    model('Brazier', g, -0.55, 0.04, 1.15, 0.27);
    model('Brazier', g, 0.55, 0.04, 1.15, 0.27);
  } else {
    model('Palisade', g, -0.4, 0, -0.86, 0.385);
    model('Palisade', g, -1.08, 0, -0.1, 0.36, PI / 2);
    if (p.id === 2 || p.id === 7) {
      model('WharfHouse', g, -0.18, 0.005, 0.12, p.id === 2 ? 0.337 : 0.265, 0.19);
      model('Brazier', g, 0.82, 0, 0.79, 0.275);
    } else if (red) model('Lookout', g, 0, 0, 0, 0.35);
    else if (blue) tower(-0.1, 0.1, 0.16);
    else {
      model('Battlement', g, 0, 0, 0.47, 0.359);
      box(g, wood, 0.21, 0.44, -0.22, 0.91, 0.84, 0.84);
      mesh(g, needle, cream, 0.21, 1.07, -0.22).scale.set(0.84, 0.7, 0.84);
    }
    if (p.team) model(flag, g, 0.76, 0, -0.27, 0.47);
    else box(g, oak, 0.76, 0.22, -0.27, 0.46, 0.44, 0.44);
  }
  g.traverse((o) => {
    if (o.material?.name === 'Art_ClothDark_blue') o.material = roof[p.team];
  });
  shadows(obj.root);
  refreshEffects();
}

function transport() {
  const g = group(),
    hull = group(g);
  const oakLight = std(0xcb965b);
  for (const [y, r, w, d, m] of [
    [0.23, 0.38, 2.24, 1.14, wood],
    [0.43, 0.085, 2.32, 1.19, iron],
    [0.51, 0.095, 2.38, 1.22, oak],
  ]) {
    const o = mesh(hull, new Three.CylinderGeometry(1, 0.88, r, 8, 1, false, PI / 8), m, 0, y, 0);
    o.scale.set(w, 1, d);
  }
  for (let j = -8; j <= 8; j++) {
    box(
      hull,
      j % 3 === 0 ? oakLight : oak,
      j * 0.236,
      0.56,
      0,
      0.23,
      0.064,
      Math.min(2.08, 2.05 - Math.max(0, Math.abs(j) - 5) * 0.26),
    );
  }
  for (let s of [-1, 1]) {
    for (let j = -4; j <= 4; j++) box(hull, wood, j * 0.408, 0.67, s * 1.02, 0.063, 0.33, 0.081);
    box(hull, gold, 0, 0.81, 1.02 * s, 3.46, 0.076, 0.081);
    box(hull, wood, 0, 0.618, 1.02 * s, 3.46, 0.109, 0.103);
    box(hull, iron, 1.13, 0.89, s * 0.37, 0.13, 0.65, 0.115);
    const disk = mesh(
      hull,
      new Three.CylinderGeometry(0.32, 0.32, 0.085, 12),
      gold,
      1.13,
      1.04,
      0.31 * s,
    );
    disk.rotation.x = PI / 2;
    box(hull, wood, 1.13, 0.65, 0, 0.92, 0.12, 0.76);
    box(hull, gold, 1.13, 1.04, 0.435 * s, 0.13, 0.13, 0.12);
  }
  mesh(hull, new Three.CylinderGeometry(0.255, 0.255, 0.58, 14), oakLight, 1.13, 1.04, 0).rotation.x =
    PI / 2;
  for (let i = -3; i <= 3; i++)
    mesh(hull, new Three.TorusGeometry(0.255, 0.028, 5, 16), wood, 1.13, 1.04, 0.069 * i);
  g.userData.mast = box(hull, wood, -1.57, 1.46, 0, 0.075, 2.18, 0.075);
  g.userData.flag = box(hull, teamMat[2], -1.98, 2.18, 0, 0.84, 0.5, 0.036);
  g.userData.braid = box(hull, cream, -1.63, 2.18, 0, 0.055, 0.49, 0.045);
  g.userData.halo = ring(g, 2.52, 0.047, flat(0xffdf81), 0.06);
  g.userData.halo.scale.y = 0.58;
  return g;
}

function boat(small) {
  const g = group(),
    hull = group(g);
  const mat = small ? teamMat[2] : gold;
  const body = mesh(
    hull,
    new Three.CylinderGeometry(1, 0.78, 0.5, 8, 1, false, PI / 8),
    wood,
    0,
    0.28,
    0,
  );
  body.scale.set(1.75, 1, 0.83);
  box(hull, oak, 0, 0.52, 0, 2.44, 0.15, 1.33);
  for (let side of [-1, 1]) {
    box(hull, mat, 0, 0.66, 0.67 * side, 2.48, 0.19, 0.12);
    box(hull, iron, -0.12, 0.38, 0.714 * side, 2.29, 0.08, 0.08);
  }
  box(hull, wood, -0.88, 1.43, 0, 0.09, 1.98, 0.09);
  const pennant = box(hull, mat, -0.48, 2.2, 0, 0.83, 0.46, 0.06);
  if (!small) g.userData.flag = pennant;
  box(hull, cream, -0.5, 2.22, 0.035, 0.11, 0.36, 0.021);
  box(hull, teamMat[2], 0.23, 1.29, 0, 1.15, 1.08, 0.23).rotation.z = 0.2;
  for (let i of [-1, 1])
    box(
      hull,
      flat(0xd0eee0, {
        transparent: true,
        opacity: 0.8,
      }),
      -1.2,
      0.063,
      0.77 * i,
      1.6,
      0.025,
      0.065,
    ).rotation.y = 0.32 * i;
  if (small) g.scale.setScalar(0.67);
  return g;
}

function setLandscape() {
  const easy = game.level === 1,
    id = game.level-1;
  if (!landscapes[id]) {
    let g = group();
    const spans=[];
    for(const {x,z,half} of spansFor(game.level)){
      const span=group(g,x,0,z);
      const n=Math.ceil(half*6);
      const timber=std(0xb27b46);
      box(span,wood,0,.28,0,1.68,.21,2*half);
      for(let i=0;i<n;i++)box(span,i%3?oak:timber,0,deckSpec.height-.0525,(i+.5)*2*half/n-half,1.64,.105,2*half/n-.022);
      for(const s of [-1,1]){
        box(span,wood,s*deckSpec.railX,.68,0,.085,.105,2*half);
        for(const k of [-1,0,1]){
          box(span,wood,s*deckSpec.railX,.38,k*(half-.1),deckSpec.postRadius*2,.92,deckSpec.postRadius*2);
          box(span,gold,s*deckSpec.railX,.85,k*(half-.1),.19,.1,.19);
        }
      }
      // Each bridge has its own materials for a local cutaway above passing boats.
      const mats=new Map();
      for(const mesh of span.children){
        if(!mats.has(mesh.material)){
          const m=mesh.material.clone();m.transparent=true;mats.set(mesh.material,m);
        }
        mesh.material=mats.get(mesh.material);
      }
      spans.push({x,materials:[...mats.values()]});
    }
    landscapes[id] = {
      spans,
      g,
      flow: surface(g, easy),
      stems:stemBatch,
    };
  }
  landscapes.forEach((l, k) => (l.g.visible = k === id));
  waterFlow = landscapes[id].flow;
  sun.color.set([0,0xffefd2,0xffefd2,0xfff6d9,0xffce9e,0xe2f1ff,0xffe3b2,0xffc2a8][game.level]);
  if(world.userData.meadow) world.userData.meadow.visible=!maps[game.level];
  for(const [i,o] of posts.entries()){
    const p=game.nodes[i+9];
    if(p) o.root.position.set(p.x,.41,p.z);
  }
  for(const {root,side,index} of piers){
    const x=game.nodes[index]?.x??(index===9?-10:10);
    root.position.set(x,0,river(x)+side*2.04);
  }
  locks.position.z=river(0)-gateOrigin;
  const lane=world.userData.dashed;
  if(lane) {
    const obj=new Three.Object3D();
    let i=0;
    for(let k=-42;k<=36;k++){
      const x=k*.41;if(Math.abs(x)<.65)continue;
      obj.position.set(x,.056,river(x));obj.scale.set(.15,.018,.045);
      obj.rotation.y=-Math.atan((river(x+.1)-river(x))/.1);obj.updateMatrix();
      lane.setMatrixAt(i++,obj.matrix);
    }
    lane.instanceMatrix.needsUpdate=true;
  }
  forts.visible = locks.visible = !easy;
  vessel.scale.setScalar(1);
  posts.forEach((o) => (o.root.visible = game.nodes.length > 9));
  shutter.position.y = 0.13;
  shadows(landscapes[id].g);
  shadows(forts);
  shadows(locks);
  posts.forEach((p) => shadows(p.root));
  refreshEffects();
}

function buildPost(p) {
  const root = group(world, p.x, 0.41, p.z),
    side = p.id === 9 ? 1 : -1;
  mesh(root, new Three.CylinderGeometry(1.22, 1.39, 0.31, 12), baseM, 0, -0.06, 0);
  model('StoneQuay', root, 0, 0.02, -side * 0.58, 0.18);
  model('Lookout', root, 0, 0.11, 0, 0.31, 0.2);
  model('Brazier', root, -0.7, 0.18, 0.47, 0.28);
  const pennants = ['FlagRed', 'FlagBlue'].map((k) => model(k, root, 0.76, 0.12, 0.35, 0.5));
  const edge = ring(root, 1.44, 0.12, flat(0xffffff), 0.16);
  const fl = mesh(root, needle, flat(0xffb530), -0.7, 1.04, 0.47);
  fl.scale.set(0.17, 0.45, 0.17);
  posts.push({
    root,
    pennants,
    edge,
    fl,
  });
}

let gateOrigin=0;
function buildWorld() {
  gateOrigin=river(0);
  locks = group();
  forts = group();
  for (let p of createGame(3).nodes.slice(9)) buildPost(p);
  for (const p of game.nodes.slice(0, SHIP)) village(p);
  for (let s of [-1, 1]) {
    let z = river(0) + s * 2.24;
    model('StoneQuay', locks, 0, 0.1, z, 0.19, PI / 2);
    model('Battlement', locks, 0, 0.31, z, 0.32, PI / 2);
    for (let x of [-0.54, 0.54]) {
      box(locks, wood, x, 1.14, z, 0.26, 2.48, 0.29);
      model('Brazier', locks, x, 2.37, z, 0.23);
    }
    model('Lookout', locks, 1.1, 0.42, z + s * 0.84, 0.39, 1.4);
    for (let x of [-10, 10]) {
      const z = river(x) + s * 2.04;
      const root=group(world,x,0,z);
      piers.push({root,side:s,index:x<0?9:10});
      model('TimberPier',root,0,.05,0,.245);
      model('Brazier',root,-.52,.18,0,.27);
    }
  }
  shutter = group(locks, 0, 0, river(0));
  for (let i = -7; i <= 7; i++) box(shutter, wood, 0, -0.86, 0.284 * i, 0.19, 2, 0.19);
  for (let y of [0, -0.76, -1.47]) box(shutter, iron, 0, y, 0, 0.26, 0.16, 4.65);
  for (let i of [-1, 1]) {
    model('TowerRed', forts, -19.55, 0.24, -7 + i * 1.83, 0.208);
    model('Battlement', forts, -19.55, 0.25, -7, 0.56, PI / 2);
    model('Brazier', forts, 14 + i * 1.62, 0.35, 3.53, 0.36);
  }
  model('KeepRed', forts, -14.5, 0.35, -9.7, 0.31);
  model('TowerRed', forts, -10.78, 0.36, -9.67, 0.185);
  model('TowerRed', forts, -18.25, 0.36, -9.67, 0.185);
  vessel = transport();
  hunter = boat(true);
  setLandscape();
  landscapeFX(vessel);
  const ln = flat(0xfff0bf, {
    transparent: true,
    opacity: 0.75,
  });
  const dashes = [];
  for (let i = -42; i <= 36; i++) {
    let x = i * 0.41;
    if (Math.abs(x) < 0.65) continue;
    dashes.push([x, 0.056, river(x), 0.15, 0.018, 0.045, 0, 0xffffff]);
    dashes[dashes.length - 1][6] = -Math.atan((river(x + 0.1) - river(x)) / 0.1);
  }
  world.userData.dashed = instances(block, dashes, ln);
}

export {
  buildWorld,
  forts,
  hunter,
  landscapes,
  locks,
  moving,
  posts,
  ring,
  setLandscape,
  shutter,
  teamMat,
  towns,
  vessel,
  village,
  waterFlow,
  wood,
};
