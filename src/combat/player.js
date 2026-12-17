import { hurtGiant, livingGiants, nearest } from './giants.js';
import { combatRules, fieldRules } from '../config/rules.js';
import { landPoint } from '../core/collision.js';
import { setView } from '../core/controls.js';
import { notify } from '../core/feedback.js';
import { deltaAngle, PI, clamp, distance } from '../core/math.js';
import { presentation } from '../core/presentation.js';
import { game } from '../core/state.js';
import { start } from '../strategy/orders.js';

function selectGiant(cycle = false) {
  const a = game.actor;
  if (a.down || game.map || a.transfer) return;
  if (a.lock && !cycle) {
    a.lock = null;
    return;
  }
  const options = livingGiants().filter(
    (g) => distance(a, g) < 11 && Math.abs(deltaAngle(Math.atan2(g.x - a.x, a.z - g.z) - a.yaw)) < 1.48,
  );
  const weight = (g) =>
    distance(a, g) + Math.abs(deltaAngle(Math.atan2(g.x - a.x, a.z - g.z) - a.yaw)) * 3;
  options.sort((g, h) => weight(g) - weight(h));
  a.lock = options[(options.indexOf(a.lock) + 1) % options.length] || null;
  if (a.lock) {
    a.learnLock = true;
    presentation.sound('select');
    start();
  } else {
    start();
    notify('前方没有可锁定的巨人');
  }
}

function swingStart() {
  const a = game.actor;
  if (game.map || a.down || a.transfer || a.cd || !['ready', 'play'].includes(game.mode)) return;
  start();
  const q =
    a.lock ||
    nearest(
      a,
      livingGiants().filter((g) => Math.cos(Math.atan2(g.x - a.x, a.z - g.z) - a.yaw) > 0.18),
      combatRules.swordRange + 0.42,
    );
  beginSwing(a, q);
}

function beginSwing(a, q) {
  a.face = q ? Math.atan2(q.x - a.x, a.z - q.z) : a.yaw;
  a.cd = combatRules.attack;
  a.slash = combatRules.anticipation + combatRules.recover;
  a.doneHit = false;
  a.chain++;
  presentation.sound('order');
}

function updatePlayer(dt) {
  const a = game.actor;
  for (const k of ['cd', 'hurt']) a[k] = Math.max(0, a[k] - dt);
  if (a.down) {
    a.down = Math.max(0, a.down - dt);
    if (!a.down) {
      const sites = game.towns.filter((t) => t.team === 1);
      const home = nearest(
        a,
        sites.filter((t) => !nearest(t, livingGiants(), 3.6)),
      ) ||
        nearest(a, sites) || {
          x: -15,
          z: 5,
        };
      const bank = Math.sign(home.z),
        q = landPoint(home.x, home.z - bank * 2.5, bank);
      Object.assign(a, q, {
        bank,
        hp: combatRules.playerHP,
        hurt: combatRules.immune,
        yaw: 1.4,
        face: 1.4,
        zoom: fieldRules.distance,
        pitch: fieldRules.pitch,
      });
      game.respawns++;
      setView(false, true);
      presentation.resetCamera();
      notify('重新集结 · ' + (home.name || '西岸'), 'join');
    }
    return;
  }
  if (a.lock && (!a.lock.hp || distance(a, a.lock) > 12)) a.lock = null;
  if (a.lock && !game.map) {
    const aim = Math.atan2(a.lock.x - a.x, a.z - a.lock.z);
    a.yaw += clamp(deltaAngle(aim - a.yaw) * (1 - Math.exp(-10 * dt)), -5 * dt, 5 * dt);
    a.face += deltaAngle(aim - a.face) * (1 - Math.exp(-19 * dt));
    a.pitch += (0.129 - a.pitch) * (1 - Math.exp(-4 * dt));
  }
  if (game.map && game.mode === 'play' && !a.transfer && !a.cd && !a.slash) {
    // Face the closest giant without turning the player's camera or moving to chase.
    const target = nearest(a, livingGiants(), combatRules.swordRange);
    if (target) beginSwing(a, target);
  } else if (a.held && !a.cd) swingStart();
  if (a.slash) {
    a.slash = Math.max(0, a.slash - dt);
    if (!a.doneHit && a.slash <= combatRules.recover) {
      a.doneHit = true;
      if (!a.transfer && game.mode === 'play') {
        const targets = livingGiants().filter(
          (g) =>
            distance(a, g) <= combatRules.swordRange &&
            Math.cos(Math.atan2(g.x - a.x, a.z - g.z) - a.face) >=
              Math.cos((combatRules.arc * PI) / 360),
        );
        targets.sort((g, h) => distance(a, g) - distance(a, h));
        for (const g of targets.slice(0, combatRules.targets)) hurtGiant(g, combatRules.playerHit, a);
      }
    }
  }
}

export { selectGiant, swingStart, updatePlayer };
