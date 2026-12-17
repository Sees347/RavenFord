// 派兵起点、出兵预览与实际扣兵共用规则。船上始终至少留一名守卫。

import {deploy} from './infantry.js';
import {pathLength} from '../config/bridges.js';
import { orderPose } from '../actor/movement.js';
import { LANDING_RADIUS, SHIP, dispatchRatios } from '../config/levels.js';
import { combatRules, voyage } from '../config/rules.js';
import { notify } from '../core/feedback.js';
import { distance } from '../core/math.js';
import { presentation } from '../core/presentation.js';
import { game } from '../core/state.js';

function start() {
  if (game.mode === 'ready') {
    game.mode = 'play';
    presentation.startMusic();
    presentation.sound('go');
  }
}

function canDispatch(p) {
  return p && !p.off && p.team === 1 && (p.id < SHIP || (p === game.ship && game.level > 1));
}

function inReach(p) {
  return p && !p.off && !p.fired && p !== game.ship && distance(game.ship, p) <= LANDING_RADIUS;
}

function troops(p, ratio = dispatchRatios[game.ratio]) {
  const n = Math.floor(p.n * ratio);
  return p === game.ship ? Math.max(0, Math.min(n, Math.floor(p.n) - 1)) : n;
}

function canStrike() {
  return game.mode === 'play' && game.level > 1 && game.ship.team === 1 && !game.strike;
}

function marchSpeed(){ return 3.2; }

function launch(p, target, team, n, units) {
  game.armies.push({
    id: game.seq++,
    from: p.id,
    flag: target.id === -1 ? target : null,
    to: target.id,
    team,
    n,
    x: p.x,
    z: p.z,
    speed: marchSpeed(p, target),
  });
  deploy(game.armies.at(-1),p,target,units);
}

export function gateDelay(targetX) {
  if (game.ship.x >= 0 || targetX <= 0) return 0;
  const secondsToGate = Math.max(0, voyage.gateX - game.ship.x) / game.speed;
  return Math.max(0, game.gate - secondsToGate);
}

// Compare arrival frames, including the current charge and the delay of an active gate.
// Reserves launch before arriving squads resolve on the same frame.

function postPreview(post, ids) {
  const frames = Math.ceil(((post.x - game.ship.x) / game.speed) * 60 - 1e-8);
  const delay = gateDelay(post.x);
  const limit = frames + Math.round(delay * 60);
  const boosted = Math.max(0, Math.ceil(60 * game.boost - 1e-8) - 1);
  let timely = 0,
    count = 0,
    first = Infinity;
  function include(p, n, speed) {
    if (!n) return;
    const ticks = Math.max(0, (((p===game.ship?distance(p,post):pathLength(game.level,p,post)) - 0.52) / speed) * 60);
    const needed = Math.max(1, Math.floor(Math.max(ticks / 2, ticks - boosted)) + 1);
    first = Math.min(first, needed / 60);
    if (needed < limit) timely += n;
    count += n;
  }
  for (const i of ids) {
    const p = game.nodes[i];
    if (canDispatch(p) && (p !== game.ship || inReach(post))) include(p, troops(p), marchSpeed(p, post));
  }
  for (const a of game.armies) if (a.to === post.id && a.team === 1) include(a, a.n, a.speed);
  return {
    first,
    timely,
    count,
  };
}

function dispatch(ids, id, team = 1, ratio = dispatchRatios[game.ratio]) {
  const target = id?.id === -1 ? id : game.nodes[id];
  if (target?.id === -1 && ids.includes(SHIP)) return;
  if (!target || target.off || !['ready', 'play'].includes(game.mode)) return;
  if (target.wave && target.team === team && !target.fired) {
    game.selected = [];
    notify('已控制' + target.name + '，无需继续派兵');
    return;
  }
  if (target.fired) {
    game.selected = [];
    notify(target.name + '已发兵，改派其他目标');
    return;
  }
  if (game.level === 1) ratio = 0.5;
  if (team === 1 && target === game.ship && ids.length === 1 && ids[0] === SHIP) return;
  if (
    team === 1 &&
    ids.includes(SHIP) &&
    canDispatch(game.ship) &&
    !inReach(target) &&
    target !== game.ship
  ) {
    game.selected = [];
    notify('超出登陆范围，请选择船边高亮的据点');
    return;
  }
  let total = 0;
  for (const from of new Set(ids)) {
    const p = game.nodes[from];
    if (
      !p ||
      p.team !== team ||
      p === target ||
      p.off ||
      from > SHIP ||
      (from === SHIP && !canDispatch(p))
    )
      continue;
    const n = troops(p, ratio);
    if (n < 1) {
      if (p === game.ship) notify('船上至少留 1 人，请先增援或提高出兵比例');
      continue;
    }
    if (p === game.ship) game.landed += n;
    p.rest = game.time + combatRules.priority;
    const outgoing=p.units.splice(-n);
    total += n;
    launch(p, target, team, n,outgoing);
    if (target.id === -1) game.unitId = game.armies.at(-1).id;
  }
  if (team === 1 && total) {
    start();
    game.selected = [];
    game.orders++;
    if (game.actor) orderPose('Command');
    notify(
      total +
        ' 人' +
        (id === SHIP
          ? target.team === 1
            ? ' 增援船只'
            : ' 前往截船'
          : target.team === 1
            ? ' 增援'
            : ' 进军') +
        ' · ' +
        target.name,
      'send',
      1.25,
    );
  }
}

function gate() {
  if (game.level === 1 || game.used || game.arrived || !['ready', 'play'].includes(game.mode)) return;
  start();
  game.used = true;
  game.gate = voyage.gateSeconds;
  game.gateHit = '未拦到船';
  if (game.actor && !game.actor.transfer) orderPose('Interact');
  notify(
    game.ship.x < 0
      ? '远程落闸 · ' + voyage.gateSeconds + ' 秒内可拦截绞盘船'
      : '闸门已落，留意后方追艇',
    'gate',
  );
}

function charge() {
  if (game.level === 1 || game.skill > 0 || !['ready', 'play'].includes(game.mode)) return;
  start();
  game.skill = voyage.boostCooldown;
  game.boost = voyage.boostSeconds;
  notify('急行令 · 我方部队行军速度翻倍 ' + voyage.boostSeconds + ' 秒', 'rush');
}

function tutorialHold() {
  return game.level === 1 && game.time < voyage.tutorialHoldSeconds && game.ship.team !== 1;
}

export {
  canDispatch,
  canStrike,
  charge,
  dispatch,
  gate,
  inReach,
  launch,
  postPreview,
  start,
  troops,
  tutorialHold,
};
