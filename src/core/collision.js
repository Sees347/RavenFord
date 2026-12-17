// 地形和建筑碰撞。树木位置由初始化方传入，逻辑层无需加载 Three.js。

import { spansFor,deckSpec } from '../config/bridges.js';
import { PORT } from '../config/levels.js';
import { fieldRules } from '../config/rules.js';
import { clamp, groundHeight, river, riverWidth } from './math.js';
import { game } from './state.js';

// Independent field colliders. No obstacle is consulted by the marching simulation.
let barriers = [];
let spans = [];

export function bridgeAt(x,z) {
  return spans.find(s=>Math.abs(x-s.x)<deckSpec.railX && Math.abs(z-s.z)<=s.half);
}

// The solid side rails admit walkers only through an end of the span.
// Blend the short approach into the bank, keeping the actual deck flat.
export function officerFloor(x,z) {
  if (bridgeAt(x,z)) return deckSpec.height;
  const land=floorAt(x,z);
  for(const s of spans){
    const run=Math.abs(z-s.z)-s.half;
    if(run>=0 && run<.32 && Math.abs(x-s.x)<deckSpec.railX)
      return land+(deckSpec.height-land)*(1-run/.32);
  }
  return land;
}

function fieldLayout(treeStems) {
  barriers = [];
  function addWall(x, z, rx, rz, top) {
    barriers.push({
      x,
      z,
      rx,
      rz,
      top,
    });
  }
  for (const p of game.nodes) {
    if (p.off || p === game.ship) continue;
    const k = game.level === 1 ? 1.18 : 1;
    const part = (x, z, w, d, h) => addWall(p.x + k * x, p.z + k * z, k * w, k * d, 0.55 + h * k);
    if (p.wave) part(0, 0, 0.41, 0.41, 1.95);
    else if (p.id === PORT) {
      part(0.46, 0.05, 0.79, 0.73, 1.9);
      part(-0.86, 0.06, 0.45, 0.45, 2.1);
    } else if (p.lv === 2 && p.id !== 2) {
      part(0, -0.11, 1.49, 1.07, 1.35);
      part(0, -0.47, 0.63, 0.63, 2.81);
      for (const x of [-1.12, 1.12]) part(x, 0.55, 0.44, 0.44, 1.89);
    } else {
      part(-0.4, -0.86, 0.8, 0.1, 1.05);
      part(-1.08, -0.1, 0.11, 0.73, 1);
      if (p.id === 2 || p.id === 7) part(-0.18, 0.12, 0.87, 0.76, 2);
      else part(0, 0.03, 0.52, 0.56, 2);
    }
  }
  if (game.level > 1)
    for (const s of [-1, 1]) {
      addWall(1.1, river(0) + s * 3.08, 0.48, 0.48, 2.73);
      addWall(0, river(0) + s * 2.24, 0.71, 0.32, 2.55);
    }
  spans=spansFor(game.level);
  for(const s of spans) for(const sign of [-1,1]){
    addWall(s.x+sign*deckSpec.railX,s.z,deckSpec.postRadius,s.half,deckSpec.railTop);
    barriers.at(-1).rail=true;
  }
  for (const [x, y, z] of treeStems)
    if (Math.abs(z) < 9 && Math.abs(x) < 18.6) addWall(x, z, 0.077, 0.077, y * 1.85);
}

function shore(x, bank) {
  return river(x) + bank * (riverWidth(x) + 0.46);
}

function landPoint(x, z, bank, r = fieldRules.radius, ignoreRails = false) {
  x = clamp(x, -fieldRules.edgeX, fieldRules.edgeX);
  z = !bank ? clamp(z,-fieldRules.edgeZ,fieldRules.edgeZ) : bank * clamp(bank * z, bank * shore(x, bank), fieldRules.edgeZ);
  for (let k = 0; k < 4; k++) {
    let hit = false;
    for (const ob of barriers) {
      // Giants have independent riverbed navigation and do not spawn on deck.
      if(ob.rail && ignoreRails) continue;
      let dx = x - ob.x,
        dz = z - ob.z,
        px = ob.rx + r - Math.abs(dx),
        pz = ob.rz + r - Math.abs(dz);
      if (px <= 0 || pz <= 0) continue;
      hit = true;
      if (px < pz) x += (dx < 0 ? -1 : 1) * (px + 0.0001);
      else z += (dz < 0 ? -1 : 1) * (pz + 0.0001);
    }
    x = clamp(x, -fieldRules.edgeX, fieldRules.edgeX);
    z = !bank ? clamp(z,-fieldRules.edgeZ,fieldRules.edgeZ) : bank * clamp(bank * z, bank * shore(x, bank), fieldRules.edgeZ);
    if (!hit) break;
  }
  return {
    x,
    z,
  };
}

function safe(q) {
  return !barriers.some(
    (o) =>
      Math.abs(q.x - o.x) < o.rx + fieldRules.radius - 0.00001 &&
      Math.abs(q.z - o.z) < o.rz + fieldRules.radius - 0.00001,
  );
}

function shoreExit(x, bank) {
  let best = null,
    cost = Infinity;
  for (let i = 0; i <= 16; i++)
    for (let sign of [-1, 1]) {
      const u = x + 0.2 * i * sign,
        q = landPoint(u, shore(u, bank) + bank * 0.19, bank);
      const d = Math.hypot(q.x - x, q.z - river(x));
      if (d < cost && safe(q) && !bridgeAt(q.x,q.z)) {
        best = q;
        cost = d;
      }
    }
  return best;
}

function floorAt(x, z) {
  let y = groundHeight(x, z);
  for (const p of game.nodes) {
    if (p.off || p === game.ship) continue;
    const r = p.wave ? 1.29 : (p.lv === 2 ? 1.91 : 1.59) * (game.level === 1 ? 1.18 : 1);
    const mix = clamp((r + 0.18 - Math.hypot(x - p.x, z - p.z)) / 0.25, 0, 1);
    y = Math.max(y, y + (0.558 - y) * mix);
  }
  return y;
}

export { barriers, fieldLayout, floorAt, landPoint, safe, shore, shoreExit };
