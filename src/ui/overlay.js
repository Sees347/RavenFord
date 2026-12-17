import { livingGiants } from '../combat/giants.js';
import { giantNames } from '../config/levels.js';
import { combatRules } from '../config/rules.js';
import { floorAt } from '../core/collision.js';
import { clamp, distance } from '../core/math.js';
import { game } from '../core/state.js';
import { stage, viewportHeight, viewportWidth } from '../render/context.js';
import { hero } from '../render/knight.js';
import { coords, locate } from './markers.js';
import { project } from './projection.js';

const combatCanvas = document.createElement('canvas');
combatCanvas.id = 'fieldFX';
stage.after(combatCanvas);
let pointerNow = null;
stage.addEventListener('pointermove', (e) => {
  if (game.map) pointerNow = locate(e);
});
const ctxF = combatCanvas.getContext('2d');

function drawCombatOverlay() {
  const a = game.actor,
    b = game.ship,
    c = ctxF,
    u = clamp(viewportWidth / 1440, 0.72, 1.55);
  if (
    combatCanvas.width !== Math.round(viewportWidth) ||
    combatCanvas.height !== Math.round(viewportHeight)
  ) {
    combatCanvas.width = Math.round(viewportWidth);
    combatCanvas.height = Math.round(viewportHeight);
  }
  c.clearRect(0, 0, viewportWidth, viewportHeight);
  function label(x, y, msg, col = '#ffe4a3', size = 17) {
    c.save();
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'bold ' + size * u + 'px Microsoft YaHei, sans-serif';
    c.lineWidth = 3 * u;
    c.strokeStyle = '#141b26';
    c.strokeText(msg, x, y);
    c.fillStyle = col;
    c.fillText(msg, x, y);
    c.restore();
  }
  function plate(x, y, w, h) {
    c.fillStyle = '#0c1d2bee';
    c.strokeStyle = '#dfb46e';
    c.lineWidth = 1.2 * u;
    c.beginPath();
    c.roundRect(x - w / 2, y - h / 2, w, h, 4 * u);
    c.fill();
    c.stroke();
  }
  function meter(x, y, w, f, col) {
    c.fillStyle = '#160f16';
    c.fillRect(x - w * 0.5 - 1, y - 1, w + 2, 8 * u + 2);
    c.fillStyle = col;
    c.fillRect(x - w * 0.5, y, w * clamp(f, 0, 1), 8 * u);
  }
  if (!game.map) {
    if (a.hurt > 0.45) {
      const z = c.createRadialGradient(
        viewportWidth / 2,
        viewportHeight / 2,
        viewportHeight * 0.17,
        viewportWidth / 2,
        viewportHeight / 2,
        viewportWidth * 0.55,
      );
      z.addColorStop(0, '#ff482000');
      z.addColorStop(1, '#d633279c');
      c.fillStyle = z;
      c.fillRect(0, 0, viewportWidth, viewportHeight);
    }
    if (a.slash) {
      let q = 1 - a.slash / (combatRules.anticipation + combatRules.recover);
      if (q > 0.23 && q < 0.88) {
        c.save();
        c.beginPath();
        c.strokeStyle = '#fff6b3';
        c.lineWidth = 5 * u;
        c.shadowColor = '#f80';
        c.shadowBlur = 12;
        for (let i = 0; i < 24; i++) {
          const r = a.face + (a.chain % 2 ? 1 : -1) * (q * 4 - 1.35 - i * 0.062);
          const [x, y] = project(
            a.x + Math.sin(r) * 1.18,
            hero.root.position.y + 0.73 + 0.22 * Math.cos(r - a.face),
            a.z - Math.cos(r) * 1.18,
          );
          c.lineTo(x, y);
        }
        c.stroke();
        c.restore();
      }
    }
  } else {
    if (!a.down && !a.transfer) {
      const [x,y] = project(a.x, 1.6, a.z);
      const width = 33*u;
      meter(x,y-22*u,width,a.hp/combatRules.playerHP,a.hp<=3?'#ff7754':'#62e7b0');
      if (a.slash) {
        const half = combatRules.arc * Math.PI / 360;
        const base = hero.root.position.y + .55;
        const origin = project(a.x,base,a.z);
        c.save();
        c.beginPath();
        c.moveTo(origin[0],origin[1]);
        for(let i=0;i<=24;i++){
          const angle=a.face + half*(i/12-1);
          const pt=project(a.x+Math.sin(angle)*combatRules.swordRange,base,a.z-Math.cos(angle)*combatRules.swordRange);
          c.lineTo(pt[0],pt[1]);
        }
        c.closePath();
        c.globalAlpha = a.doneHit ? a.slash/combatRules.recover : .68;
        c.fillStyle = a.doneHit ? '#fff7ac90' : '#ffbd4533';
        c.strokeStyle = '#ffde84';
        c.lineWidth = 2*u;
        c.fill(); c.stroke(); c.restore();
      }
    }
    for (const ar of game.arrows) {
      const [x, y] = project(ar.x, 0.62, ar.z),
        [xx, yy] = project(ar.to.x, 0.62, ar.to.z);
      c.save();
      c.strokeStyle = '#d7f6ffbb';
      c.lineWidth = 2 * u;
      c.setLineDash([4 * u, 7 * u]);
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(xx, yy);
      c.stroke();
      c.restore();
    }
    for (const p of game.towns) {
      const [x, y] = project(p.x, 0.8, p.z + 1.65);
      if (p.progress)
        label(x, y, '占领 ' + Math.ceil((p.progress / combatRules.capture) * 100) + '%', '#ffed94', 16);
      else if (p.team === 1)
        label(
          x,
          y,
          (p.auto ? '推进' : '驻守') + ' · ' + p.hp + '/' + p.max +
            (p.rest > game.time && p.auto ? ' · ' + Math.ceil(p.rest - game.time) + '秒' : ''),
          p.threat > game.time ? '#ffab72' : '#c2e8fa',
          14,
        );
      else if (p.revive) label(x, y, '重生 ' + Math.ceil(p.revive - game.time) + 's', '#ffd4ad', 14);
    }
  }
  const marks = [];
  for (const g of [...livingGiants(),...game.allies.filter(o=>o.hp)].sort((l, r) => distance(a, l) - distance(a, r))) {
    const d = distance(a, g),
      locked = a.lock === g;
    if (!game.map && d > 17) continue;
    let [x, y, z] = project(g.x, g.hp ? floorAt(g.x, g.z) + (game.map ? 1 : 2.65) : 1, g.z);
    if (!game.map && (z > 1 || z < 0 || x < 0 || x > viewportWidth)) {
      if (!g.blue && d < 5.8) {
        const side = Math.sin(Math.atan2(g.x - a.x, a.z - g.z) - a.yaw) > 0;
        label(
          side ? viewportWidth - 46 * u : 46 * u,
          viewportHeight * 0.52,
          (side ? '▶' : '◀') + (g.wind ? ' 危' : ' 敌'),
          g.wind ? '#ff8151' : '#ffe693',
          19,
        );
      }
      continue;
    }
    if (game.map) {
      if (g.focus) {
        const [tx, ty] = project(g.focus.x, 0.75, g.focus.z);
        c.save();
        c.setLineDash([5, 4]);
        c.strokeStyle = g.blue?'#6edcff':'#f46242';
        c.lineWidth = 2.4 * u;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(tx, ty);
        c.stroke();
        c.restore();
      }
      g.mx = x;
      g.my = y;
      const exclude = coords.filter((p) => p?.[5]);
      const positions = [
        [0, -46],
        [93, 0],
        [-93, 0],
        [0, 58],
        [120, -52],
        [-120, 52],
        [126, 59],
        [-120, -56],
      ].map(([dx, dy]) => [x + dx * u, y + dy * u]);
      const fits = ([xx, yy]) =>
        xx > 65 * u &&
        xx < viewportWidth - 65 * u &&
        yy > 83 * u &&
        yy < viewportHeight - 72 * u &&
        !exclude.some((p) => Math.abs(p[0] - xx) < 145 * u && Math.abs(p[1] - yy) < 53 * u) &&
        !marks.some((p) => Math.abs(p[0] - xx) < 120 * u && Math.abs(p[1] - yy) < 47 * u);
      const pick = positions.find(fits) || positions[0];
      x = pick[0];
      y = pick[1];
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(g.mx, g.my);
      c.strokeStyle = '#ffd39b';
      c.lineWidth = 1.3 * u;
      c.stroke();
    } else {
      x = clamp(x, 79 * u, viewportWidth - 79 * u);
      y = clamp(y - 33 * u, 48 * u, viewportHeight - 107 * u);
      if (y < 100 * u && Math.abs(x - viewportWidth / 2) < 213 * u) x = viewportWidth / 2 + 208 * u;
      if (y < 190 * u && x < 394 * u) x = 394 * u;
      if (y < 200 * u && x > viewportWidth - 325 * u) x = viewportWidth - 325 * u;
    }
    const w = (game.map ? 112 : 161) * u;
    for (
      let i = 0;
      i < 6 && marks.some((q) => Math.abs(q[0] - x) < w && Math.abs(q[1] - y) < 43 * u);
      i++
    )
      y += 45 * u;
    y=clamp(y,24*u,viewportHeight-38*u);
    marks.push([x, y]);
    g.tag = [x, y];
    const msg = g.blue ? "蓝卫 "+g.hp+"/"+g.maxHp : game.aim
      ? '破阵 · ' + g.hp + ' HP'
      : (g.final?'突袭':(g.reinforcement ? '援' : '') + giantNames[g.kind]) +
        (g.wind ? ' ! ' : game.map ? ' ' : '巨人  ') +
        g.hp +
        '/' +
        (g.maxHp ?? combatRules.giantHP);
    plate(x, y, w, 39 * u);
    label(
      x,
      y - 6 * u,
      msg,
      g.blue?'#83eaff':g.wind || game.aim ? '#ffad7a' : locked ? '#fff4ac' : '#ffe2bf',
      game.map ? 14 : 16,
    );
    meter(x, y + 6 * u, w - 14 * u, g.hp / (g.maxHp ?? combatRules.giantHP), g.blue?'#56bafa':g.wind ? '#ffbc48' : '#ec6250');
    if (g.wind) {
      meter(x, y + 20 * u, w, 1 - g.wind / combatRules.wind, '#ffdc65');
      if (!game.map && !g.blue) label(x, y + 42 * u, '！蓄力', '#ffb464', 17);
    }
    if (locked && !game.map) label(x, Math.max(17 * u, y - 34 * u), '◆ 锁定', '#ffde84', 14);
    if (
      game.map &&
      g ===
        game.giants.find(
          (o) =>
            o.hp &&
            o.tag &&
            Math.abs(o.tag[0] - (pointerNow?.x || -500)) < w / 2 &&
            Math.abs(o.tag[1] - (pointerNow?.y || -500)) < 25 * u,
        ) &&
      !game.aim
    ) {
      const f = g.focus;
      label(
        x,
        y + 37 * u,
        g.mode + ' · ' + (f === a ? '指挥官' : (f?.name ?? (f ? '小队' : '巡逻'))),
        '#ffdfa4',
        15,
      );
    }
    if (!g.blue && game.map && game.aim) label(x, y - 32 * u, '▼', '#ffe77b', 18);
  }
  for (const f of game.fx) {
    const [x, y, z] = project(f.x, f.height + 0.8 - f.life, f.z);
    if (z < 1 && z > 0) label(x, y + 23 * u, f.msg, f.color, 23);
  }
  if (!game.map) {
    const x = 125 * u,
      y = viewportHeight - 56 * u;
    plate(x, y, 211 * u, 78 * u);
    label(x, y - 20 * u, '指挥官   ' + a.hp + ' / 10     ' + (a.cd ? '恢复' : '就绪'), '#fff0c0', 16);
    meter(x, y - 6 * u, 177 * u, a.hp / combatRules.playerHP, '#dd5c49');
    label(x, y + 21 * u, '船体 '+b.hp+'/30　驻军 '+b.n, '#aee1f9', 15);
  }
}

export { drawCombatOverlay };
