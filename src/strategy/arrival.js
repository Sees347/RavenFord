import {transfer} from './infantry.js';
import { damageShip } from '../combat/escort.js';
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
  if(p===game.ship){
    damageShip(a.n);
    if(a.units)a.n=0;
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
  if (p.wave) {
    game.captured++;
    notify('拿下' + p.name + '！船经过时 ' + p.wave + ' 人将驰援' + game.nodes[p.to].name, 'capture');
  } else if (a.team === 1) {
    game.captured++;
    notify('占领 · ' + p.name, 'capture');
  } else if (old === 1) notify(p.name + ' 已失守', 'loss');
}

export { arrive };
