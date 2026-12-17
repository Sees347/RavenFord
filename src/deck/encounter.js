// 独立试练和追艇登船战的进出、暂停和结算。只有正式遭遇会改变船只归属。

import { syncMouseLook } from '../input/mouse-look.js';
import { leave } from '../actor/boarding.js';
import { frameClock } from '../app/clock.js';
import { quietBattle, sound, startMusic } from '../audio/mixer.js';
import { DECK_BONUS, fieldRules } from '../config/rules.js';
import { clearKeys, clearSelection, keys } from '../core/controls.js';
import { notify } from '../core/feedback.js';
import { PI } from '../core/math.js';
import { game } from '../core/state.js';
import { deckTarget, deckView } from './camera.js';
import { fightStep, readyEnemy } from './combat.js';
import { renderFight } from './render.js';
import { makeArena } from './scenery.js';
import { deckState } from './state.js';
import { resetCamera } from '../render/camera.js';
import { resize } from '../render/context.js';
import { renderWorld } from '../render/frame.js';
import { $ } from '../ui/dom.js';
import { updateHud } from '../ui/hud.js';
import { change } from '../ui/projection.js';
import { drawRoutes } from '../ui/routes.js';
import { panels } from '../ui/state.js';

function panel(en, title, text, yes, no, action, other) {
  const d = deckState.duel;
  syncMouseLook();
  d.left = false;
  d.tap = 0;
  d.dodge = false;
  keys.clear();
  $('dNo').hidden = !no;
  $('dCurtain').hidden = false;
  $('deckTop').hidden = $('deckBottom').hidden = $('dChain').hidden = true;
  change($('dTitle'), title);
  change($('dEn'), en);
  $('dText').innerHTML = text;
  change($('dYes'), yes);
  change($('dNo'), no);
  $('dYes').onclick = action;
  $('dNo').onclick = other;
  $('dYes').focus({
    preventScroll: true,
  });
}

function tally(pairs) {
  return (
    '<div class="countRow">' +
    pairs.map(([n, label]) => '<div><b>' + n + '</b>' + label + '</div>').join('') +
    '</div>'
  );
}

function offerDeck(n, training = false, sandbox = false) {
  if (deckState.duel || panels.menuOpen || panels.dialog) return;
  clearSelection();
  clearKeys();
  frameClock.accum = 0;
  const guard = sandbox ? 9 : Math.floor(game.ship.n);
  if (training) n = guard + DECK_BONUS + 6;
  const total = n - guard - DECK_BONUS;
  deckState.duel = {
    view: deckView(),
    phase: 'offer',
    training,
    sandbox,
    total,
    guard,
    n,
    t: 0,
    fx: [],
    foes: [],
    shake: 0,
    player: {
      x: 0,
      z: 0,
      hp: 10,
      face: PI,
      swing: 0,
      seq: 0,
      move: 0,
      clock: 0,
      speed: 0,
      phase: 0,
      until: 0,
      hurt: 0,
    },
  };
  const d = deckState.duel;
  deckState.arena ??= makeArena();
  deckState.arena.refresh();
  document.body.classList.add('dueling');
  $('deckMode').hidden = false;
  resize();
  sound('raid');
  panel(
    training ? 'TRAINING   /   甲板演练' : 'BOARDING   /   敌军登船',
    training ? '试守甲板' : '敌军突破防线',
    '你在船上，额外抵消 <b>10</b> 人。现有守军挡不住这波来敌。' +
      tally([
        [n, '来敌'],
        [guard + ' + 10', '守军 + 指挥官'],
        [total, '突破防线'],
      ]) +
      '亲自上阵，击退剩下的 <b>' +
      total +
      ' 人</b>。战斗中航船和战局计时暂停。<p>双方各 10 点生命。按住 J 连斩，每击 5 点，可同时命中多人。<br>敌兵蓄力后攻击，每次 1 点。按住 K 举盾，Shift 翻滚。<br>移动鼠标转镜，滚轮调距离，Q 锁定或解锁，E 切换目标。</p>' +
      '<p>' +
      (training
        ? '演练不损失兵力，可以重试或跳过。'
        : '守住甲板可保留 1 名守军。撤退或落败将失船，指挥官回岸。') +
      '</p>',
    '亲自上阵　↵',
    training ? '跳过演练' : '弃船撤回',
    () => startFight(d),
    () => exitDuel(false, true),
  );
  renderFight(d);
}

