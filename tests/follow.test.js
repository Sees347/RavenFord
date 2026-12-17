import { test } from 'node:test';
import assert from 'node:assert/strict';
import { game, resetState } from '../src/core/state.js';
import { initField, fixedFrame } from '../src/core/session.js';
import { keys, pointer, setView, viewOptions } from '../src/core/controls.js';
import { toggleFollow } from '../src/actor/follow.js';
import { fieldRules, followRules } from '../src/config/rules.js';

function field(yaw = 0) {
  resetState(2);
  initField();
  viewOptions.follow = true;
  return Object.assign(game.actor, { x: 0, z: 7.75, yaw, face: yaw });
}
function advance(frames) {
  for (let i = 0; i < frames; i++) fixedFrame();
}
test('持续横移时镜头跟到角色身后，世界路线不兜圈', () => {
  for (const sign of [-1, 1]) {
    const a = field();
    keys.add(sign > 0 ? 'KeyD' : 'KeyA');
    advance(8);
    assert.equal(a.yaw, 0);
    for (let k = 8; k < 105; k++) {
      const prev = a.yaw;
      advance(1);
      assert.ok(Math.abs(a.yaw - prev) <= followRules.maxTurnRate * fieldRules.step + 1e-9);
    }
    assert.ok(Math.abs(a.yaw - (sign * Math.PI) / 2) < 0.002);
    assert.ok(sign * a.x > 3 && Math.abs(a.z - 7.75) < 0.001);
  }
});
test('斜行沿最短角转向，后退时镜头不翻转', () => {
  const a = field(3.1);
  a.x = -8;
  a.z = 4.5;
  keys.add('KeyW');
  keys.add('KeyD');
  advance(90);
  assert.ok(Math.abs(a.yaw - 3.1 - Math.PI / 4) < 0.015);
  const back = field();
  keys.add('KeyS');
  advance(40);
  assert.equal(back.yaw, 0);
});
test('右拖、锁定、转移及地图优先于自动跟随', () => {
  const a = field();
  keys.add('KeyD');
  pointer.orbit = { x: 0, y: 0 };
  advance(15);
  assert.equal(a.yaw, 0);
  pointer.orbit = null;
  a.manual = followRules.manualDelay;
  advance(70);
  assert.equal(a.yaw, 0);
  advance(27);
  assert.ok(a.yaw > 0);
  a.lock = game.giants[0];
  advance(2);
  assert.equal(a.steering, null);
  a.lock = null;
  a.transfer = { end: a.clock + 0.3 };
  advance(2);
  assert.equal(a.steering, null);
  setView(true);
  const before = a.yaw;
  advance(50);
  setView(false);
  assert.equal(a.yaw, before);
});
test('自由模式固定朝向，重新开启后可以跟随', () => {
  const a = field();
  toggleFollow();
  keys.add('KeyD');
  advance(40);
  assert.equal(a.yaw, 0);
  toggleFollow();
  advance(40);
  assert.ok(a.yaw > 0.8);
});
