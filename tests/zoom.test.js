import {test} from 'node:test';
import assert from 'node:assert/strict';
import {game,resetState} from '../src/core/state.js';
import {keys,setView} from '../src/core/controls.js';
import {initField} from '../src/core/session.js';
import {travel} from '../src/actor/movement.js';
import {updatePlayer} from '../src/combat/player.js';
import {start} from '../src/strategy/orders.js';
import {combatRules as r} from '../src/config/rules.js';

function setup(){
 resetState(2);initField();start();setView(true);
 const a=game.actor,g=game.giants[0];
 Object.assign(a,{x:2,z:6.3,yaw:2.7,face:-2.7});
 Object.assign(g,{x:3.9,z:6.3});
 game.giants=[g];
 return {a,g};
}
function step(n){for(let i=0;i<n;i++) updatePlayer(1/60)}
test('地图左右移动与镜头偏航无关，切换释放按键',()=>{
 const {a}=setup();
 keys.add('KeyD');
 for(let i=0;i<24;i++)travel(1/60);
 assert.ok(a.x>2.4);assert.equal(a.z,6.3);assert.equal(a.yaw,2.7);
 keys.delete('KeyD');keys.add('KeyA');
 for(let i=0;i<54;i++)travel(1/60);
 assert.ok(a.x<1.7);assert.equal(a.z,6.3);
 setView(false);assert.equal(keys.size,0);assert.equal(a.vx,0);
});
test('自动攻击转身命中最近巨人，保留前摇、冷却、选择和手动命中星',()=>{
 const {a,g}=setup(); const other={...g,x:0,id:999};game.giants.push(other);
 game.selected=[1];game.aim=true;
 step(8);assert.equal(g.hp,12);assert.ok(a.slash>0);
 step(10);assert.equal(g.hp,12-r.playerHit);assert.equal(other.hp,12);
 assert.equal(game.autoHits,1);assert.equal(game.hits,0);assert.equal(a.yaw,2.7);
 assert.deepEqual(game.selected,[1]);assert.equal(game.aim,true);
 step(25);assert.equal(game.autoHits,1);
 step(28);assert.equal(game.autoHits,2);
});
test('目标离开攻击距离会挥空，不追击，不影响前线手动操作',()=>{
 const {a,g}=setup();step(5);g.x+=4;step(120);
 assert.equal(g.hp,12);assert.equal(a.x,2);
 g.x=3.9;setView(false);step(80);assert.equal(g.hp,12);
});
test('待命、转移、阵亡不自动出招',()=>{
 const {a,g}=setup();game.mode='ready';step(30);start();
 a.transfer={};step(30);a.transfer=null;a.down=2;step(30);
 assert.equal(g.hp,12);assert.equal(a.chain,0);
});
test('切换视角不会重复命中或绕过攻击冷却',()=>{
 const {a,g}=setup();step(18);setView(false);setView(true);step(20);
 assert.equal(g.hp,10);assert.ok(a.cd>0);assert.equal(game.autoHits,1);
});
