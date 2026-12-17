// 前线和甲板共用鼠标锁定。锁定成功后可越过窗口边缘连续转镜。
// 浏览器拒绝或不支持锁定时，仍可在画面内移动鼠标转镜。
import { clearKeys } from '../core/controls.js';
import { game } from '../core/state.js';
import { deckState } from '../deck/state.js';
import { $ } from '../ui/dom.js';
import { panels } from '../ui/state.js';

let surface = null;
let pending = null;
let locked = null;

function activeSurface() {
  if (panels.dialog || panels.menuOpen) return null;
  if (deckState.duel) return deckState.duel.phase === 'fight' ? $('deckMode') : null;
  return !game.map && !game.actor?.down && ['ready', 'play'].includes(game.mode) ? $('board') : null;
}

function releaseMouse() {
  locked = null;
  surface?.classList.remove('mouse-look');
  if (document.pointerLockElement) document.exitPointerLock();
}

export function cursorReleased() {
  return surface !== null && !surface.classList.contains('mouse-look');
}

function returnCursor() {
  releaseMouse();
  clearKeys();
  if (deckState.duel) deckState.duel.left = false;
}

function captureMouse() {
  if (!surface || document.hidden || surface !== activeSurface()) return;
  surface.classList.add('mouse-look');
  if (pending || document.pointerLockElement || !surface.requestPointerLock) return;
  const target = surface;
  pending = target;
  try {
    target.requestPointerLock()?.catch(() => {
      if (pending === target) pending = null;
    });
  } catch {
    pending = null;
  }
}

// 只在明确的操作中请求锁定。切换地图、弹窗或结算时立即释放。
export function syncMouseLook(capture = false) {
  const next = activeSurface();
  if (next !== surface) {
    releaseMouse();
    surface = next;
    surface?.classList.add('mouse-look');
  }
  if (capture) captureMouse();
}

export function bindMouseLook(turn) {
  document.addEventListener('pointerlockchange', () => {
    pending = null;
    const current = document.pointerLockElement;
    if (!current) {
      // 浏览器可能直接截获 Esc，游戏收不到 keydown。
      if (locked) returnCursor();
      return;
    }
    if (current !== surface || !current.classList.contains('mouse-look')) {
      document.exitPointerLock();
      return;
    }
    locked = current;
  });
  document.addEventListener('pointerlockerror', () => {
    pending = null;
  });

  document.addEventListener('mousemove', (e) => {
    if (!surface || cursorReleased() || surface !== activeSurface()) return;
    if (!surface.contains(e.target) || e.target.closest('button') || e.buttons & 2) return;
    if (e.movementX || e.movementY) turn(e.movementX, e.movementY);
  });
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (!surface?.contains(e.target) || e.target.closest('button') || e.button > 1) return;
      const released = cursorReleased();
      captureMouse();
      if (released) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.repeat || !surface || e.altKey || e.ctrlKey || e.metaKey) return;
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) captureMouse();
      if (e.code === 'Escape' && !cursorReleased()) {
        returnCursor();
        e.stopImmediatePropagation();
      }
    },
    true,
  );
  window.addEventListener('blur', returnCursor);
}
