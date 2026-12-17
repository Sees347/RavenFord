import {transfer} from './infantry.js';
import { leave } from '../actor/boarding.js';
import { DECK_BONUS } from '../config/rules.js';
import { notify } from '../core/feedback.js';
import { presentation } from '../core/presentation.js';
import { game } from '../core/state.js';
import { launch } from './orders.js';

function arrive(p, a) {
  // A late detachment keeps marching to the same objective, but cannot flip the wave.
  if (p.fired || (p.wave && p.team === a.team)) {
    launch(p, game.nodes[p.to], a.team, a.n,a.units);
    if (a.team === 1) notify('部队继续前往' + game.nodes[p.to].name);
    return;
  }
  if (p.team === a.team) {
    transfer(p,a);
    if (a.team === 1) presentation.sound('join');
    return;
  }
  // Only the excess can board. A fighter never becomes dispatchable garrison.
  if (p === game.ship && a.team === 2 && p.team === 1 && game.actor?.deck) {
    if (a.n > p.n + DECK_BONUS) {
      presentation.offerDeck(a.n);
      return;
    }
    const stopped = Math.min(DECK_BONUS, a.n);
    game.actor.spent += stopped;
    p.n = Math.max(0, p.n - (a.n - stopped));
    notify('亲自守备 · 抵消 ' + stopped + ' 人，船上剩 ' + p.n + ' 人', 'join', 2.4, 'officer');
    return;
  }
  const count = a.n;
  if (!count) return;
  if (game.actor) presentation.flashAt(p, a.team);
  const defenders=p.n;
  p.n-=count;
  if (defenders>=count) {
    if(a.units)a.n=0;
    presentation.sound('hit');
    return;
  }
  const old = p.team;
  p.team = a.team;
  if(a.units){a.n=count-defenders;transfer(p,a)}else p.n=count-defenders;
  game.selected = game.selected.filter((i) => i !== p.id);
  if (p === game.ship) {
    game.changes++;
    if (p.team === 1) {
      game.seized ??= game.time;
      notify(
        game.level === 1 ? '已夺船 · 派兵夺港，F 可选登船' : '已夺船 · 从船拖线登陆，按 G 破阵',
        'seize',
      );
    } else if (game.actor?.deck) leave(true);
    else {
      game.aim = false;
      notify('绞盘船被夺回，立即派兵夺回控制权', 'loss');
    }
  } else if (p.wave) {
    game.captured++;
    notify('拿下' + p.name + '！船经过时 ' + p.wave + ' 人将驰援' + game.nodes[p.to].name, 'capture');
  } else if (a.team === 1) {
    game.captured++;
    notify('占领 · ' + p.name, 'capture');
  } else if (old === 1) notify(p.name + ' 已失守', 'loss');
}

export { arrive };
