// 甲板专用规则。每步返回 true 或 false 表示战斗已结束，其余情况继续。

import { ac, cue, muted, sound } from '../audio/mixer.js';
import { MAX_FOES } from '../config/rules.js';
import { keys } from '../core/controls.js';
import { PI, clamp, distance } from '../core/math.js';
import { game } from '../core/state.js';
import { followStep } from './camera.js';
import { deckState } from './state.js';

function readyEnemy(d) {
  let rig = deckState.arena.pool.find((o) => !d.foes.some((e) => e.rig === o));
  if (!rig || d.spawned >= d.total) return;
  const i = d.spawned++,
    s = i % 2 ? -1 : 1;
  const x = s * 4.65,
    z = [0, 0.85, -1.3, -0.92, 1.32, 0, -0.47, 0.6][i % 8];
  d.foes.push({
    x,
    z,
    rig,
    hp: 10,
    face: 0,
    t: 0,
    stun: 0,
    flash: 0,
    wind: 0,
    cool: 0.44,
    age: 0,
    walk: 0,
    vx: 0,
    vz: 0,
  });
}

function burst(d, p, txt, color = '#fff1b1', n = 7) {
  d.fx.push({
    x: p.x,
    z: p.z,
    y: 1.16,
    txt,
    color,
    age: 0,
    max: 0.61,
  });
  for (let j = 0; j < n; j++) {
    const a = Math.random() * PI * 2,
      r = 0.9 + Math.random() * 1.9;
    d.fx.push({
      x: p.x,
      z: p.z,
      y: 0.62,
      color,
      age: 0,
      max: 0.2 + Math.random() * 0.18,
      vx: Math.sin(a) * r,
      vz: Math.cos(a) * r,
      vy: Math.random() * 2.4,
    });
  }
}

function fightStep(d, dt) {
  if (d.freeze > 0) {
    d.freeze -= dt;
    return;
  }
  d.t += dt;
  d.shake = Math.max(0, d.shake - dt * 3);
  const p = d.player;
  p.hurt = Math.max(0, p.hurt - dt);
  p.swing = Math.max(0, p.swing - dt);
  followStep(d, dt);
  if (!p.roll && !p.block && !p.swing && (keys.has('KeyJ') || d.left || d.tap > 0)) {
    p.swing = 0.294;
    p.seq++;
    d.tap = 0;
    if (!muted && ac) cue('flag', 0.13, 0, 1.7);
  }
  d.tap -= dt;
  if (p.swing > 0.183 && p.swing < 0.23 && p.last !== p.seq) {
    p.last = p.seq;
    let hits = 0,
      dead = 0;
    for (const e of d.foes) {
      const r = distance(e, p);
      if (e.hp <= 0 || r > 1.92) continue;
      if (r > 0.78 && Math.cos(Math.atan2(e.x - p.x, p.z - e.z) - p.face) < -0.46) continue;
      e.hp -= 5;
      e.flash = 0.13;
      e.stun = 0.18;
      e.wind = 0;
      e.cool = 0.32;
      e.vx = (e.x - p.x) * 1.18;
      e.vz = (e.z - p.z) * 1.18;
      hits++;
      burst(d, e, '−5', e.hp ? '#fff6cf' : '#ffe07a', e.hp ? 5 : 12);
      if (!e.hp) {
        e.fall = 0.25;
        d.kills++;
        dead++;
      }
    }
    if (hits) {
      d.freeze = dead ? 0.052 : 0.028;
      d.shake = dead ? 0.24 : 0.12;
      d.combo = (d.t - d.contact < 1.42 ? d.combo : 0) + hits;
      d.contact = d.t;
      d.best = Math.max(d.best, d.combo);
      sound('hit');
      if (dead && !muted && ac) cue('buckle', 0.24, 0, 1.32);
    }
  }
  d.spawn -= dt;
  if (
    d.spawn <= 0 &&
    d.spawned < d.total &&
    d.foes.length < MAX_FOES &&
    (!d.training || d.kills || d.spawned === 0)
  ) {
    readyEnemy(d);
    d.spawn = d.training ? 0.24 : 0.19;
  }
  for (const e of d.foes) {
    if (!e.hp) {
      e.fall -= dt;
      continue;
    }
    e.age += dt;
    e.flash -= dt;
    e.stun -= dt;
    e.cool -= dt;
    e.x += e.vx * dt;
    e.z += e.vz * dt;
    e.vx *= 0.85;
    e.vz *= 0.85;
    const r = Math.max(0.001, distance(e, p)),
      nx = (p.x - e.x) / r,
      nz = (p.z - e.z) / r;
    if (e.wind > 0) {
      e.wind -= dt;
      if (e.wind <= 0) {
        e.cool = 1.02;
        e.slash = 0.21;
        if (r <= 1.06) {
          if (p.block) {
            burst(d, p, '格挡', '#99edff', 9);
            sound('hit');
            e.vx = -nx * 4;
            e.vz = -nz * 4;
            d.blocked++;
          } else if (!p.hurt && !(p.roll > 0.055 && p.roll < 0.41)) {
            p.hp--;
            game.actor.hp = p.hp;
            p.hurt = 0.56;
            d.shake = 0.3;
            burst(d, p, '−1', '#ff9579');
            sound('block');
          }
        }
      }
    } else if (e.stun <= 0) {
      e.face = Math.atan2(nx, -nz);
      if (r > 0.82) {
        const s = (d.training && d.kills === 0 ? 1.17 : 1.58) * dt;
        e.x += s * nx;
        e.z += s * nz;
        e.walk += dt * 10;
      } else if (e.cool <= 0) e.wind = d.training ? 1.45 : 1.1;
    }
    if (r < 0.59) {
      e.x -= nx * (0.59 - r) * 0.45;
      e.z -= nz * (0.59 - r) * 0.45;
    }
    for (const o of d.foes)
      if (o !== e && o.hp > 0) {
        const a = distance(o, e) || 1;
        if (a < 0.55) {
          const v = ((0.55 - a) * 0.27) / a;
          e.x += (e.x - o.x) * v;
          e.z += (e.z - o.z) * v;
        }
      }
    e.x = clamp(e.x, -4.65, 4.65);
    e.z = clamp(e.z, -2.46, 2.46);
    e.slash = Math.max(0, (e.slash || 0) - dt);
  }
  d.foes = d.foes.filter((e) => e.hp || e.fall > 0);
  d.fx = d.fx.filter((f) => (f.age += dt) < f.max);
  if (p.hp <= 0) return false;
  else if (d.kills === d.total && (d.endAt ??= d.t + 0.4) <= d.t) return true;
}

export { fightStep, readyEnemy };
