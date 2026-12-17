import {test} from 'node:test';
import assert from 'node:assert/strict';
import {game,resetState} from '../src/core/state.js';
import {initField} from '../src/core/session.js';
import {keys,setView,clearKeys} from '../src/core/controls.js';
import {travel} from '../src/actor/movement.js';
import {bridgeAt,officerFloor,safe} from '../src/core/collision.js';
import {river} from '../src/core/math.js';
import {spansFor,deckSpec} from '../src/config/bridges.js';
import {fieldRules} from '../src/config/rules.js';

function setup(l){
  resetState(l);initField();setView(true);
  return game.actor;
}
function hold(n,...inputs){
  clearKeys();
  for(const k of inputs)keys.add(k);
  for(let i=0;i<n;i++)travel(1/60);
}
for(let l=1;l<=7;l++)test('第 '+l+' 关所有桥头双向通行、侧栏阻挡与镜头切换',()=>{
  const a=setup(l);
  for(const s of spansFor(l)){
    for(const sign of [-1,1]){
      Object.assign(a,{x:s.x,z:s.z+sign*(s.half+.38),yaw:1.2});
      assert.ok(safe(a),'approach '+s.x);
      const input=sign>0?'KeyW':'KeyS';
      hold(50,input,'ShiftLeft');
      assert.equal(bridgeAt(a.x,a.z)?.x,s.x);
      assert.equal(officerFloor(a.x,a.z),deckSpec.height);
      setView(false);assert.equal(officerFloor(a.x,a.z),deckSpec.height);setView(true);
      hold(45,sign>0?'KeyD':'KeyA','ShiftLeft');
      assert.ok(Math.abs(a.x-s.x)<=deckSpec.railX-deckSpec.postRadius-fieldRules.radius+.001);
      assert.ok(Math.abs(a.x-s.x)>.54 && safe(a));
      a.x=s.x;
      hold(92,input,'ShiftLeft');
      assert.ok((s.z-a.z)*sign>s.half,'exit '+s.x);
      assert.ok(!bridgeAt(a.x,a.z));
      Object.assign(a,{x:s.x+sign*1.6,z:s.z});
      hold(40,sign>0?'KeyA':'KeyD','ShiftLeft');
      assert.ok((a.x-s.x)*sign>1 && !bridgeAt(a.x,a.z));
    }
  }
});
test('战术地图 W/S 可以直接往返河床，镜头偏航不改变方向',()=>{
  const a=setup(4),x=4;
  Object.assign(a,{x,z:river(x)+3,yaw:Math.PI});
  hold(58,'KeyW','ShiftLeft');
  assert.ok(officerFloor(a.x,a.z)<0 && !bridgeAt(a.x,a.z));
  hold(60,'KeyW','ShiftLeft');assert.equal(a.bank,-1);
  hold(128,'KeyS','ShiftLeft');assert.equal(a.bank,1);
  assert.equal(a.x,x);assert.equal(a.yaw,Math.PI);
});
test('斜向速度归一，反向输入抵消，失去控制权时不能移动',()=>{
  const a=setup(1);Object.assign(a,{x:3,z:3});
  hold(20,'KeyW','KeyD');
  assert.ok(a.x>3 && a.z<3 && a.speed<=fieldRules.walk+.001);
  const before=[a.x,a.z];
  hold(15,'KeyW','KeyS');a.down=1;hold(20,'KeyS');a.down=0;a.transfer={end:200};hold(20,'KeyW');
  assert.deepEqual([a.x,a.z],before);
});
