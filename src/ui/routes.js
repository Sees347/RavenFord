import {route} from '../strategy/infantry.js';
import { drawThreat } from './war.js';
import { paintCommand } from './companies.js';
import { destination } from '../strategy/tactics.js';
import { LANDING_RADIUS, SHIP } from '../config/levels.js';
import { pointer } from '../core/controls.js';
import { TWO } from '../core/math.js';
import { game } from '../core/state.js';
import { viewportHeight, viewportWidth } from '../render/context.js';
import { tokens } from '../render/models.js';
import { $ } from './dom.js';
import { lessonPlan } from './lesson.js';
import { coords } from './markers.js';
import { mapArrow } from './minimap.js';
import { project } from './projection.js';

const ink = $('arrows').getContext('2d');

function drawRoutes() {
  if (!game.map) return;
  if (
    $('arrows').width !== Math.round(viewportWidth) ||
    $('arrows').height !== Math.round(viewportHeight)
  ) {
    $('arrows').width = Math.round(viewportWidth);
    $('arrows').height = Math.round(viewportHeight);
  }
  ink.clearRect(0, 0, viewportWidth, viewportHeight);
  const here = project(game.actor.x, 1.6, game.actor.z);
  mapArrow(ink, here[0], here[1], game.actor.face, Math.max(11, viewportWidth * 0.011));
  function arrow(x, y, u, v, c, thin = false) {
    let d = Math.hypot(u - x, v - y);
    if (d < 10) return;
    ink.save();
    ink.translate(x, y);
    ink.rotate(Math.atan2(v - y, u - x));
    ink.lineCap = 'round';
    ink.shadowColor = '#11212caa';
    ink.shadowBlur = 3;
    ink.lineWidth = thin ? 2 : 3.5;
    ink.strokeStyle = c;
    ink.fillStyle = c;
    ink.setLineDash(thin ? [4, 5] : pointer.drag?.moved ? [8, 4] : []);
    ink.beginPath();
    ink.moveTo(0, 0);
    ink.lineTo(d - 8, 0);
    ink.stroke();
    ink.beginPath();
    ink.moveTo(d, 0);
    ink.lineTo(d - 11, -5);
    ink.lineTo(d - 11, 5);
    ink.fill();
    ink.restore();
  }
  drawOrders();
  paintCommand(ink);
  drawThreat(ink);
  if (game.level === 1 && game.unitId == null && !pointer.drag?.moved) {
    const seq = lessonPlan().path;
    for (let k = 1; k < seq.length; k++) {
      const p = coords[seq[k - 1]],
        q = coords[seq[k]];
      if (!p || !q) continue;
      if (seq[k] === SHIP && Math.abs(p[2] - q[2]) < viewportWidth * 0.11) {
        const lift = Math.min(110, viewportWidth * 0.082),
          a = p[2] + lift * 0.45,
          b = p[3],
          x = q[2] + lift * 0.52,
          y = q[3];
        const m = Math.max(a, x) + lift * 0.87;
        ink.save();
        ink.lineCap = 'round';
        ink.shadowBlur = 4;
        ink.shadowColor = '#332000';
        ink.strokeStyle = '#ffe37a';
        ink.lineWidth = 4;
        ink.beginPath();
        ink.moveTo(a, b);
        ink.bezierCurveTo(m, b, m, y, x, y);
        ink.stroke();
        ink.fillStyle = '#ffe37a';
        ink.beginPath();
        ink.moveTo(x - 6, y);
        ink.lineTo(x + 10, y - 8);
        ink.lineTo(x + 10, y + 8);
        ink.fill();
        const t = (performance.now() % 1600) / 1600,
          u = 1 - t;
        ink.fillStyle = '#fff';
        ink.beginPath();
        ink.arc(
          a * u ** 3 + 3 * m * u * t + x * t ** 3,
          b * u * u * (1 + 2 * t) + y * t * t * (1 + 2 * u),
          5,
          0,
          2 * Math.PI,
        );
        ink.fill();
        ink.restore();
        continue;
      }
      const dx = q[2] - p[2],
        dy = q[3] - p[3],
        d = Math.hypot(dx, dy) || 1;
      const start = Math.min(0.23, 47 / d),
        end = 1 - Math.min(0.24, 39 / d);
      arrow(p[2] + dx * start, p[3] + dy * start, p[2] + dx * end, p[3] + dy * end, '#fff1aa');
      let t = start + ((end - start) * (performance.now() % 1600)) / 1600;
      ink.beginPath();
      ink.arc(p[2] + dx * t, p[3] + dy * t, 5, 0, Math.PI * 2);
      ink.fillStyle = '#fff';
      ink.fill();
    }
  }
  for (let a of game.armies) {
    if (a.raid || a.id === game.unitId) continue;
    let p=project(a.x,.4,a.z);
    for(const v of route(a,destination(a))){
      const q=project(v.x,.4,v.z);
      arrow(p[0],p[1],q[0],q[1],tokens[a.team],true);
      p=q;
    }
  }
  if (pointer.drag?.moved) {
    for (let i of game.selected) {
      let p = coords[i];
      if (p?.[5]) {
        const q = coords[pointer.hover];
        arrow(p[2], p[3], q ? q[2] : pointer.drag.x, q ? q[3] : pointer.drag.y, '#ffdc73');
      }
    }
  }
}

function drawOrders() {
  const b = game.ship;
  ink.save();
  if (game.selected.includes(SHIP)) {
    ink.beginPath();
    for (let i = 0; i <= 96; i++) {
      const angle = (i * TWO) / 96;
      const [x, y] = project(
        b.x + LANDING_RADIUS * Math.cos(angle),
        0.12,
        b.z + LANDING_RADIUS * Math.sin(angle),
      );
      ink.lineTo(x, y);
    }
    ink.fillStyle = '#fce8a51a';
    ink.fill();
    ink.setLineDash([7, 5]);
    ink.lineWidth = 2;
    ink.strokeStyle = '#ffe295';
    ink.stroke();
  }
  const fx = game.strike;
  if (fx && game.time - fx.time < 1.15) {
    const t = (game.time - fx.time) / 1.15,
      p = fx.target;
    const [x, y] = project(p.x, 1, p.z),
      [u, v] = project(fx.x, 1, fx.z);
    ink.setLineDash([]);
    ink.globalAlpha = 1 - t;
    ink.shadowColor = '#ff622b';
    ink.shadowBlur = 10;
    ink.strokeStyle = '#ffe6a0';
    ink.lineWidth = 4;
    if (t < 0.22) {
      ink.beginPath();
      ink.moveTo(u, v);
      ink.lineTo(x, y);
      ink.stroke();
    }
    for (let i = 0; i < 12; i++) {
      const a = (i * TWO) / 12,
        r = (0.018 + 0.055 * t) * viewportWidth;
      ink.beginPath();
      ink.moveTo(x + 0.6 * r * Math.cos(a), y + 0.6 * r * Math.sin(a));
      ink.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
      ink.stroke();
    }
    ink.font = 'bold ' + Math.max(19, viewportWidth * 0.022) + 'px Georgia';
    ink.textAlign = 'center';
    ink.fillStyle = '#fff6c8';
    ink.fillText('−' + (fx.before - fx.after), x, y - t * viewportWidth * 0.04);
  }
  ink.restore();
}

export { drawRoutes };
