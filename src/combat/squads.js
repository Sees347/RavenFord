import {hurtGiant,livingGiants,nearest} from './giants.js';
import {combatRules as rules} from '../config/rules.js';
import {distance,river,riverWidth} from '../core/math.js';
import {game} from '../core/state.js';
import {patrolTarget} from '../strategy/tactics.js';
import {arrive} from '../strategy/arrival.js';
import {walk,centre,roster} from '../strategy/infantry.js';

export function updateSquad(m,dt){
 if(m.done)return;
 const patrol=m.flag?patrolTarget(m,game.giants):null;
 const t=m.flag||game.nodes[m.to],giants=livingGiants();
 const guard=!m.flag && t!==game.ship && !t.wave && t.team!==1?nearest(t,giants,2.5):null;
 m.enemy=null;m.cool=Math.max(0,(m.cool||0)-dt);
 const ready=[];
 for(const u of m.units){
  u.cool=Math.max(0,u.cool-dt);
  let g=m.flag?patrol:m.direct?(distance(u,t)<rules.search?guard:null):nearest(u,giants,rules.search);
  if(t===game.ship && Math.abs(t.x-u.x)<2.8 || !g?.hp)g=null;
  if(g && !m.hunt && Math.abs(g.z-river(g.x))<riverWidth(g.x)-1.3)g=null;
  u.aim=g;
  if(g){
   m.enemy=g;
   if(distance(u,g)<=rules.range+.02){
    u.moving=false;u.yaw=Math.atan2(u.x-g.x,u.z-g.z);
    if(!u.cool){
     // Each infantry hit contributes a fifth of a full giant damage point.
     g.pressure=(g.pressure||0)+1;
     if(g.pressure>=rules.per || (m.n<rules.per && u===m.units[0])){
      hurtGiant(g,1,u);g.pressure=0;
     }
     u.cool=rules.volley;
    }
    continue;
   }
  }
  if(walk(u,g||t,dt*m.speed*(game.boost>0?2:1),!!m.flag&&!g)&&!g)ready.push(u);
 }
 centre(m);
 if(m.flag||!ready.length)return;
 // Count individual arrivals before the squad splits. Automatic reserves do not
 // complete the player's order. Redirecting a company gives it manual control.
 if(game.level===1 && t===game.ship && m.team===1 && !m.auto){
  if(!m.delivered)game.escort.waves++;
  m.delivered=true;
  game.escort.landed+=ready.length;
  game.escort.lastAt=game.time;
 }
 if(t===game.ship||t.wave||t.team===m.team){
  if(ready.length===m.n){arrive(t,m);m.done=true}
  else if(!t.wave){
   m.units=m.units.filter(u=>!ready.includes(u));
   const arrived={team:m.team};roster(arrived,ready);
   arrive(t,arrived);centre(m);
  }
  return;
 }
 if(t.team===2 && t.n){
  const fallen=m.units.filter(u=>distance(u,t)<.6).slice(0,t.n);
  t.n-=fallen.length;
  for(const u of fallen)u.hp=0;
  m.units=m.units.filter(u=>u.hp);centre(m);
 }
 if(!m.done && !t.n && m.units.some(u=>distance(u,t)<.6))t.occupying=true;
}
