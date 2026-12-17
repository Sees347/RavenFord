import test from 'node:test';
import assert from 'node:assert/strict';
import { lessonPlan as order } from '../src/strategy/lesson.js';
import { initField, fixedFrame } from '../src/core/session.js';
import { game, resetState } from '../src/core/state.js';
import { setView } from '../src/core/controls.js';
import { dispatch, start } from '../src/strategy/orders.js';
import { redirect, flagAt } from '../src/strategy/tactics.js';
import { damageShip } from '../src/combat/escort.js';

function init() {
  resetState(1);
  initField();
}
function frames(n) {
  for (let k = 0; k < n; k++) fixedFrame();
}

test('军令可在启航前读完，随选择切换蓝旗与船旗', () => {
  init();
  assert.equal(order().step, 1);
  assert.equal(order().key, 'Tab');
  setView(true);
  assert.deepEqual(order().path, [0, 8]);
  game.selected = [0];
  assert.equal(order().target, 8);
  assert.match(order().tip, /18/);
  frames(150);
  assert.deepEqual([game.mode, game.time, game.ship.n], ['ready', 0, 9]);
  game.nodes[0].n = 0;
  assert.equal(order().key, 'Esc');
  game.selected = [];
  assert.equal(order().target, 1);
});
test('派去岸防不会完成补兵，改令入船后按实际登船人数记功', () => {
  init();
  setView(true);
  dispatch([0], flagAt(-14, 5));
  assert.equal(game.orders, 1);
  assert.equal(game.escort.waves, 0);
  assert.equal(order().title, '改令驰援');
  const company = game.armies[0];
  assert.ok(redirect(company, game.ship));
  assert.equal(order().title, '援军在路上');
  assert.equal(order().step, 2);
  frames(120);
  assert.deepEqual([game.escort.waves, game.escort.landed, game.ship.n], [1, 18, 27]);
  assert.equal(order().success, true);
  frames(180);
  assert.equal(order().step, 3);
  setView(false);
  assert.equal(order().key, 'F');
});
test('自动援军不冒领手动功绩，错过西境堡时改选南哨', () => {
  init();
  setView(true);
  dispatch([0], 8);
  game.armies[0].auto = true;
  frames(720);
  assert.equal(game.escort.landed, 0);
  assert.equal(game.escort.waves, 0);
  assert.equal(order().target, 1);
  assert.equal(order().step, 2);
});
test('抵港优先进入守船阶段，蓝卫救援和结局不被旧提示盖住', () => {
  init();
  setView(true);
  start();
  frames(1865);
  assert.equal(order().step, 5);
  assert.equal(order().title, '坚守蓝湾港');
  damageShip(game.ship.n + 16);
  assert.equal(order().title, '蓝卫驰援');
  damageShip(100);
  frames(1);
  assert.equal(order().title, '绞盘船沉没');
  init();
  assert.equal(game.escort.landed, 0);
  assert.equal(order().step, 1);
});
test('依照两轮军令补给即可完成初渡，保留原有二十秒守港', () => {
  init();
  setView(true);
  dispatch([order().target], 8);
  frames(720);
  assert.equal(order().step, 4);
  assert.equal(order().target, 1);
  dispatch([order().target], 8);
  frames(1200);
  assert.equal(order().step, 5);
  assert.equal(game.escort.waves, 2);
  assert.equal(game.escort.landed, 30);
  frames(1090);
  assert.equal(order().title, '铁索将起');
  frames(80);
  assert.equal(game.mode, 'win');
  assert.equal(order().title, '铁索升起');
  assert.equal(game.time.toFixed(1), '51.0');
});
