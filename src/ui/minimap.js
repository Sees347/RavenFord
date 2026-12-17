import {crossings,end,via,side} from '../config/bridges.js';
import { livingGiants } from '../combat/giants.js';
import { PORT } from '../config/levels.js';
import { PI, TWO, river, riverWidth } from '../core/math.js';
import { game } from '../core/state.js';
import { tokens } from '../render/models.js';
import { $ } from './dom.js';

const chart = $('mini').getContext('2d');

function renderChart(a, b) {
  const ctx = chart,
    X = (x) => 220 + x * 11,
    Y = (z) => 103 + z * 10;
  ctx.fillStyle = '#384e45';
  ctx.fillRect(0, 0, 440, 206);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#b4a179';
  ctx.beginPath();
  for(const town of game.towns) for(const id of town.links){
    if(id<=town.id)continue;
    const dest=game.nodes[id];
    ctx.moveTo(X(town.x),Y(town.z));for(const q of via(game.level,town,dest))ctx.lineTo(X(q.x),Y(q.z));
  }
  ctx.stroke();
  ctx.beginPath();
  for (const s of [1, -1])
    for (let i = -40; i <= 40; i++) {
      const x = (s * i) / 2;
      ctx.lineTo(X(x), Y(river(x) + riverWidth(x) * s));
    }
  ctx.closePath();
  ctx.fillStyle = '#217997';
  ctx.fill();
  ctx.strokeStyle = '#80bdbe';
  ctx.stroke();
  for(const x of crossings(game.level)){
    ctx.fillStyle='#f3cb87';
    ctx.fillRect(X(x)-5,Y(end(x,-1).z),10,20*(riverWidth(x)+.72));
  }
  if (game.level > 1) {
    ctx.fillStyle = game.gate ? '#ff9863' : '#eabb6c';
    ctx.fillRect(218, 72, 4, 53);
  }
  for (const m of game.armies) {
    ctx.fillStyle = tokens[m.team];
    for(const u of m.units)ctx.fillRect(X(u.x)-1,Y(u.z)-1,3,3);
  }
  for (const p of game.nodes) {
    if (p.off || p.fired) continue;
    ctx.save();
    ctx.translate(X(p.x), Y(p.z));
    if (p === b || p.wave) ctx.rotate(PI / 4);
    let r = p === b ? 10 : p.wave ? 6 : p.lv === 2 ? 9 : 7;
    ctx.fillStyle = tokens[p.team];
    ctx.strokeStyle = p === b || p.id === PORT ? '#ffe190' : '#182834';
    ctx.lineWidth = 3;
    ctx.fillRect(-r, -r, 2 * r, 2 * r);
    ctx.strokeRect(-r, -r, 2 * r, 2 * r);
    ctx.restore();
  }
  for (const g of [...livingGiants(),...game.allies.filter(o=>o.hp)]) {
    ctx.fillStyle = g.blue?'#64dfff':g.wind ? '#ffea82' : '#ff5d40';
    ctx.strokeStyle = '#441515';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(X(g.x), Y(g.z), 7.5, 0, TWO);
    ctx.fill();
    ctx.stroke();
  }
  if (game.patrol !== null) {
    ctx.fillStyle = '#ff846a';
    ctx.beginPath();
    ctx.arc(X(game.patrol), Y(river(game.patrol)), 6, 0, TWO);
    ctx.fill();
  }
  ctx.save();
  ctx.translate(X(a.x), Y(a.z));
  ctx.rotate(a.yaw);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, 51, -2.16, -0.98);
  ctx.closePath();
  ctx.fillStyle = '#fff3c746';
  ctx.fill();
  ctx.restore();
  mapArrow(ctx, X(a.x), Y(a.z), a.face, 15);
}
// Tutorial steps are derived from the actual game state, including early capture of the port.

function mapArrow(ctx, x, y, face, r) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(face);
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(r * 0.72, r * 0.73);
  ctx.lineTo(0, r * 0.43);
  ctx.lineTo(-r * 0.72, r * 0.73);
  ctx.closePath();
  ctx.fillStyle = '#fff7c2';
  ctx.strokeStyle = '#112937';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fill();
  ctx.restore();
}

export { mapArrow, renderChart };
