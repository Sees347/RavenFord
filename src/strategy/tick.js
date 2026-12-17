import {grow} from './infantry.js';
import {lastStand,callBlue} from '../combat/escort.js';
import { chapters } from '../config/chapters.js';
// 先结算航行和渡口，再推进前线。船体损毁优先于坚守成功。

import { updateFront } from '../combat/front.js';
import { PORT } from '../config/levels.js';
import { voyage } from '../config/rules.js';
import { notify } from '../core/feedback.js';
import { river } from '../core/math.js';
import { presentation } from '../core/presentation.js';
import { game } from '../core/state.js';
import { deckState } from '../deck/state.js';
import { arrive } from './arrival.js';
import { tutorialHold } from './orders.js';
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
  if(game.ship.hp<=0){checkOutcome();return}
  callBlue();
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
  for (const p of game.towns) grow(p,dt);
}

function advanceShip(dt) {
  const ship = game.ship,
    port = game.nodes[PORT];
  if (!game.arrived) {
    game.speed = game.level === 1 ? 1 : chapters[game.level].speed ?? voyage.speed;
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
      game.delivery=voyage.deliverySeconds;
      lastStand();
    }
  } else {
    const before = game.delivery;
    game.delivery=Math.max(0,game.delivery-dt);
    if(game.delivery<1e-8)game.delivery=0;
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
          ? '追艇撞击 · 驻军与船体共承受 '+voyage.patrolTroops+' 点伤害'
          : '红方追艇登船 · 尽快夺船',
        'hit',
      );
  }
}

function checkOutcome(){
  if(game.ship.hp<=0)finish(false,game.arrived?'港口防线失守，绞盘船已沉没':'船体耐久耗尽，未能抵港');
  else if(game.arrived && game.delivery<=0)finish(true,'抵港后坚守 20 秒，绞盘船安全！');
}

export { tickStrategy };
