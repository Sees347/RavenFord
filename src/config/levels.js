import { maps,channel } from './maps.js';
import { chapters } from '../config/chapters.js';
// 初始据点和相邻关系。0–7 为城镇，8 为绞盘船，9 和 10 是双烽的渡口。

import { river } from '../core/math.js';

const dispatchRatios = [0.25, 0.5, 1],
  PORT = 3,
  SHIP = 8;
const LANDING_RADIUS = 9;
const initialNodes = [
  ['西境堡', -15, 6.2, 1, 40, 2],
  ['南哨', -5.7, 5.6, 1, 23, 1],
  ['石桥镇', 5.2, 6.15, 0, 8, 2],
  ['蓝湾港', 15, 5.35, 2, 12, 1],
  ['赤岩堡', -14.7, -6.2, 2, 22, 2],
  ['北哨', -5.4, -5.45, 0, 7, 1],
  ['松岭堡', 5.1, -6, 2, 17, 2],
  ['东隘', 14.7, -5.85, 0, 10, 1],
  ['绞盘船', -16, river(-16), 2, 16, 0],
];
// Stages share node IDs so a replay of the original battle remains deterministic.
const chapterNames = chapters.map(c=>c?.name || '');
const roads = [
  [1, 4],
  [0, 2, 5],
  [1, 3, 6],
  [2, 7],
  [0, 5],
  [4, 6, 1],
  [5, 7, 2],
  [6, 3],
];
const giantNames = ['守卫', '进攻', '截击'];

export { LANDING_RADIUS, PORT, SHIP, chapterNames, dispatchRatios, giantNames, initialNodes, roads };

// 每局单独创建据点对象，确保重开不会沿用上一局的兵力和阵营。
export function createNodes(level) {
  const nodes = initialNodes.map(([name, x, z, team, n, lv], id) => ({
    name,
    x,
    z,
    team,
    n,
    lv,
    id,
  }));
  if (level === 1) {
    for (const p of nodes) p.off = ![0, 1, PORT, SHIP].includes(p.id);
    Object.assign(nodes[0], {
      n: 36,
    });
    Object.assign(nodes[1], {
      x: 0,
      z: 5.8,
      n: 24,
    });
    nodes[PORT].n = 14;
    nodes[SHIP].n = 9;
  }
  const map=maps[level];
  if(map) map.points.forEach(([x,z],i)=>Object.assign(nodes[i],{x,z}));
  nodes[SHIP].z=channel(level,nodes[SHIP].x);
  const c=chapters[level];
  if (c.start) {
    [nodes[0].n,nodes[1].n,nodes[SHIP].n]=c.start;
    if(c.bases.includes(7)) nodes[7].team=2;
    if(level===5) {nodes[5].team=1;nodes[5].n=22;}
    if(level===7) {nodes[2].team=1;nodes[2].n=24;}
  }
  if (c.posts) {
    for (const [id, name, x, side, n, wave, to] of [
      [9, '西渡', map.posts[0], 1, 8, 16, SHIP],
      [10, '东渡', map.posts[1], -1, 12, 24, PORT],
    ]) {
      nodes.push({
        id,
        name,
        x,
        z: channel(level,x) + side * 3.34,
        team: 2,
        n,
        lv: 0,
        wave,
        to,
        fired: false,
      });
    }
  }
  return nodes;
}
