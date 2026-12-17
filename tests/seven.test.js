import {test} from 'node:test';
import assert from 'node:assert/strict';
import {game,resetState} from '../src/core/state.js';
import {initField,fixedFrame} from '../src/core/session.js';
import {start,launch} from '../src/strategy/orders.js';
import {waves,marchRaid} from '../src/strategy/counter.js';
import {chapters,objective} from '../src/config/chapters.js';
import {sevenRoute} from './seven.js';

function init(lv=4){
  resetState(lv);
  initField();
  start();
}
for(const lv of [4,5,6,7])for(const active of [true,false]){
  test(chapters[lv].name+(active?' 主动调兵交付':' 待机失利'),()=>{
    const result=sevenRoute(lv,active);
    assert.equal(result[1],active?'win':'loss');
    assert.ok(result[4]>0 && result[5]>0);
    assert.ok(result[6]<=chapters[lv].cap);
    if(active)assert.ok(game.ship.hp>0 && game.arrived && game.delivery===0);
  });
}
test('集结提前四秒预告，攻占源头取消出击',()=>{
  init();
  for(let i=0;i<600;i++)fixedFrame();game.time=10; waves();
  assert.ok(game.war.plan);
  game.war.plan.from.team=1;
  waves();
  assert.equal(game.war.plan,null);
  assert.equal(game.war.blocked,1);
  assert.equal(game.war.raids,0);
});
test('全部拔营后停止周期增援',()=>{
  init(7);
  for(const id of chapters[7].bases)game.nodes[id].team=1;
  for(let t=0;t<75;t++){game.time=t;waves();}
  assert.equal(game.war.wave,0);
  assert.equal(game.war.raids,0);
});
test('同路拦截按双方人数消耗，不重复入城',()=>{
  init();
  launch(game.nodes[4],game.nodes[0],2,9);
  launch(game.nodes[4],game.nodes[1],1,12);
  const [red,blue]=game.armies;
  marchRaid(red,1/60);
  assert.equal(red.done,true);
  assert.equal(blue.n,3);
  assert.equal(game.war.stopped,1);
});
test('反攻有余兵才能夺城',()=>{
  for(const n of [42,43]){
    init();
    const t=game.nodes[0];
    launch(t,t,2,n);
    for(let i=0;i<90 && !game.armies[0].done;i++)marchRaid(game.armies[0],1/60);
    assert.equal(t.team,n===42?1:2);
  }
});
test('船港及支线目标不提前结束坚守',()=>{
  init(5);
  game.ship.team=game.nodes[3].team=1;
  game.arrived=true;
  fixedFrame();
  assert.equal(game.mode,'play');
  game.nodes[6].team=1;
  fixedFrame();
  assert.equal(game.mode,'play');
  game.delivery=1/60;fixedFrame();
  assert.equal(game.mode,'win');
});
test('两渡失守后可以从赤岩堡补救',()=>{
  init(6);
  game.nodes[9].fired=game.nodes[10].fired=true;
  assert.ok(objective(game));
  game.nodes[4].team=1;
  assert.equal(objective(game),'');
});
test('终章加速与跨关清理',()=>{
  init(7);
  game.time=33;waves();
  assert.ok(Math.abs(game.war.nextGiant-game.time-3.9)<1e-6);
  init(2);
  assert.equal(game.war,undefined);
});
