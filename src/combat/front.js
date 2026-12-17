import { waves, marchRaid } from '../strategy/counter.js';
// 处理战斗、自动推进与占领进度。改变调用顺序会影响同一帧的归属。

import { hurtGiant, livingGiants, nearest, updateGiant } from './giants.js';
import { updatePlayer } from './player.js';
import { summon } from './setup.js';
import { updateSquad } from './squads.js';
import { combatRules } from '../config/rules.js';
import { shore } from '../core/collision.js';
import { notify } from '../core/feedback.js';
import { clamp, distance } from '../core/math.js';
import { presentation } from '../core/presentation.js';
import { game } from '../core/state.js';
import { deckState } from '../deck/state.js';
import { expansion } from '../strategy/expansion.js';

function expireFeedback(dt) {
  for (const f of game.fx) f.life -= dt;
  game.fx = game.fx.filter((f) => f.life > 0);
  for (const f of game.arrows) f.ttl -= dt;
  game.arrows = game.arrows.filter((f) => f.ttl > 0);
}

function prepareTowns() {
  for (const p of game.towns) {
    p.occupying = false;
    if (p.team === 2 && p.revive && game.time >= p.revive && !p.guardian?.hp)
      summon(p, p.id === 3 ? 0 : p.id === 6 ? 2 : 1);
  }
}

function triggerAmbush() {
  const b = game.ship;
  if (game.level > 1 && b.x > -4.6 && !game.ambush) {
    game.ambush = true;
    if (game.level === 2) {
      if (!livingGiants().some((g) => g.kind === 1 && g.z > 1)) summon(null, 1, -10.5, 4.45);
      if (!livingGiants().some((g) => g.kind === 2 && distance(g, b) < 5))
        summon(null, 2, -1.95, shore(-1.95, 1));
    }
    const q = game.giants.find((g) => g.kind === 2 && g.hp);
    if (q) {
      q.think = 0;
      notify('截击巨人逼近 · 护船或先清理河岸', 'raid');
    }
  }
}

function defend(site, dt) {
  site.cool = Math.max(0, site.cool - dt);
  if (site.n < 1 || site.cool) return;
  const onShip = site === game.ship;
  const target = nearest(site, livingGiants(), onShip ? combatRules.shipRange : 2.65);
  if (!target) return;
  const damage = onShip
    ? combatRules.shipPower+Math.min(2,Math.floor(site.n/15))
    : clamp(Math.floor(site.n / combatRules.per), 1, combatRules.cap);
  hurtGiant(target, damage, site);
  site.cool = onShip ? combatRules.shipRate : combatRules.volley;
}

function occupy(town, dt) {
  if (town.n || !town.occupying || nearest(town, livingGiants(), 2.5)) {
    town.progress = 0;
    return;
  }
  town.progress += dt;
  if (town.progress < combatRules.capture) return;
  town.progress = 0;
  town.team = 1;
  town.revive = 0;
  town.hp = town.max;
  town.n = 0;
  town.rest = game.time + 2;
  game.captured++;
  presentation.flashAt(town, 1);
  notify(town.name + ' 投入补给 · 驻军恢复，右键蓝旗切换驻守', 'capture');
}

export function updateFront(dt) {
  expireFeedback(dt);
  prepareTowns();
  waves();
  if (game.nextWave <= game.time) {
    game.nextWave += combatRules.expand;
    expansion();
  }
  updatePlayer(dt);
  for (const g of game.giants) updateGiant(g, dt);
  for(const g of game.allies)updateGiant(g,dt);
  game.allies=game.allies.filter(g=>g.hp||g.dead>0);
  game.giants = game.giants.filter((g) => g.hp || g.dead > 0);
  triggerAmbush();
  for (const m of game.armies) {
    if (m.raid) marchRaid(m,dt);
    else updateSquad(m, dt);
    if (deckState.duel) return;
  }
  game.armies = game.armies.filter((m) => !m.done);
  if (game.unitId != null && !game.armies.some(m => m.id === game.unitId)) game.unitId = null;

  for (const town of game.towns) {
    if (town.team === 1) defend(town, dt);
    else occupy(town, dt);
  }
  if (game.ship.team === 1) defend(game.ship, dt);
}

