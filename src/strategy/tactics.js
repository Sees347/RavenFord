import { LANDING_RADIUS, SHIP } from '../config/levels.js';
import { combatRules, fieldRules } from '../config/rules.js';
import { shore } from '../core/collision.js';
import { clamp, distance, river, riverWidth } from '../core/math.js';
import { game } from '../core/state.js';

// A rally order never creates a map node or extra soldiers.
export function flagAt(x, z) {
  x = clamp(x, -fieldRules.edgeX, fieldRules.edgeX);
  const bank = z >= river(x) ? 1 : -1;
  z = bank * clamp(bank * z, bank * shore(x, bank), fieldRules.edgeZ);
  return { id: -1, x, z, name: '岸防旗' };
}

export const squads = () => game.armies.filter(m => m.team === 1 && !m.done && m.n > 0);
export const chosen = () => game.armies.find(m => m.id === game.unitId && !m.done && m.n > 0 && m.team === 1);
export const destination = m => m.hunt?.hp ? m.hunt : m.flag || game.nodes[m.to];
export const titleFor = m => m.hunt?.hp ? '迎击' + m.hunt.name :
  m.flag ? (distance(m,m.flag) <= .12 ? '驻守岸线' : '前往岸防旗') :
  (m.to === SHIP ? (game.ship.team === 1 ? '增援' : '截获') :
    game.nodes[m.to].team === 1 ? '进驻' : '攻占') + game.nodes[m.to].name;

export function redirect(m, target) {
  if (!m || !squads().includes(m) || !game.map || game.mode !== 'play' || !target) return false;
  const hunt = game.giants.includes(target);
  if (hunt ? !target.hp : target.id !== -1 && (game.nodes[target.id] !== target ||
      target.off || target.fired || (target.wave && target.team === 1))) return false;
  const flag = hunt || target.id === -1 ? flagAt(target.x, target.z) : null;
  if (m.from === SHIP && Math.abs(m.z-river(m.x)) <= riverWidth(m.x) &&
      (hunt || flag || distance(game.ship,target)>LANDING_RADIUS)) return false;
  game.arrows = game.arrows.filter(a => a.unitId !== m.id);
  m.hunt = hunt ? target : null;
  m.flag = flag;
  m.to = flag ? -1 : target.id;
  m.enemy = null;
  m.auto = false;
  m.direct = true;
  m.speed = 3.2 * (m.to !== SHIP && (m.z < 0) !== (target.z < 0) ? 0.55 : 1);
  game.redirects++;
  return true;
}

// A garrison patrol stays near its flag. It does not chase passing enemies across the map.
export function patrolTarget(m, giants) {
  if (m.hunt?.hp) return m.hunt;
  if (m.hunt) {
    m.hunt = null;
    m.flag = flagAt(m.x, m.z);
  }
  if (distance(m, m.flag) > combatRules.search) return null;
  let next = null, best = combatRules.search;
  for (const g of giants) {
    const d = distance(g, m);
    if (g.hp && distance(g, m.flag) <= combatRules.search && d <= best) {
      next = g;
      best = d;
    }
  }
  return next;
}
