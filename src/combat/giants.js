// 巨人的选敌、攻击、伤害及死亡处理。

import { damageShip } from './escort.js';
import { combatRules } from '../config/rules.js';
import { shore } from '../core/collision.js';
import { clearSelection, setView } from '../core/controls.js';
import { notify } from '../core/feedback.js';
import { deltaAngle, clamp, distance, river, riverWidth } from '../core/math.js';
import { presentation } from '../core/presentation.js';
import { game } from '../core/state.js';
import { canStrike } from '../strategy/orders.js';

const nearest = (p, list, lim = Infinity) => {
  let best = null,
    min = lim;
  for (const t of list) {
    const d = distance(p, t);
    if (d <= min) {
      min = d;
      best = t;
    }
  }
  return best;
};
const livingGiants = () => game.giants.filter((g) => g.hp > 0);

function textHit(p, msg, color = '#ffe089', height = 1.6) {
  if (game.fx.length > 20) game.fx.shift();
  game.fx.push({
    x: p.x,
    z: p.z,
    msg,
    color,
    height,
    life: 0.78,
  });
}

function hurtGiant(g, n, source) {
  if (!g?.hp) return;
  n = Math.min(g.hp, n);
  g.hp -= n;
  g.flash = 0.19;
  textHit(g, '−' + n, source === game.actor ? '#ffed9e' : '#fff6dd', 2.47);
  if (source === game.actor) {
    if (game.map) game.autoHits++;
    else game.hits++;
  }
  if (!g.hp) {
    g.dead = 0.8;
    g.wind = 0;
    g.mode = '倒下';
    game.slain++;
    if (source === game.actor) game.actor.defeated++;
    if (g.home && g.home.team === 2) g.home.revive = game.time + combatRules.respawn;
    if (game.actor.lock === g) game.actor.lock = null;
    presentation.sound('seize');
    presentation.flashAt(g, 1);
    if (game.level === 1 && !g.home) notify('河岸已安全 · Tab 打开地图，派兵护船', 'capture');
  } else if (game.map || distance(g, game.actor) < 7) presentation.sound('hit');
}

function breakGiant(g) {
  if (!canStrike() || !g || g.hp <= 1) {
    notify('选择生命高于 1 的巨人，本次未消耗');
    return;
  }
  game.strike = {
    id: g.id,
    time: game.time,
    x: game.ship.x,
    z: game.ship.z,
    before: g.hp,
    target: g,
  };
  hurtGiant(g, Math.min(combatRules.breakHit, g.hp - 1), game.ship);
  game.strike.after = g.hp;
  clearSelection();
  notify('破阵 · ' + g.name + ' 剩 ' + g.hp + ' 点生命', 'strike');
}

function giantGoal(g) {
  const a = game.actor,
    b = game.ship,
    blue = game.towns.filter((p) => p.team === 1);
  if(g.blue)return nearest(g,livingGiants().filter(e=>distance(e,b)<9)) || b;
  const ally=nearest(g,game.allies.filter(o=>o.hp),2.65);
  if(ally)return ally;
  if(g.final)return b;
  const unit = nearest(
    g,
    game.armies.filter(t=>t.team===1&&!t.done).flatMap(t=>t.units),
    combatRules.vision,
  );
  const heroTarget = !a.down && !a.transfer && distance(a, g) < combatRules.vision ? a : null;
  const town = nearest(g, blue);
  if (g.kind === 0) {
    if (Math.hypot(g.ox - g.x, g.oz - g.z) > 4.7) return null;
    return unit || heroTarget;
  }
  if (g.kind === 2 && b.team === 1 && distance(b, g) < 6.8) return b;
  if (unit && distance(g, unit) < 3.5) return unit;
  if (heroTarget && distance(g, a) < 2.45) return a;
  if (g.kind === 2) return b.team === 1 ? b : unit || heroTarget;
  return town || unit || heroTarget;
}

