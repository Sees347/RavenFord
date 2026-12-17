import { chapters, objective } from '../config/chapters.js';
// 先结算航行和渡口，再推进前线。船体损毁优先于交付，双目标交付优先于超时。

import { updateFront } from '../combat/front.js';
import { PORT } from '../config/levels.js';
import { voyage } from '../config/rules.js';
import { notify } from '../core/feedback.js';
import { river } from '../core/math.js';
import { presentation } from '../core/presentation.js';
import { game } from '../core/state.js';
import { deckState } from '../deck/state.js';
import { arrive } from './arrival.js';
import { canDispatch, tutorialHold } from './orders.js';
import { callReserves } from './reserves.js';

function finish(win, why) {
  game.mode = win ? 'win' : 'loss';
  game.aim = false;
  game.why = why;
  game.selected = [];
  presentation.sound(win ? 'win' : 'defeat');
}

function tickStrategy(dt) {
  if (deckState.duel || game.mode !== 'play') return;
  advanceTimersAndGarrisons(dt);
  advanceShip(dt);
  advancePatrol(dt);
  if (deckState.duel) return;
  updateFront(dt);
  if (!deckState.duel) checkOutcome();
}

function advanceTimersAndGarrisons(dt) {
  game.time += dt;
  for (let k of ['skill', 'boost', 'gate']) game[k] = Math.max(0, game[k] - dt);
  for (const p of game.towns) {
    if (p.off || p.team !== 1) continue;
    const cap = 40 * p.lv;
    p.n = p.n > cap ? Math.max(cap, p.n - 2 * dt) : Math.min(cap, p.n + 0.75 * p.lv * dt);
  }
}

function advanceShip(dt) {
  const ship = game.ship,
    port = game.nodes[PORT];
  if (!game.arrived) {
    game.speed = game.level === 1 ? (ship.team === 1 && port.team === 1 ? 3 : 1) : chapters[game.level].speed ?? voyage.speed;
    let nx = game.actor && tutorialHold() ? ship.x : ship.x + dt * game.speed;
    if (game.gate > 0 && ship.x < 0 && nx >= voyage.gateX) {
      nx = Math.max(ship.x, voyage.gateX);
      if (game.gateHit !== '拦住绞盘船') {
        game.gateHit = '拦住绞盘船';
        notify('绞盘船受阻 · 现在可以集中出兵', 'block');
      }
    }
    ship.x = Math.min(voyage.portX, nx);
    ship.z = river(ship.x);
    if (game.nodes.length > 9) callReserves();
    if (ship.x >= voyage.portX) {
      game.arrived = true;
      notify('到达港口！' + voyage.deliverySeconds + ' 秒内同时控制港口和船', 'arrival');
    }
  } else {
    const before = game.delivery;
    game.delivery -= dt;
    if (before > 5 && game.delivery <= 5) presentation.sound('urgent');
  }
}

function advancePatrol(dt) {
  const ship = game.ship;
  if (game.patrol === null) return;
  const nx = game.patrol + dt * (ship.x > 1.3 ? voyage.patrolSpeed : voyage.speed);
  if (game.gate > 0 && game.patrol < 0 && nx >= voyage.patrolGateX && ship.x > 0) {
    game.patrol = Math.max(game.patrol, voyage.patrolGateX);
    game.blocked += dt;
    if (game.gateHit !== '拦住追艇') {
      game.gateHit = '拦住追艇';
      notify('再拦 ' + voyage.retreatSeconds + ' 秒，追艇将撤离', 'block');
    }
    if (game.blocked >= voyage.retreatSeconds) {
      game.patrol = null;
      game.gateHit = '逼退追艇';
      notify('追艇撤离 · 敌方失去 ' + voyage.patrolTroops + ' 人增援', 'capture', 3.5);
    }
  } else game.patrol = nx;
  if (game.patrol !== null && ship.x - game.patrol <= 1.55) {
    game.patrol = null;
    arrive(ship, {
      team: 2,
      n: voyage.patrolTroops,
    });
    if (deckState.duel) return;
    if (!game.actor || game.time >= game.until || game.noticeCategory !== 'officer')
      notify(
        ship.team === 1
          ? '追艇抵达 · 护卫折损 ' + voyage.patrolTroops + ' 人'
          : '红方追艇登船 · 尽快夺船',
        'hit',
      );
  }
}

function checkOutcome() {
  const ship = game.ship,
    port = game.nodes[PORT];
  if (ship.hp <= 0) {
    finish(false, '绞盘船耐久耗尽，器械未能抵港');
    return;
  }
  if (game.arrived && ship.team === 1 && port.team === 1 && !objective(game)) finish(true, '绞盘船已安全交付蓝湾港');
  else if (game.delivery <= 0)
    finish(false, ship.team !== 1 ? '期限已到，绞盘船仍在敌方手中' : port.team !== 1 ? '未能在卸货前夺下蓝湾港' : '交付超时 · 还需' + objective(game));
  else if (
    !game.towns.some(canDispatch) &&
    !game.armies.some((a) => a.team === 1) &&
    !(canDispatch(ship) && ship.n >= 2)
  )
    finish(false, '失去全部岸上据点，增援中断');
}

export { tickStrategy };
