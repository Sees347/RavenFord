import { commandClick, ground, unitAt } from '../ui/companies.js';
import { sound } from '../audio/mixer.js';
import { breakGiant, livingGiants } from '../combat/giants.js';
import { selectGiant, swingStart } from '../combat/player.js';
import { SHIP } from '../config/levels.js';
import { clearKeys, clearSelection, pointer } from '../core/controls.js';
import { notify } from '../core/feedback.js';
import { game } from '../core/state.js';
import { stage, viewportHeight, viewportWidth } from '../render/context.js';
import { canDispatch, dispatch } from '../strategy/orders.js';
import { locate } from '../ui/markers.js';
import { panels } from '../ui/state.js';

function strikeAt(p) {
  const g = livingGiants()
    .filter((g) => g.tag)
    .find(
      (g) =>
        (Math.abs(g.tag[0] - p.x) < viewportWidth * 0.048 &&
          Math.abs(g.tag[1] - p.y) < viewportHeight * 0.044) ||
        Math.hypot(g.mx - p.x, g.my - p.y) < viewportWidth * 0.028,
    );
  breakGiant(g);
}

function toggleTown(e) {
  const t = game.nodes[locate(e).id];
  if (t?.team === 1 && t.id < SHIP) {
    t.auto = !t.auto;
    notify(t.name + ' · ' + (t.auto ? '自动推进' : '原地驻守'), 'order');
    return true;
  }
  return false;
}

function bindMap() {
  stage.oncontextmenu = (e) => {
    e.preventDefault();
    clearSelection();
  };
  stage.onpointerdown = (e) => {
    if (!game.map && !panels.dialog && !panels.menuOpen) {
      if (e.button === 0) {
        game.actor.held = true;
        swingStart();
        return;
      }
      if (e.button === 1) {
        e.preventDefault();
        selectGiant();
        return;
      }
      e.preventDefault();
      return;
    }
    if (
      e.button === 2 &&
      game.unitId == null &&
      !game.aim &&
      !game.selected.length &&
      !panels.dialog &&
      !panels.menuOpen &&
      toggleTown(e)
    )
      return;
    if (e.button !== 0 || panels.dialog || panels.menuOpen) {
      clearSelection();
      return;
    }
    let p = locate(e);
    stage.setPointerCapture(e.pointerId);
    if (game.aim) {
      strikeAt(p);
      return;
    }
    if (!game.selected.length && commandClick(p)) return;
    if (p.id < 0) {
      clearSelection();
      return;
    }
    pointer.drag = {
      ...p,
      src: p.id,
      sx: p.x,
      sy: p.y,
      old: game.selected.slice(),
      moved: false,
    };
    if (game.selected.length && (game.selected.includes(SHIP) || p.id === SHIP)) return;
    if (canDispatch(game.nodes[p.id]) && !game.selected.includes(p.id)) {
      game.selected.push(p.id);
      sound(game.selected.length === 1 ? 'select' : 'add');
    }
  };
  stage.onpointermove = (e) => {
    if (!game.map) return;
    const p = locate(e);
    pointer.hover = p.id;
    stage.style.cursor = game.aim || game.unitId != null
      ? 'crosshair'
      : p.id >= 0 || unitAt(p)
        ? 'pointer'
        : pointer.drag
          ? 'crosshair'
          : 'default';
    if (!pointer.drag || pointer.drag.aim) return;
    Object.assign(pointer.drag, p);
    if (Math.hypot(pointer.drag.sx - p.x, pointer.drag.sy - p.y) > 6) pointer.drag.moved = true;
    if (
      pointer.drag.moved &&
      pointer.drag.src !== SHIP &&
      !game.selected.includes(SHIP) &&
      p.id >= 0 &&
      p.id !== SHIP &&
      canDispatch(game.nodes[p.id]) &&
      !game.selected.includes(p.id)
    ) {
      game.selected.push(p.id);
      sound(game.selected.length === 1 ? 'select' : 'add');
    }
  };
  stage.onpointerup = (e) => {
    game.actor.held = false;
    if (!game.map || !pointer.drag || panels.dialog || panels.menuOpen) return;
    const point = locate(e), { id } = point,
      d = pointer.drag;
    pointer.drag = null;
    pointer.hover = -1;
    if (id < 0) {
      const from = game.selected.slice();
      clearSelection();
      if (d.moved && from.length && !from.includes(SHIP)
          && point.x>=0 && point.y>=0 && point.x<=viewportWidth && point.y<=viewportHeight)
        dispatch(from, ground(point));
      return;
    }
    if (id === d.src && !d.moved && canDispatch(game.nodes[id])) {
      if (d.old.includes(id)) game.selected = game.selected.filter((n) => n !== id);
      else if (d.old.length) {
        game.selected = d.old;
        dispatch(d.old, id);
      }
    } else if (game.selected.length) dispatch(game.selected.slice(), id);
    else if (game.nodes[id].wave)
      notify(game.nodes[id].fired ? '已完成增援' : '从蓝色据点拖到这里，阻止敌方巨人增援');
    else if (id === SHIP) notify('从蓝方据点拖线至金色绞盘船，兵力超过守卫即可占领');
  };
  window.addEventListener('pointerup', (ev) => {
    if (ev.button === 0 && game.actor) game.actor.held = false;
  });
  stage.onpointercancel = () => {
    clearSelection();
    clearKeys();
  };
  stage.onpointerleave = () => {
    if (!pointer.drag) pointer.hover = -1;
  };
}

export { bindMap };
