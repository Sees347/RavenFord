// 主战场的第三人称跟随。独立甲板遭遇继续用 deck/camera.js。
import { followRules } from '../config/rules.js';
import { pointer, viewOptions } from '../core/controls.js';
import { clamp, deltaAngle } from '../core/math.js';
import { game } from '../core/state.js';

export function toggleFollow() {
  viewOptions.follow = !viewOptions.follow;
  game.actor.steering = null;
  game.actor.manual = 0;
}

// 同一组按键沿按下时的世界方向移动。自动转镜不反馈给移动轴，
// 否则持续按 D 会让主角随镜头兜圈。换键或手动转镜时才重新取方向。
export function movementYaw(actor, forward, side, dt) {
  actor.manual = Math.max(0, actor.manual - dt);
  if (
    !viewOptions.follow ||
    game.map ||
    actor.lock ||
    actor.transfer ||
    actor.down ||
    pointer.orbit ||
    actor.manual > 0 ||
    (!forward && !side)
  ) {
    actor.steering = null;
    return actor.yaw;
  }
  const last = actor.steering;
  if (!last || last.forward !== forward || last.side !== side) {
    actor.steering = { forward, side, basis: actor.yaw, elapsed: 0 };
  }
  actor.steering.elapsed += dt;
  return actor.steering.basis;
}

export function followHeading(actor, dt) {
  const input = actor.steering;
  // 后退保留前方视野。短按微调、碰墙和出招都不强制转向。
  if (
    !input ||
    input.forward < 0 ||
    input.elapsed < followRules.startDelay ||
    actor.speed < followRules.minSpeed ||
    actor.slash ||
    actor.held
  )
    return;
  const diff = deltaAngle(actor.face - actor.yaw);
  const limit = followRules.maxTurnRate * dt;
  actor.yaw += clamp(diff * (1 - Math.exp(-followRules.damping * dt)), -limit, limit);
}
