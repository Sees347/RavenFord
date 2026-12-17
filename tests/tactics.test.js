import {test} from 'node:test';
import assert from 'node:assert/strict';
import {game,resetState} from '../src/core/state.js';
import {initField,fixedFrame} from '../src/core/session.js';
import {setView} from '../src/core/controls.js';
import {dispatch} from '../src/strategy/orders.js';
import {updateSquad} from '../src/combat/squads.js';
import {flagAt,redirect,chosen,patrolTarget} from '../src/strategy/tactics.js';
import {distance,river,riverWidth} from '../src/core/math.js';

function setup(level=2) {
  resetState(level);
  initField();
  setView(true);
  dispatch([0],flagAt(-9,5.2));
  return chosen();
}
test('first squad has id zero and spends only its dispatched soldiers',()=>{
  const m=setup();
  assert.equal(m.id,0);
  assert.equal(m.n,20);
  for (const t of [game.giants[0], game.ship, game.nodes[3],flagAt(0,0)]) {
    assert.ok(redirect(m,t));
    assert.equal(game.armies.length,1);
    assert.equal(game.nodes[0].n + m.n,40);
  }
  assert.equal(game.orders,1);
  assert.equal(game.redirects,4);
});
test('flag on water snaps to bank, outlying coordinates stay in play',()=>{
  for(const f of [flagAt(4,river(4)),flagAt(88,-99),flagAt(-99,89)]) {
    assert.ok(Math.abs(f.x)<=18.15 && Math.abs(f.z)<=8.65);
    assert.ok(Math.abs(f.z-river(f.x))>riverWidth(f.x));
  }
});
test('rally holds, patrol intercepts within radius, then returns',()=>{
  const m=setup();
  game.giants=[];
  const advance=()=>{for(let i=0;i<185;i++) updateSquad(m,1/60)};
  advance();
  assert.ok(distance(m,m.flag)<.11 && !m.done);
  const enemy={hp:5,x:m.x+3,z:m.z};
  assert.equal(patrolTarget(m,[enemy]),enemy);
  enemy.x+=2;
  assert.equal(patrolTarget(m,[enemy]),null);
  m.x+=2;
  advance();
  assert.ok(distance(m,m.flag)<.11);
});
test('hunt ends on the near bank after target dies and cooldown is preserved',()=>{
  const m=setup();
  const g=game.giants[0];
  m.cool=1;
  redirect(m,g);
  updateSquad(m,1/60);
  assert.equal(m.enemy,g);
  assert.ok(m.cool>.9);
  g.hp=0;
  updateSquad(m,1/60);
  assert.ok(!m.hunt && m.flag && !m.done);
});
test('redirect to ship reinforces guards and removes the unit after arrival',()=>{
  const m=setup();
  game.giants=[];
  redirect(m,game.ship);
  setView(false);
  assert.equal(chosen(),undefined);
  for(let i=0;i<210;i++)fixedFrame();
  assert.equal(game.ship.team,1);
  assert.equal(game.ship.n,36);
  assert.equal(game.armies.includes(m),false);
});
test('rejoin, capture and remove selection',()=>{
  const m=setup();
  game.giants=[];
  game.towns.forEach(t=>t.auto=false);
  redirect(m,game.nodes[2]);
  for(let i=0;i<600;i++)fixedFrame();
  assert.equal(game.nodes[2].team,1);
  assert.ok(game.nodes[2].n>=20);
  assert.equal(game.unitId,null);
});
test('invalid, stale and closed crossing orders preserve destination',()=>{
  const m=setup(3);
  const before=m.flag;
  game.nodes[9].fired=true;
  assert.equal(redirect(m,game.nodes[9]),false);
  game.nodes[10].team=1;
  assert.equal(redirect(m,game.nodes[10]),false);
  assert.equal(m.flag,before);
  resetState(3);
  initField();
  assert.equal(redirect(m,game.ship),false);
  assert.equal(game.unitId,null);
});
test('tutorial deploys half and ship cannot dispatch to an unbounded flag',()=>{
  const m=setup(1);
  assert.equal(m.n,18);
  game.ship.team=1;
  dispatch([8],flagAt(15,4));
  assert.equal(game.armies.length,1);
  assert.equal(game.ship.n,9);
});
test('redirecting an auto squad clears only its outdated route',()=>{
  const m=setup();
  m.auto=true;
  game.arrows=[{unitId:m.id},{unitId:17}];
  assert.ok(redirect(m,game.ship));
  assert.equal(m.auto,false);
  assert.deepEqual(game.arrows,[{unitId:17}]);
});
test('orders cannot bypass the landing radius while crossing from the ship',()=>{
  setup();
  game.ship.team=1;
  game.ship.n=15;
  dispatch([8],0);
  const landing=game.armies.at(-1);
  assert.equal(landing.from,8);
  assert.equal(redirect(landing, game.nodes[3]),false);
  assert.equal(redirect(landing, flagAt(12,6)),false);
  assert.equal(landing.to,0);
});