function startFight(d) {
  Object.assign(d, {
    view: deckView(),
    dodge: false,
    phase: 'fight',
    foes: [],
    fx: [],
    spawned: 0,
    spawn: 0.39,
    blocked: 0,
    kills: 0,
    best: 0,
    combo: 0,
    contact: -10,
    freeze: 0,
    endAt: null,
    t: 0,
    shake: 0,
  });
  Object.assign(d.player, {
    hp: 10,
    x: 0,
    z: 0,
    face: PI / 2,
    roll: 0,
    rest: 0,
    hurt: 0,
    swing: 0,
    seq: 0,
    last: 0,
    phase: 0,
    block: false,
  });
  readyEnemy(d);
  if (!d.training) readyEnemy(d);
  deckTarget(d);
  resumeFight();
  sound('go');
}

function resumeFight() {
  deckState.duel.phase = 'fight';
  syncMouseLook(true);
  deckState.duel.acc = 0;
  frameClock.last = performance.now();
  clearKeys();
  $('dCurtain').hidden = true;
  $('dYes').blur();
  $('deckTop').hidden = $('deckBottom').hidden = $('dChain').hidden = false;
  change($('battleTitle').lastElementChild, deckState.duel.training ? '甲板演练' : '甲板守卫战');
  startMusic();
}

function pauseFight() {
  const d = deckState.duel;
  if (!d || d.phase !== 'fight') return;
  d.phase = 'pause';
  quietBattle();
  panel(
    'ON HOLD',
    '战斗暂停',
    '航船与战局计时已暂停。<p>WASD 移动，按住 J 或鼠标左键连续攻击。<br>按住 K 格挡，Shift 翻滚。<br>移动鼠标或按方向键转镜，滚轮调远近。Q 或中键锁定，E 切换目标。</p>' +
      (d.training ? '退出演练不会损失兵力。' : '弃船后敌军将占领绞盘船。'),
    '继续战斗',
    d.training ? '退出演练' : '弃船撤回',
    resumeFight,
    () => exitDuel(false, true),
  );
}

function endDuel(win) {
  const d = deckState.duel;
  d.phase = 'result';
  const hp = d.player.hp;
  d.player.hp = 10;
  game.actor.hp = 10;
  sound(win ? 'seize' : 'loss');
  panel(
    win ? 'DECK SECURED' : 'REGROUP',
    win ? '守住甲板' : d.training ? '再试一次' : '防线失守',
    tally([
      [d.kills, '击退敌兵'],
      [d.best, '最高连击'],
      [d.blocked, '成功格挡'],
    ]) +
      (hp === 10 ? '无伤守卫　<b>10 / 10</b> 点生命' : '战后恢复　<b>' + hp + ' → 10</b> 点生命') +
      '<p>' +
      (d.training
        ? win
          ? '演练完成，回到原战局继续指挥。'
          : '看见红圈先举盾，再松开 K，按住 J 反击。'
        : win
          ? '保住绞盘船和 1 名守军。记得从岸上调兵增援。'
          : '敌军已占船。返回岸上，重新派兵夺船。') +
      '</p>',
    d.training && !win
      ? '重新演练'
      : d.sandbox
        ? '返回前线'
        : d.training
          ? '继续教学'
          : win
            ? '继续护航'
            : '返回岸上',
    d.training && !win ? '跳过演练' : '',
    () => (d.training && !win ? startFight(d) : exitDuel(win)),
    () => exitDuel(false, true),
  );
  $('dNo').hidden = !(d.training && !win);
}

function exitDuel(win, skip = false) {
  const d = deckState.duel;
  if (!d) return;
  const a = game.actor,
    b = game.ship;
  deckState.duel = null;
  syncMouseLook();
  $('deckMode').hidden = true;
  $('dNo').hidden = false;
  document.body.classList.remove('dueling');
  frameClock.last = performance.now();
  frameClock.accum = 0;
  clearKeys();
  a.hp = 10;
  resetCamera();
  if (d.training) {
    if (!d.sandbox) a.drilled = true;
    notify(skip ? '已退出演练 · 兵力不变' : '演练完成 · 生命已回满，兵力不变', 'join');
  } else {
    a.spent += 10;
    a.defeated += d.kills || 0;
    if (win) {
      b.n = 1;
      notify('守船成功 · 生命回满，请增援绞盘船', 'seize', 3);
    } else {
      b.n = Math.max(1, d.total - (d.kills || 0));
      b.team = 2;
      game.changes++;
      leave(true);
    }
  }
  resize();
  renderWorld(a.clock, 0);
  drawRoutes();
  updateHud();
  if (game.mode === 'play') startMusic();
}

function duelFrame(dt) {
  const d = deckState.duel;
  if (d.phase !== 'fight') return;
  d.acc += Math.min(dt, 0.12);
  while (d.acc >= fieldRules.step && d.phase === 'fight') {
    advanceFight(d, fieldRules.step);
    d.acc -= fieldRules.step;
  }
  renderFight(d);
}

function advanceFight(d, dt) {
  const won = fightStep(d, dt);
  if (typeof won === 'boolean') endDuel(won);
}

export { advanceFight, duelFrame, offerDeck, pauseFight, resumeFight };
