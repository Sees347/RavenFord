import { livingGiants } from '../combat/giants.js';
import { combatRules } from '../config/rules.js';
import { clamp, distance } from '../core/math.js';
import { game } from '../core/state.js';
import { launch } from './orders.js';

function expansion() {
  game.round++;
  for (const p of game.towns) {
    if (
      p.team !== 1 ||
      !p.auto ||
      p.rest > game.time ||
      p.n < combatRules.threshold ||
      p.threat > game.time
    )
      continue;
    const links = p.links.map((i) => game.nodes[i]),
      b = game.ship;
    const incoming = (q) => game.armies.some((a) => !a.done && a.to === q.id && a.team === 1);
    const choices = links.filter((q) => !incoming(q));
    let target = choices.find((q) => q.team === 1 && q.threat > game.time);
    if (
      !target &&
      b.team === 1 &&
      distance(p, b) < 9 &&
      !incoming(b) &&
      (b.n < 8 ||
        (b.threat > game.time && b.n<16) ||
        (game.patrol !== null && b.x - game.patrol < 7) ||
        b.n<16 && livingGiants().some((g) => g.kind === 2 && distance(g, b) < 6))
    )
      target = b;
    if (!target) target = choices.find((q) => !q.team) || choices.find((q) => q.team === 2);
    if (!target)
      target = choices.find(
        (q) =>
          q.team === 1 &&
          q.n < combatRules.threshold &&
          q.n + 6 < p.n &&
          q.links.some((i) => game.nodes[i].team !== 1) &&
          !(q.lastFrom === p.id && q.rest > game.time),
      );
    if (!target) continue;
    const n = Math.min(
      Math.floor(p.n) - combatRules.keep,
      clamp(Math.floor(p.n * combatRules.ratio), combatRules.minimum, combatRules.maximum),
    );
    if (n < combatRules.minimum) continue;
    launch(p, target, 1, n,p.units.splice(-n));
    game.armies.at(-1).auto = true;
    game.autoCount++;
    game.arrows.push({
      unitId: game.armies.at(-1).id,
      x: p.x,
      z: p.z,
      to: target,
      ttl: 2.8,
    });
  }
}

export { expansion };
