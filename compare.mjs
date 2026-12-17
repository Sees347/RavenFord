// 从 V4.6 工程根目录执行 node compare.mjs。时间为战局秒。
import {game,resetState} from './src/core/state.js';
import {initField,fixedFrame} from './src/core/session.js';
import {setView} from './src/core/controls.js';
import {dispatch,start} from './src/strategy/orders.js';
import {replay} from './tests/replay.js';
import {sevenRoute} from './tests/seven.js';
import {writeFileSync} from 'node:fs';
function compare(t) {
 resetState(1); initField(); setView(true); start();
 let logs=[],port,at,first;
 for(let k=0;k<6000 && game.mode==='play';k++) {
  if(k===0)dispatch([0],8);
  if(t!=null&&k===t*60)dispatch([1],8);
  let old=game.escort.landed;
  fixedFrame();
  if(game.escort.landed!=old) logs.push([+game.time.toFixed(2),game.escort.landed,game.ship.n, game.ship.hp]);
  if(game.arrived&&!port)port=[+game.time.toFixed(2),game.ship.n,game.ship.hp];
  if(game.ship.hp<30&&!first)first=+game.time.toFixed(2);
 }
 return {second:t,landings:logs,port,firstHit:first,end:game.mode,time:+game.time.toFixed(2),hp:game.ship.hp};
}
const chapters=[];
for(let l=1;l<=7;l++){
 const run=a=>l<=3?((r)=>[l,r[2],r[3],r[6]])(replay(l,a?1:0)):sevenRoute(l,a).slice(0,4);
 chapters.push({idle:run(false),active:run(true)});
}
const output={trial:[null,0,6,10,12,15,18,22,26,31,38,40].map(compare),chapters};
console.log(JSON.stringify(output,null,2));
