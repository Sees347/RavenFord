import {route} from '../strategy/infantry.js';
import { warClock } from './war.js';
import { clearSelection } from '../core/controls.js';
import { game } from '../core/state.js';
import { notify } from '../core/feedback.js';
import { combatRules } from '../config/rules.js';
import { clamp } from '../core/math.js';
import { stage, viewportWidth } from '../render/context.js';
import { chosen, destination, flagAt, redirect, squads, titleFor } from '../strategy/tactics.js';
import { project, change } from './projection.js';
import { pins } from './markers.js';
import { panels } from './state.js';

const bar = document.createElement('div');
bar.id = 'companies';
bar.innerHTML = '<span></span><button type="button" title="上一队">‹ Q</button><div></div><button type="button" title="下一队">E ›</button><button type="button" title="取消选择，保留指令">取消</button>';
stage.parentElement.append(bar);
const [summary, prev, list, next, cancel] = bar.children;
prev.onclick = () => cycle(-1);
next.onclick = () => cycle(1);
cancel.onclick = clearSelection;
bar.oncontextmenu = e => { e.preventDefault(); clearSelection(); };

function pick(m) {
  if (!game.map || panels.dialog || panels.menuOpen || !m) return;
  clearSelection();
  game.unitId = m.id;
  notify('已选 ' + m.n + ' 人 · ' + titleFor(m), 'select', .65);
}
export function cycle(dir) {
  const teams = squads();
  const i = teams.indexOf(chosen());
  if (!teams.length) {
    notify('从蓝旗拖向岸边空地或目标，派出第一队','notify',1.5);
    return;
  }
  pick(teams[i < 0 ? (dir > 0 ? 0 : teams.length-1) : (i+dir+teams.length)%teams.length]);
}
export function updateCompanies() {
  warClock();
  const all = squads(), unit = chosen();
  const start = clamp(all.indexOf(unit) - 1, 0, Math.max(0,all.length-3));
  const visible = all.slice(start,start+3);
  change(summary, '船体 ' + game.ship.hp + '　巨人 ' + game.giants.filter(g=>g.hp).length + '　出征 ' + all.length + ' 队');
  prev.disabled = next.disabled = !all.length;
  cancel.hidden = !unit;
  const signature = visible.map(m=>m.id).join(',');
  if (list.dataset.keys !== signature) {
    list.dataset.keys = signature;
    list.replaceChildren();
    for (const m of visible) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.unit = m.id;
      btn.onclick = () => pick(squads().find(a=>a.id===m.id));
      list.appendChild(btn);
    }
    if (!all.length) list.textContent = 'WASD 移动 · 近身自动攻击';
  }
  visible.forEach((m,i) => {
    const btn = list.children[i];
    btn.setAttribute('aria-pressed',String(unit===m));
    const status = m.hunt?.hp ? '迎击' : m.enemy?.hp ? '交战' : m.flag ? '岸防' : m.auto ? '驰援' : '行军';
    change(btn, (m.id+1)+'队 · '+m.n+'人 '+status);
    btn.title = titleFor(m);
  });
}

// Orthographic projection is affine. Invert its two planar axes at ground height.
export function ground(p) {
  const [x,y] = project(0,.4,0);
  const [dx] = project(1,.4,0), [,dy] = project(0,.4,1);
  return flagAt((p.x-x)/(dx-x), (p.y-y)/(dy-y));
}
function near(p, a, w, h) {
  return a && Math.abs(p.x-a[0]) <= w && Math.abs(p.y-a[1]) <= h;
}
export function unitAt(p) {
  const u = clamp(viewportWidth/1440,.72,1.55);
  return squads().reverse().find(m =>
    near(p, project(m.x,1.69,m.z),20*u,15*u) ||
    (p.id < 0 && near(p,project(m.x,.4,m.z),16*u,14*u)));
}
export function commandClick(p) {
  const unit = chosen();
  const u = clamp(viewportWidth/1440,.72,1.55);
  const giant = unit && game.giants.find(g=>g.hp && (near(p,g.tag,56*u,20*u) ||
      near(p,[g.mx,g.my],19*u,21*u)));
  const other = unitAt(p);
  const node = game.nodes[p.id];
  const pin = node && pins[p.id];
  const box = pin?.getBoundingClientRect();
  const board = stage.getBoundingClientRect();
  const overPin = box && p.x+board.left >= box.left && p.x+board.left <= box.right &&
    p.y+board.top >= box.top && p.y+board.top <= box.bottom;
  if (!unit && overPin) return false;
  if (!giant && other && other!==unit && (!unit || p.id < 0)) {
    pick(other);
    return true;
  }
  if (!unit) return false;
  const target = overPin ? node : giant || node || ground(p);
  if (redirect(unit,target)) notify((unit.id+1)+'队 · '+titleFor(unit),'send',.85);
  else notify(unit.from === game.ship.id ? '登陆途中仅可改派至船边据点' : '该目标不可用，原指令保留','notify',1.4);
  return true;
}

export function paintCommand(c) {
  const m=chosen();
  if (!m) return;
  const t=destination(m);
  const [x,y]=project(m.x,.4,m.z), [tx,ty]=project(t.x,.4,t.z);
  const u=clamp(viewportWidth/1440,.72,1.55);
  c.save();
  function zone(o,r,fill,stroke) {
    c.beginPath();
    for(let j=0;j<=64;j++) {
      const a=j*Math.PI/32;
      const p=project(o.x+r*Math.cos(a),.4,o.z+r*Math.sin(a));
      c.lineTo(p[0],p[1]);
    }
    c.fillStyle=fill;c.fill();
    c.strokeStyle=stroke;c.lineWidth=1.7*u;c.stroke();
  }
  zone(m.flag && !m.hunt ? m.flag : m,combatRules.search,'#4cbafa25','#b5ebffdf');
  zone(m,.72,'#11578155','#ffea99');
  c.beginPath(); c.moveTo(x,y);
    for(const q of route(m,t)){const pt=project(q.x,.4,q.z);c.lineTo(pt[0],pt[1])}
  c.lineWidth=5*u; c.strokeStyle='#0d2e48aa'; c.stroke();
  c.setLineDash([8*u,6*u]); c.lineDashOffset=-game.time*24;
  c.lineWidth=2.6*u;c.strokeStyle='#fff1ad';c.stroke();
  c.setLineDash([]);
  c.translate(tx,ty);c.scale(u,u);
  c.lineWidth=2;c.strokeStyle='#182d3c';c.fillStyle='#fbe5a3';
  c.beginPath();c.ellipse(0,0,9,4,0,0,Math.PI*2);c.fill();c.stroke();
  c.beginPath();c.moveTo(0,0);c.lineTo(0,-33);c.lineTo(23,-29);
  c.lineTo(16,-23);c.lineTo(23,-16);c.lineTo(0,-19);c.closePath();
  c.fillStyle=m.hunt?'#ff7855':'#ffd675';c.fill();c.stroke();
  c.restore();
}
