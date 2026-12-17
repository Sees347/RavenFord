import { game, resetState } from '../src/core/state.js';
import { initField,fixedFrame } from '../src/core/session.js';
import { setView } from '../src/core/controls.js';
import { start,dispatch,gate,charge } from '../src/strategy/orders.js';

export function sevenRoute(level, active, reset=lv=>{resetState(lv);initField()}) {
  reset(level);
  start();
  setView(true);
  let peak=0;
  for(let i=0;i<6000 && game.mode==='play';i++){
    if(active){
      if(i===0){dispatch([0],8);dispatch([1],2);}
      if(i===90 && level>=6)dispatch([0],9,1,1);
      if(i===160 && level===5)dispatch([5],6,1,1);
      if(i===230 && level===7)dispatch([2],6);
      if(i===450)dispatch([0],4);
      if(i===800 && level>=6)dispatch([1],10);
      if(i===820 || i===2400)charge();
      if(i===1300)dispatch([0],8);
      if(i===1900)dispatch([1,2],3);
      if(i===2150)gate();
      if(i===2500)dispatch([0,1],8);
      if(i===2700)dispatch([5,2],6);
      if(level===6 && i===3050)dispatch([0,1],8,1,1);
      if(level===6 && i===3450)dispatch([3],8,1,.5);
      if(i===2900)dispatch([1,2,7],3,1,1);
    }
    fixedFrame();
    peak=Math.max(peak,game.giants.filter(g=>g.hp>0).length);
  }
  return [level,game.mode,game.time.toFixed(1),game.ship.hp,game.war.wave,game.war.raids,peak];
}
