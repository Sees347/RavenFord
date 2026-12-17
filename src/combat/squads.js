import { hurtGiant, livingGiants, nearest } from './giants.js';
import { SHIP } from '../config/levels.js';
import { combatRules } from '../config/rules.js';
import { clamp, distance } from '../core/math.js';
import { game } from '../core/state.js';
import { patrolTarget } from '../strategy/tactics.js';
import { arrive } from '../strategy/arrival.js';

function updateSquad(m, dt) {
  if (m.done) return;
  let t = m.flag || game.nodes[m.to],
    d = distance(m, t);
  const old = m.enemy;
  let g =
    old?.hp && distance(m, old) < combatRules.search + 0.5
      ? old
      : nearest(m, livingGiants(), combatRules.search);
  if (m.flag) {
    g = patrolTarget(m, game.giants);
    t = m.flag;
  } else if (m.direct) {
    // A move order bypasses distractions en route. Engage defenders inside the capture zone.
    g = d < combatRules.search && !t.wave && t !== game.ship && t.team !== 1
      ? nearest(t, livingGiants(), 2.5) : null;
  }
  if (m.to === SHIP && d < 2.2) g = null;
  m.enemy = g;
  m.cool = Math.max(0, (m.cool || 0) - dt);
  if (g) {
    const r = distance(m, g);
    if (r <= combatRules.range + 0.02) {
      if (!m.cool) {
        hurtGiant(g, clamp(Math.floor(m.n / combatRules.per), 1, combatRules.cap), m);
        m.cool = combatRules.volley;
      }
      return;
    }
  } else if (m.flag) {
    if (distance(m, t) <= 0.1) return;
  } else if (d < 0.58) {
    if (t === game.ship || t.wave || t.team === m.team) {
      arrive(t, m);
      m.done = true;
      return;
    }
    t.occupying = true;
    return;
  }
  const q = g || t,
    ds = Math.min(distance(m, q), dt * m.speed * (game.boost > 0 ? 2 : 1)),
    r = distance(m, q) || 1;
  m.x += ((q.x - m.x) * ds) / r;
  m.z += ((q.z - m.z) * ds) / r;
}

export { updateSquad };
