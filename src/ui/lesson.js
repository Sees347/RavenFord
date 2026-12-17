import { canBoard } from '../actor/boarding.js';
import { game } from '../core/state.js';
import { voyage } from '../config/rules.js';
import { SHIP } from '../config/levels.js';
import { lessonPlan } from '../strategy/lesson.js';
import { $ } from './dom.js';
import { pins } from './markers.js';
import { change } from './projection.js';

let open = true;
let marked = null;

export function lessonActive() {
  return game.level === 1 && open && (game.mode === 'ready' || game.mode === 'play');
}

export function toggleLesson() {
  if (game.level !== 1 || !['ready', 'play'].includes(game.mode)) return;
  open = !open;
  renderLesson();
}

function markPin(id) {
  const next = id == null ? null : pins[id];
  if (marked === next) return;
  if (marked) delete marked.dataset.guide;
  marked = next;
  if (marked) marked.dataset.guide = id === SHIP ? 'ship' : 'flag';
}

export function renderLesson() {
  const show = lessonActive();
  const easy = game.level === 1;
  $('orders').hidden = !easy || !['ready', 'play'].includes(game.mode);
  document.body.classList.toggle('guided', show);
  if (!show || !game.map) markPin(null);
  if (!easy) return;
  const l = lessonPlan();
  $('scroll').hidden = !show;
  $('orderToggle').setAttribute('aria-expanded', String(show));
  change($('orderToggle').lastElementChild, show ? '收起军令' : '展开军令');
  const step = '0' + l.step + ' / 05';
  change($('step'), show ? step : '护航');
  change($('lesson'), show ? l.title : game.arrived ? '守住船体' : '护送绞盘船');
  change($('guide'), l.report);
  if (!show) return;
  if (game.map) markPin(l.target);
  $('orders').classList.toggle('west', game.ship.x < 0);
  $('chainWork').hidden = !game.arrived;
  if (game.arrived) {
    const left = Math.ceil(game.delivery);
    change($('chainWork').lastElementChild, left + ' 秒');
    const links = $('links');
    if (!links.childElementCount) {
      for (let i = 0; i < 10; i++) links.appendChild(document.createElement('i'));
    }
    if (links.dataset.left !== String(left)) {
      links.dataset.left = String(left);
      const progress = 1 - left / voyage.deliverySeconds;
      Array.from(links.children).forEach((link, i) =>
        link.classList.toggle('raised', i / 10 < progress),
      );
    }
  }
  const scroll = $('scroll');
  scroll.classList.toggle('intro', !!l.intro);
  scroll.classList.toggle('receipt', !!l.success);
  scroll.classList.toggle('urgent', l.urgent);
  const scene = l.step + ':' + l.title;
  if (scroll.dataset.scene !== scene) {
    scroll.dataset.scene = scene;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      scroll.animate(
        [
          { transform: 'translateY(-5px)', filter: 'brightness(1.18)' },
          { transform: 'none', filter: 'none' },
        ],
        { duration: 340 },
      );
    }
  }
  change($('speaker'), l.role);
  change($('folio'), step);
  Array.from($('seals').children).forEach((seal, i) => {
    seal.classList.toggle('done', i < l.step - 1);
    seal.classList.toggle('active', i === l.step - 1);
  });
  change($('orderTitle'), l.title);
  change($('orderText'), l.tip);
  const actionable = ['Tab', 'F'].includes(l.key);
  const cue = $(actionable ? 'orderAction' : 'orderHint');
  $('orderAction').hidden = !actionable;
  $('orderHint').hidden = actionable;
  if (actionable) cue.dataset.key = l.key;
  change(cue.firstElementChild, l.key);
  change(cue.children[1], l.action);
}

export function fieldLessonUI() {
  const easy = game.level === 1,
    a = game.actor;
  $('practice').hidden = !easy || a.deck;
  $('embarkKey').hidden = !easy || game.ship.team !== 1 || a.drilled || a.deck || a.boarded;
  $('skipDeck').hidden = $('embarkKey').hidden || (lessonActive() && !game.escort.waves);
  $('switchMap').classList.toggle('teach', lessonActive() && !a.seenMap);
  if (easy) change($('embarkKey'), canBoard() ? 'F　登上绞盘船' : 'F　接引登船');
}

export { lessonPlan };
