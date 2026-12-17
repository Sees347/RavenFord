import {maps} from './maps.js';
import {river,riverWidth,distance} from '../core/math.js';
export const crossings=lv=>maps[lv]?.bridges??(lv===1?[-9,9]:[-12,-4,5,12]);
export const side=p=>p.z>=river(p.x)?1:-1;
export const end=(x,b)=>({x,z:river(x)+b*(riverWidth(x)+.72)});
// Shared geometry: the rail collision includes the wider posts at both ends.
export const deckSpec=Object.freeze({height:.4665, railX:.81, postRadius:.08, railTop:.9});
export function spansFor(level){
  return crossings(level).map(x=>({x,z:river(x),half:riverWidth(x)+.72}));
}
export function bridge(lv,p,t){
 let best,cost=Infinity;
 for(const x of crossings(lv)){
  const d=distance(p,end(x,side(p)))+distance(t,end(x,side(t)))+2*riverWidth(x);
  if(d<cost){cost=d;best=x}
 }
 return best;
}
export function via(lv,p,t){
 if(side(p)===side(t))return [t];
 const x=bridge(lv,p,t);
 return [end(x,side(p)),end(x,side(t)),t];
}
export function pathLength(lv,p,t){
 let d=0;
 for(const q of via(lv,p,t)){d+=distance(p,q);p=q}
 return d;
}
