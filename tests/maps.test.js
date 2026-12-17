import {test} from 'node:test';
import assert from 'node:assert/strict';
import {maps,channel,widthAt} from '../src/config/maps.js';
import {game,resetState} from '../src/core/state.js';
import {initField} from '../src/core/session.js';
import {shoreExit,safe,shore} from '../src/core/collision.js';
import {river,distance} from '../src/core/math.js';
import {replay} from './replay.js';
for (let lv=3;lv<=7;lv++){
 test(maps[lv].name+' 道路、阵地和上下船点',()=>{
  resetState(lv);initField();
  const seen=new Set([0]);
  for (const id of seen)for(const dest of game.nodes[id].links){
    assert.ok(game.nodes[dest].links.includes(id));
    seen.add(dest);
  }
  assert.equal(seen.size,8);
  assert.equal(game.ship.z,river(-16));
  assert.ok(safe(game.actor) && game.actor.z>=shore(game.actor.x,1));
  for(const t of game.towns){
    assert.ok(Math.abs(t.z-channel(lv,t.x))>widthAt(lv,t.x)+2.2);
    for(const p of game.nodes.slice(9))assert.ok(distance(p,t)>3.1);
  }
  for(let x=-16;x<=15;x+=.25){
    for(const bank of [-1,1]){
      const exit=shoreExit(x,bank);
      assert.ok(exit && safe(exit) && distance({x,z:river(x)},exit)<4.45,lv+' at '+x+' bank '+bank);
    }
  }
 });
}
test('连续切换还原地貌，五条航线各不相同',()=>{
 const histories=new Map();
 for(const lv of [3,4,5,6,7,1,2,3,7,6,5,4]){
   resetState(lv);initField();
   const snapshot=JSON.stringify(game.towns.map(t=>[t.x,t.z,river(t.x),t.links]));
   if(histories.has(lv))assert.equal(histories.get(lv),snapshot);
   histories.set(lv,snapshot);
 }
 assert.equal(new Set(histories.values()).size,7);
});
test('双烽三条主动路线可交付，待机超时',()=>{
 for(const i of [0,1,2,3]){
   const log=replay(3,i);
   assert.equal(log[2],i?'win':'loss');
   if(i)assert.ok(log[6]>0 && log[4]===1 && log[7]===1);
 }
});
