// 靠岸、登离船与教学接引。甲板遭遇由 deck 管理。

import { orderPose } from './movement.js';
import { boatHeading, walkDeck } from './navigation.js';
import { fieldRules } from '../config/rules.js';
import { shoreExit } from '../core/collision.js';
import { clearKeys } from '../core/controls.js';
import { notify } from '../core/feedback.js';
import { PI, distance } from '../core/math.js';
import { presentation } from '../core/presentation.js';
import { game } from '../core/state.js';

function canBoard() {
  const a = game.actor;
  return !a.deck && game.ship.team === 1 && distance(a, game.ship) <= fieldRules.board;
}

function departure(a) {
  const bank = Math.abs(a.lz) > 0.15 ? Math.sign(a.lz) : a.bank;
  const q = shoreExit(a.x, bank);
  return q && distance(q, a) <= fieldRules.board
    ? {
        ...q,
        bank,
      }
    : null;
}

function crossing(a) {
  clearKeys();
  a.transfer = {
    from: presentation.officerPosition(a),
    end: a.clock + 0.47,
  };
  orderPose('Board', 0.47);
}

// 原版键盘教学按 drilled 放行。boarded 仅控制教学按钮的显示。
function canEmbark() {
  return canBoard() || (game.level === 1 && game.ship.team === 1 && !game.actor.drilled);
}

function embark() {
  const a = game.actor;
  crossing(a);
  a.deck = a.boarded = true;
  a.lx = -0.45;
  a.lz = 0.23 * a.bank;
  a.face = a.yaw = PI / 2 + boatHeading();
  a.pitch = 0.2;
  a.looked = false;
  a.zoom = 2.83;
  a.lock = null;
  walkDeck(a, 0, 0);
  notify('已登船 · 移动鼠标转镜，中键锁敌，C 换敌，F 离船', 'embark');
}

function leave(forced = false) {
  const a = game.actor;
  if (!a.deck) return;
  const q = forced ? shoreExit(game.ship.x, a.bank) : departure(a);
  if (!q && !forced) return;
  crossing(a);
  a.deck = false;
  a.lock = null;
  const dest = q || {
    x: -17.46,
    z: 3.79,
    bank: 1,
  };
  a.x = dest.x;
  a.z = dest.z;
  a.bank = dest.bank || a.bank;
  if (forced) {
    game.aim = false;
    game.selected = [];
    a.transfer = null;
    presentation.resetCamera();
  }
  notify(
    forced ? '绞盘船失守 · 已撤回岸上，重新组织截船' : '已离船 · 可在岸边再次登船',
    forced ? 'loss' : 'ashore',
    3,
    forced ? 'officer' : null,
  );
}

function interact() {
  const a = game.actor;
  if (game.map || a.transfer || !['play', 'ready'].includes(game.mode)) return;
  if (a.deck) return leave();
  if (canEmbark()) return embark();
  notify(game.level > 1 ? '靠近蓝船按 F 登船 · 按 H 远程落闸' : '靠近绞盘船后按 F 登船');
}

export { canBoard, departure, interact, leave };
