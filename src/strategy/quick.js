import { PORT } from '../config/levels.js';
import { fieldRules } from '../config/rules.js';
import { notify } from '../core/feedback.js';
import { distance } from '../core/math.js';
import { game } from '../core/state.js';
import { canDispatch, dispatch, inReach, troops } from './orders.js';

function nearestAlly(a) {
  let best = null,
    d = fieldRules.orders;
  for (const p of game.nodes) {
    if (!canDispatch(p) || p === game.ship || p.n < 2) continue;
    const r = distance(a, p);
    if (r < d) {
      best = p;
      d = r;
    }
  }
  return best;
}

function quickPair() {
  const a = game.actor,
    b = game.ship,
    port = game.nodes[PORT],
    near = nearestAlly(a);
  if (a.deck && canDispatch(b) && inReach(port) && troops(b)) return [b, port];
  if (!near) return [];
  const target = b.n<12 || game.arrived || port.team === 1 || near === port ? b : port;
  return [near, target];
}

function quickOrder() {
  if (game.level === 1 || game.map || game.actor.transfer) return;
  const [p, t] = quickPair();
  if (!p || !troops(p)) {
    notify('附近兵力不足，按 Tab 调度远处据点');
    return;
  }
  dispatch([p.id], t.id);
}

export { nearestAlly, quickOrder, quickPair };
