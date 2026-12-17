import {roster} from '../strategy/infantry.js';
import {linksFor} from '../config/maps.js';
import { chapters } from '../config/chapters.js';
// 战役特有的初始状态与巨人生成规则。

import { livingGiants } from './giants.js';
import { giantNames, roads, PORT, SHIP } from '../config/levels.js';
import { combatRules } from '../config/rules.js';
import { landPoint } from '../core/collision.js';
import { game } from '../core/state.js';

function initCampaign() {
  const a = game.actor;
  Object.assign(game, {
    giants: [], allies: [], guardLoss:0, relief:null, finalWave:null,
    serial: 0,
    fx: [],
    autoCount: 0,
    slain: 0,
    assists: 0,
    respawns: 0,
    round: 0,
    nextWave: combatRules.expand,
    arrows: [],
    hits: 0,
    autoHits: 0,
  });
  game.towns = game.nodes.slice(0, SHIP).filter((p) => !p.off);
  for (const p of game.towns) {
    const max = p.id === PORT ? 25 : p.lv === 2 ? 20 : 10;
    Object.assign(p, {
      auto: true,
      hp: max,
      max,
      progress: 0,
      rest: 0,
      revive: 0,
      cool: 0,
      threat: 0,
      links: game.level === 1 ? [[1], [0, 3], [], [1]][p.id] : linksFor(game.level,p.id,roads),
    });
    if (p.team !== 1) p.n = 0;
  }
  Object.assign(game.ship, {
    hp: combatRules.hull, maxHp:combatRules.hull,
    cool: 0,
    threat: 0,
  });
  game.soldierSeq=0;
  for(const p of game.nodes)if(!p.off)roster(p);
  if (game.level === 1) {
    a.yaw = a.face = 1.29;
    summon(null, 0, -14.7, 3.04);
    summon(game.nodes[PORT], 0, 12.7, 4.65);
  } else if(game.level>=3) {
    const [, , ,port,red,,ridge]=game.nodes;
    summon(port,0,port.x-2.1,port.z);
    summon(red,1,red.x,red.z+2.3);
    summon(ridge,2,ridge.x-1.5,ridge.z+2.2);
  } else {
    summon(game.nodes[PORT], 0, 12.9, 5.4);
    summon(game.nodes[4], 1, -14.5, -3.95);
    summon(game.nodes[6], 2, 3.5, -3.55);
  }
}

function summon(home, kind, x, z) {
  if (livingGiants().filter(g=>!g.final).length >= (chapters[game.level].cap ?? combatRules.limit)) return false;
  const h = home || game.nodes[0];
  const q = landPoint(x ?? h.x, z ?? h.z - 2.35 * Math.sign(h.z), Math.sign(z ?? h.z), 0.39, true);
  const g = {
    ...q,
    ox: q.x,
    oz: q.z,
    home,
    kind,
    id: ++game.serial,
    hp: combatRules.giantHP,
    face: -1.38,
    walk: 0,
    flash: 0,
    cd: 0.65,
    wind: 0,
    age: 0,
    dead: 0,
    focus: null,
    think: 0,
    mode: '待机',
    name: giantNames[kind] + '巨人',
    bank: Math.sign(q.z),
  };
  game.giants.push(g);
  if (home) {
    home.guardian = g;
    home.revive = 0;
  }
  return true;
}

export { initCampaign, summon };
