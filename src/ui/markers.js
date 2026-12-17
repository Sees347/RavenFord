import { chapters } from '../config/chapters.js';
import { SHIP } from '../config/levels.js';
import { combatRules, voyage } from '../config/rules.js';
import { pointer } from '../core/controls.js';
import { clamp, river } from '../core/math.js';
import { game } from '../core/state.js';
import { stage, viewportWidth } from '../render/context.js';
import { inReach, troops } from '../strategy/orders.js';
import { $ } from './dom.js';
import { change, eta, place, project } from './projection.js';

const icons = {
  strike:
    'M12 2V7M12 17V22M2 12H7M17 12H22M4 12A8 8 0 1 1 20 12A8 8 0 1 1 4 12M10 12L12 10L14 12L12 14Z',
  clock: 'M3 12A9 9 0 1 1 21 12A9 9 0 1 1 3 12M12 6V12L16 14',
  gate: 'M3 4H21V7H3ZM5 8V20M19 8V20M9 7V17L10 19M15 7V17L14 19M5 12H19M5 16H19',
  rush: 'M2 7H10L16 12L10 17H2L8 12ZM14 5L22 12L14 19',
};

function icon(k, w = 20) {
  return (
    '<svg width="' + w + '" height="' + w + '" viewBox="0 0 24 24"><path d="' + icons[k] + '"/></svg>'
  );
}
document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
const pins = [],
  coords = [];
for (let i = 0; i < 13; i++) {
  let el = document.createElement('div');
  el.innerHTML = i < 11 ? '<b></b><span></span>' : '';
  $('markers').appendChild(el);
  pins.push(el);
}

function updateMarkers() {
  for (let i = 9; i < 11; i++)
    if (!game.nodes[i]) {
      pins[i].hidden = true;
      coords[i] = null;
    }
  const b = game.ship;
  for (let p of game.nodes) {
    const el = pins[p.id],
      is = p.id === SHIP;
    if (p.off || p.fired) {
      el.hidden = true;
      coords[p.id] = null;
      continue;
    }
    el.className =
      'pin tm' +
      p.team +
      (is ? ' ship' : '') +
      (game.selected.includes(p.id) ? ' sel' : '') +
      (pointer.hover === p.id ? ' hover' : '');
    if (game.aim) el.className += ' dim';
    if (game.selected.includes(SHIP) && !is)
      el.className += inReach(p) && !(p.wave && p.team === 1) ? ' eligible' : ' dim';
    if (is) el.dataset.side = game.actor.deck && p.team === 1 ? '+10' : p.team === 1 ? '友' : '敌';
    if (game.selected.includes(p.id)) el.dataset.send = '派 ' + troops(p) + ' 人';
    const replenishes=!is && !p.wave && p.team;
    el.title=replenishes?p.name+' · 每秒补充 '+(.75*p.lv*(p.team===2 ? .7 : 1))+' 人 · 生产上限 '+40*p.lv:'';
    el.classList.toggle('recruiting',!!replenishes && p.n<40*p.lv);
    if(replenishes)el.style.setProperty('--trained',Math.floor(100*(p.credit||0))+'%');
    if (!p.wave) {
      change(
        el.firstElementChild,
        p.progress
          ? Math.floor((p.progress / combatRules.capture) * 100) + '%'
          : !is && p.team !== 1
            ? p.team
              ? Math.floor(p.n)
              : '中'
            : Math.floor(p.n),
      );
      change(el.lastElementChild, (p.team===2 && chapters[game.level].bases?.includes(p.id) ? '营 · ' : '') + p.name);
    }
    if (p.wave) {
      el.className += ' post';
      change(el.firstElementChild, Math.floor(p.n));
      change(
        el.lastElementChild,
        p.name +
          ' · ' +
          (p.team === 1 ? (p.to === SHIP ? '援船' : '援港') + p.wave : '巨人') +
          ' · ' +
          eta(p.x) +
          's',
      );
    }
    const y = p.wave ? 1.8 : (is ? 2.75 : p.lv === 2 ? 3.26 : 2.81) * (game.level === 1 ? 1.18 : 1);
    const scale = Math.min(viewportWidth / 1600, window.innerHeight / 900);
    const dy = scale * (is ? -45 : p.wave ? -7 : game.level === 1 ? -14 : -32);
    const pos = place(el, p.x, y, p.z, dy);
    const headroom = Math.max(
      game.war && p.z<0 && p.id<8 ? scale*77 : 0,
      22,
      Math.min((viewportWidth * 0.625) / 100, window.innerHeight * 0.0132) *
        (game.selected.includes(p.id) ? 6.8 : 3),
    );
    if (!el.hidden && pos[1] + dy < headroom)
      el.style.transform = 'translate(' + pos[0] + 'px,' + headroom + 'px) translate(-50%,-50%)';
    coords[p.id] = [pos[0], Math.max(headroom, pos[1] + dy), ...project(p.x, 0.4, p.z), !el.hidden];
  }
  const g = pins[11];
  g.className = 'tiny tm0' + (game.gate > 0 ? ' closed' : '');
  change(
    g,
    game.gate > 0
      ? '闭闸 ' + game.gate.toFixed(1) + ' 秒'
      : game.used
        ? '河闸已用'
        : game.arrived
          ? '已抵港'
          : '河闸 · F 落闸',
  );
  place(g, 0, 0.65, river(0) + 2.7, Math.min(38, viewportWidth * 0.024));
  if (game.level === 1) g.hidden = true;
  const r = pins[12];
  r.className = 'tiny tm2';
  change(
    r,
    game.blocked > 0 && game.gate > 0
      ? '追艇 · ' + Math.ceil(voyage.retreatSeconds - game.blocked) + ' 秒后撤退'
      : '敌方追艇 16',
  );
  if (
    game.patrol === null ||
    game.patrol < -19.8 ||
    (b.x - game.patrol < 3.5 && !(game.blocked && game.gate > 0))
  )
    r.hidden = true;
  else place(r, game.patrol, 0.15, river(game.patrol) + 1.1, 6);
}

function locate(e) {
  let rect = stage.getBoundingClientRect(),
    x = e.clientX - rect.left,
    y = e.clientY - rect.top,
    id = -1,
    score = 1e4;
  for (let i = 0; i < game.nodes.length; i++) {
    let p = coords[i];
    if (!p?.[5]) continue;
    const d = Math.min(
      Math.hypot((p[0] - x) * 0.65, p[1] - y),
      Math.hypot(p[2] - x, p[3] - y),
      Math.hypot(p[2] - x, (p[3] + p[1]) / 2 - y),
    );
    if (
      (d < clamp(viewportWidth * 0.033, 22, 57) ||
        (Math.abs(p[0] - x) < pins[i].offsetWidth / 2 &&
          Math.abs(p[1] - y) < pins[i].offsetHeight / 2)) &&
      d < score
    ) {
      id = i;
      score = d;
    }
  }
  return {
    x,
    y,
    id,
  };
}

export { coords, locate, pins, updateMarkers };
