import {test} from 'node:test';
import assert from 'node:assert/strict';
import {game,resetState} from '../src/core/state.js';
import {initField,fixedFrame} from '../src/core/session.js';
import {presentation} from '../src/core/presentation.js';
import {start} from '../src/strategy/orders.js';
import {arrive} from '../src/strategy/arrival.js';
import {hitBlue,livingGiants,updateGiant} from '../src/combat/giants.js';
import {damageShip,lastStand} from '../src/combat/escort.js';
import {deckState} from '../src/deck/state.js';
function setup(l=1){resetState(l);initField();start();return game.ship}
test('七关蓝船开局，抵港仅一次吹角且不受常规上限影响',t=>{
 const sounds=t.mock.method(presentation,'sound',()=>{});
 for(let l=1;l<=7;l++){
  const b=setup(l);assert.equal(b.team,1);assert.equal(b.hp,30);
  assert.ok(b.n>0&&b.units.every(u=>u.team===1));
  assert.equal(game.relief,null);assert.equal(game.allies.length,0);
  b.x=14.9999;fixedFrame();assert.ok(game.arrived);assert.equal(game.delivery,20);
  lastStand();
  const wave=game.giants.filter(g=>g.final);
  assert.equal(wave.length,[0,3,3,3,4,4,5,6][l]);
  assert.ok(wave.every(g=>Math.abs(g.x)>17.8||Math.abs(g.z)>8.5));
  assert.equal(sounds.mock.calls.filter(c=>c.arguments[0]==='warHorn').length,l);
 }
});
test('没有任何据点也能护航，抵港第 1200 步才胜利',()=>{
 const b=setup(5);b.x=14.9999;game.patrol=null;
 for(const p of game.towns)p.team=0;
 fixedFrame();game.giants=[];game.war=null;
 for(let i=0;i<1199;i++)fixedFrame();
 assert.equal(game.mode,'play');assert.ok(game.delivery>0);
 fixedFrame();assert.equal(game.mode,'win');assert.equal(game.delivery,0);
});
test('巨人和敌兵使用相同驻军优先规则，伤害溢出，船不会变红',()=>{
 const b=setup();b.n=3;hitBlue(game.giants[0],b);
 assert.deepEqual([b.n,b.hp],[1,30]);hitBlue(game.giants[0],b);
 assert.deepEqual([b.n,b.hp],[0,29]);arrive(b,{team:1,n:4});
 game.actor.deck=true;arrive(b,{team:2,n:8});
 assert.deepEqual([b.n,b.hp,b.team,deckState.duel==null],[0,25,1,true]);
 damageShip(40);fixedFrame();assert.equal(b.hp,0);assert.equal(game.mode,'loss');
});
test('船体 15 不触发，14 触发一次，蓝卫能攻击敌军且不能被我方选中',()=>{
 const b=setup();b.n=0;damageShip(15);assert.equal(game.allies.length,0);
 damageShip(1);assert.equal(game.allies.length,2);damageShip(1);assert.equal(game.allies.length,2);
 const a=game.allies[0],e=game.giants[0];e.x=a.x+.8;e.z=a.z;
 assert.ok(!livingGiants().includes(a));
 for(let i=0;i<165;i++)updateGiant(a,1/60);
 assert.ok(e.hp<12);assert.equal(b.hp,13);
});
test('最后一帧船体归零，失败优先于通关',()=>{
 const b=setup();game.arrived=true;game.delivery=1/60;b.hp=1;b.n=0;
 const g=game.giants[0];Object.assign(g,{focus:b,x:b.x,z:b.z+1,face:0,radius:2.8,wind:.001});
 fixedFrame();assert.equal(b.hp,0);assert.equal(game.mode,'loss');
});
