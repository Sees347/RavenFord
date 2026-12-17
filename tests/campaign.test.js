import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { replay } from './replay.js';
import { resetState, game } from '../src/core/state.js';
import { fixedFrame, initField } from '../src/core/session.js';
import { start, dispatch, gate, charge, troops } from '../src/strategy/orders.js';
import { breakGiant, hitBlue } from '../src/combat/giants.js';
import { arrive } from '../src/strategy/arrival.js';
import { deckState } from '../src/deck/state.js';
import { presentation } from '../src/core/presentation.js';
import { setView } from '../src/core/controls.js';

const routes = JSON.parse(readFileSync(new URL('./fixtures/routes-v4.5.json', import.meta.url)));
// Chapter 3 now has a different river. Its outcomes are exercised in maps.test.js.
for (const row of routes.filter(row=>row[0]<3)) {
  const [level, strategy] = row;
  test('V4.5 护航复演 · 第' + level + '关 · 路线' + strategy, () =>
    assert.deepEqual(replay(level, strategy), row),
  );
}
function scene(level = 2) {
  resetState(level);
  initField();
  start();
}
test('初渡限制技能，调兵固定为一半', () => {
  scene(1);
  gate();
  charge();
  dispatch([0], 8, 1, 1);
  assert.deepEqual([game.used, game.boost, game.nodes[0].n, game.armies[0].n], [false, 0, 18, 18]);
});
test('船上登陆必须留一人，兵力相等不转移控制权', () => {
  scene();
  const b = game.ship;
  arrive(b, { team: 2, n: b.n });
  assert.deepEqual([b.team, b.n], [1, 0]);
  arrive(b, { team: 1, n: 9 });
  assert.equal(troops(b, 1), 8);
});
test('破阵仅一次，巨人至少还有 1 点生命', () => {
  scene();
  game.ship.team = 1;
  const [first, second] = game.giants;
  first.hp = 4;
  breakGiant(first);
  breakGiant(second);
  assert.deepEqual([first.hp, second.hp], [1, 12]);
});
test('指挥官阵亡时仍可调兵，五秒后满血返回', () => {
  scene(1);
  const a = game.actor;
  for (let i = 0; i < 5; i++) {
    a.hurt = 0;
    hitBlue(game.giants[0], a);
  }
  assert.ok(game.map && a.down);
  dispatch([1], 3);
  for (let i = 0; i < 302; i++) fixedFrame();
  assert.deepEqual([game.orders, game.respawns, a.hp, game.map], [1, 1, 10, false]);
});
test('坚守结束同帧，船体损毁优先', () => {
  for (const hull of [0, 1]) {
    scene();
    game.ship.team = game.nodes[3].team = 1;
    game.arrived = true;
    game.delivery = 0;
    game.ship.hp = hull;
    fixedFrame();
    assert.equal(game.mode, hull ? 'win' : 'loss');
  }
});
test('敌军直接抵扣驻军与船体，指挥官在船上也不进入甲板战', (t) => {
  scene();
  game.ship.team = 1;
  game.actor.deck = true;
  const offer = t.mock.method(presentation, 'offerDeck', () => {
    deckState.duel = {};
  });
  t.after(() => {
    deckState.duel = null;
  });
  game.ship.n = 9;
  arrive(game.ship, { team: 2, n: 19 });
  assert.equal(offer.mock.callCount(), 0);
  assert.equal(game.ship.n, 0);
  game.ship.n = 9;
  arrive(game.ship, { team: 2, n: 25 });
  assert.equal(offer.mock.callCount(), 0);
  assert.equal(game.ship.hp,4);
  assert.ok(game.actor.deck);
  assert.equal(game.ship.team,1);
  fixedFrame();
  assert.ok(game.time>0);
});
test('视角切换不推进时间，重开替换战局', () => {
  scene();
  const previous = game;
  for (let i = 0; i < 20; i++) setView(!game.map, true);
  assert.equal(game.time, 0);
  assert.equal(game.map, false);
  scene(1);
  assert.notEqual(game, previous);
  assert.deepEqual([game.level, game.time, game.giants.length], [1, 0, 2]);
});