function hitBlue(g, p) {
  const a = game.actor,
    b = game.ship;
  if(p===b){damageShip(combatRules.hullHit);return;}
  if(p.blue){
    p.hp=Math.max(0,p.hp-2);p.flash=.19;textHit(p,'−2','#9bdcff');
    if(!p.hp){p.dead=.8;p.wind=0}
    return;
  }
  if (p === a) {
    if (a.hurt || a.down || a.transfer) return;
    a.hp = Math.max(0, a.hp - combatRules.hurt);
    a.hurt = combatRules.immune;
    textHit(a, '−' + combatRules.hurt, '#ff8973');
    presentation.sound('hit');
    if (!a.hp) {
      a.down = combatRules.revive;
      a.lock = null;
      a.slash = 0;
      a.held = false;
      a.deck = false;
      a.transfer = null;
      setView(true, true);
      notify('指挥官阵亡 · 5 秒后集结，仍可调兵', 'loss', 5);
    }
    return;
  }
  if (p.team !== 1 || p.done) return;
  if(p.uid){
    const m=game.armies.find(m=>m.units.includes(p));
    if(!m)return;
    const victims=m.units.filter(u=>distance(g,u)<=g.radius+.28).sort((u,v)=>distance(u,p)-distance(v,p)).slice(0,combatRules.garrisonHit);
    for(const u of victims)u.hp=0;
    m.units=m.units.filter(u=>u.hp);
    if(!m.n)m.done=true;
    if(victims.length)textHit(p,'−'+victims.length,'#ff9870',1.13);
    return;
  }
  if (p.max) {
    p.threat = game.time + 3.4;
    if (p.n >= 1) {
      const lost = Math.min(Math.floor(p.n), combatRules.garrisonHit);
      p.n -= lost;
      textHit(p, '−' + lost + ' 兵', '#ffb48e', 2);
    } else {
      const n = combatRules.wallHit;
      p.hp = Math.max(0, p.hp - n);
      textHit(p, '耐久 −' + n, '#ff9870', 2);
      if (!p.hp) {
        p.team = 2;
        p.n = 0;
        p.hp = p.max;
        p.revive = game.time + combatRules.respawn;
        p.progress = 0;
        game.selected = game.selected.filter((i) => i !== p.id);
        notify(p.name + ' 失守 · 调兵夺回', 'loss');
      }
    }
  } else {
    p.n = Math.max(0, p.n - combatRules.garrisonHit);
    if (!p.n) p.done = true;
    textHit(p, '−' + combatRules.garrisonHit, '#ff9870', 1.13);
  }
  presentation.flashAt(p, 2);
  presentation.sound('hit');
}

function updateGiant(g, dt) {
  if (!g.hp) {
    g.dead -= dt;
    return;
  }
  g.age += dt;
  g.flash = Math.max(0, g.flash - dt);
  g.cd = Math.max(0, g.cd - dt);
  g.think -= dt;
  g.moving = false;
  if (g.wind > 0) {
    g.wind = Math.max(0, g.wind - dt);
    const p = g.focus;
    if (
      !g.wind &&
      p &&
      !p.done &&
      distance(g, p) <= g.radius + 0.28 &&
      Math.cos(Math.atan2(p.x - g.x, g.z - p.z) - g.face) > 0.1
    )
      {
        if(g.blue)hurtGiant(p,3,g);
        else hitBlue(g,p);
      }
    return;
  }
  const a = game.actor,
    b = game.ship;
  if (g.think <= 0 || g.focus?.hp===0 || g.focus?.done || (g.focus?.uid && !g.focus.hp) || (g.focus === a && a.down)) {
    g.focus = giantGoal(g);
    g.think = 0.31;
  }
  const follow=g.blue && g.focus===b;
  const t=follow?null:g.focus;
  let x = t?.x ?? g.ox,
    z = t?.z ?? g.oz;
  if(follow){
    x=b.x-1.2;z=b.z+g.bank*1.95;
  }else if (g.kind === 2 && !t) {
    x = clamp(b.x + 3, -14, 13);
    z = shore(x, g.bank);
  }
  const r = t === b ? Math.max(2.55, riverWidth(b.x) + 0.78) : t?.max ? 2.45 : combatRules.reach;
  const d = Math.hypot(x - g.x, z - g.z);
  const ang = Math.atan2(x - g.x, g.z - z);
  if (d > 0.08) g.face += deltaAngle(ang - g.face) * Math.min(1, dt * 9);
  if (t && d <= r) {
    if (!g.cd && Math.abs(deltaAngle(ang - g.face)) < 0.37) {
      g.wind = combatRules.wind;
      g.cd = combatRules.period;
      g.radius = r;
      g.mode = '蓄力';
      if (t === b || t.max) t.threat = game.time + 3;
    } else g.mode = '对峙';
    return;
  }
  if (!t && d < 0.14) {
    g.mode = '待机';
    return;
  }
  const speed = (g.blue?2.1:g.final?1.13:combatRules.pace)*dt;
  let nx = g.x + Math.sin(ang) * speed,
    nz = g.z - Math.cos(ang) * speed;
  // Avoid a settlement centre while preserving crossings for offensive giants.
  if (
    g.kind === 1 &&
    t?.max &&
    distance(g, t) < 3.7 &&
    Math.abs(nz - t.z) < 0.9 &&
    Math.abs(nx - t.x) < 1.3
  ) {
    nz = t.z - Math.sign(t.z) * 1.4;
  }
  if (g.kind === 0 && g.home) {
    const h = g.home;
    if (Math.hypot(nx - h.x, nz - h.z) < 1.62)
      nx = h.x + Math.sign(g.x - h.x || 1) * Math.sqrt(Math.max(0, 1.62 ** 2 - (nz - h.z) ** 2));
  }
  g.bank=nz>=river(nx)?1:-1;
  g.x = nx;
  g.z = nz;
  g.moving = true;
  g.walk += dt * 5;
  g.mode = t ? '追击' : '巡行';
}

export { breakGiant, hitBlue, hurtGiant, livingGiants, nearest, updateGiant };
