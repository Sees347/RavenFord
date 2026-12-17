import {test} from 'node:test';
import assert from 'node:assert/strict';
import {game,resetState} from '../src/core/state.js';
import {initField,fixedFrame} from '../src/core/session.js';
import {keys} from '../src/core/controls.js';
import {travel} from '../src/actor/movement.js';
import {updateGiant} from '../src/combat/giants.js';
import {river,riverWidth,groundHeight} from '../src/core/math.js';
import {side,crossings} from '../src/config/bridges.js';
import {grow,walk,skirmish} from '../src/strategy/infantry.js';
import {start,launch,dispatch} from '../src/strategy/orders.js';
import {updateSquad} from '../src/combat/squads.js';
function setup(l){resetState(l);initField();start()}
test('同级据点连续生产 20 秒，30 蓝兵和 21 红兵，换旗不继承进度',()=>{
 setup(4);
 let a=game.nodes[0],b=game.nodes[4];a.n=b.n=0;
 for(let i=0;i<1200;i++){grow(a,1/60);grow(b,1/60)}
 assert.deepEqual([a.n,b.n],[30,21]);
 b.credit=.99;b.team=1;b.n=0;grow(b,.01);assert.equal(b.n,0);
});
test('出发与进驻保留逐兵编号',()=>{
 setup(2);game.giants=[];
 const ids=game.nodes[0].units.map(u=>u.uid);dispatch([0],1);
 const m=game.armies[0];assert.equal(m.units.length,20);
 for(let i=0;i<300&&!m.done;i++)updateSquad(m,1/60);
 assert.ok(m.done);assert.ok(ids.every(id=>game.nodes.slice(0,2).some(p=>p.units.some(u=>u.uid===id))));
});
test('仅相遇的士兵消耗，远处成员存活',()=>{
 setup(4);const [a,b]=game.nodes;
 launch(a,b,1,2);launch(b,a,2,2);const [blue,red]=game.armies;
 Object.assign(blue.units[0],{x:red.units[0].x,z:red.units[0].z});
 skirmish(red);assert.deepEqual([red.n,blue.n],[1,1]);
});
for(let lv=3;lv<=7;lv++)test('两军只走桥，跨岸改令不落水 · '+lv,()=>{
 setup(lv);
 for(const team of [1,2]){
  const a=game.nodes[team===1?0:6],b=game.nodes[team===1?6:0];
  launch(a,b,team,8);
  for(const u of game.armies.at(-1).units){
   let water=false,done=false;
   for(let i=0;i<1800&&!done;i++){
    done=walk(u,water&&u.slot===0?a:b,.05);
    if(Math.abs(u.z-river(u.x))<riverWidth(u.x)){
     water=true;assert.ok(u.span?.cross && crossings(lv).some(x=>Math.abs(x-u.x)<.6));
    }
   }
   assert.ok(water&&done);assert.equal(side(u),side(u.slot===0?a:b));
  }
 }
});
test('指挥官和进攻巨人可在无桥位置通过河床',()=>{
 setup(4);const x=4,a=game.actor;
 Object.assign(a,{x,z:river(x)+2.6,yaw:0,face:0});
 keys.add('KeyW');keys.add('ShiftLeft');for(let i=0;i<100;i++)travel(1/60);keys.clear();
 assert.equal(a.bank,-1);assert.ok(groundHeight(x,river(x))<0);
 const g=game.giants[1];Object.assign(g,{x,z:river(x)-2.6,kind:1,think:99,focus:{x,z:6}});
 for(let i=0;i<420;i++)updateGiant(g,1/60);
 assert.equal(side(g),1);
});
test('各关红方能从实际驻军扣兵出击',()=>{
 for(let lv=1;lv<=7;lv++){
  setup(lv);let sent=false;
  for(let i=0;i<2100&&!sent;i++){
   fixedFrame();
   for(const m of game.armies.filter(m=>m.raid)){
    sent=true;assert.ok(m.units.every(u=>u.team===2&&!game.nodes[m.from].units.includes(u)));
   }
  }
  assert.ok(sent,'level '+lv);
 }
});
