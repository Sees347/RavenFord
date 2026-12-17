import {game} from '../core/state.js';
import {river,riverWidth,distance} from '../core/math.js';
import {side,bridge,end,via} from '../config/bridges.js';

function recruit(p){
 return {uid:++game.soldierSeq,team:p.team,hp:1,x:p.x,z:p.z,cool:0,yaw:0,phase:0};
}
// Preserve the numeric UI/legacy damage API, with one live object per head.
export function roster(p,units){
 const count=p.n;
 p.units=units??[];
 Object.defineProperty(p,'n',{enumerable:true,configurable:true,get(){return this.units.length},
 set(v){
  v=Math.max(0,Math.floor(v));
  while(this.units.length>v)this.units.pop().hp=0;
  while(this.units.length<v)this.units.push(recruit(this));
 }});
 if(!units)p.n=count;
}
export function transfer(p,m){
 if(!m.units||!p.units){p.n+=m.n;return}
 for(const u of m.units.splice(0)){
  Object.assign(u,{x:p.x,z:p.z,span:null,bank:null,aim:null,moving:false});
  p.units.push(u);
 }
}
export function grow(p,dt){
 if(!p.team||p.off)return;
 if(p.owner!==p.team){p.owner=p.team;p.credit=0}
 const cap=40*p.lv;
 if(p.n>=cap){p.credit=0;return}
 p.credit+=.75*p.lv*(p.team===2 ? .7 : 1)*dt;
 const n=Math.floor(p.credit+1e-9);
 p.n=Math.min(cap,p.n+n);p.credit-=n;
}
function bankZ(x,z,b){return river(x)+b*Math.max(riverWidth(x)+.16,b*(z-river(x)))}
export function deploy(m,p,t,units){
 roster(m,units);
 const b=p===game.ship?side(t):side(p);
 for(const [i,u] of m.units.entries()){
  const x=p.x+((i%5)-2)*.29;
  Object.assign(u,{bank:b,x,z:bankZ(x,p.z+b*((Math.floor(i/5)%7)-2)*.26,b),
   phase:i,span:null,slot:i,lane:((i%5)-2)*.25,pace:.965+.013*(i%7),aim:null});
 }
}
export function centre(m){
 if(!m.n){m.done=true;return}
 let x=0,z=0;
 for(const u of m.units){x+=u.x;z+=u.z}
 m.x=x/m.n;m.z=z/m.n;
}
export function walk(u,t,step,hold=false){
 const ship=t===game.ship;
 const b=u.bank;
 let x=t.x,z=t.z;
 if(ship){z=bankZ(x,z,b)}
 else if(hold){x+=u.lane;z+=((Math.floor(u.slot/5)%5)-2)*.19}
 if(!u.span && !ship && side(t)!==b && Math.abs(t.z-river(t.x))>=riverWidth(t.x)){
  const bx=bridge(game.level,u,t)+u.lane;
  u.span={entry:end(bx,b),exit:end(bx,-b),cross:false};
 }
 if(u.span){
  const s=u.span;
  if(!s.cross && (ship || side(t)===b))u.span=null;
  else{
   if(!s.cross && distance(u,s.entry)<.025){s.cross=true;u.x=s.entry.x}
   const q=s.cross?s.exit:s.entry;x=q.x;z=q.z;
   if(s.cross && distance(u,q)<.025){u.bank=-b;u.span=null;return false}
  }
 }
 z=u.span?.cross?z:bankZ(x,z,b);
 const dx=x-u.x,dz=z-u.z,d=Math.hypot(dx,dz);
 u.moving=d>.001;
 if(u.moving){
  u.yaw=Math.atan2(-dx,-dz);
  const k=Math.min(1,step*u.pace/d);
  u.x+=dx*k;u.z+=dz*k;
  if(!u.span?.cross)u.z=bankZ(u.x,u.z,b);
  u.phase+=step*5;
 }
 return !u.span && d<(hold ? .08 : .55);
}
// Resolve close encounters per pair. A dead soldier cannot take another opponent.
export function skirmish(m){
 if(!m.units)return;
 for(const a of game.armies){
  if(a.done||a.team!==1||!a.units)continue;
  for(const r of m.units){
   if(!r.hp)continue;
   const foe=a.units.find(u=>u.hp && Math.abs(r.x-u.x)<.59 && distance(r,u)<.59);
   if(!foe)continue;
   r.hp=foe.hp=0;
   if(game.fx.length<16)game.fx.push({x:r.x,z:r.z,height:.8,msg:'−1',color:'#ffda9b',life:.48});
  }
  a.units=a.units.filter(u=>u.hp);centre(a);
  m.units=m.units.filter(u=>u.hp);centre(m);
  if(m.done){if(game.war)game.war.stopped++;break}
 }
}


export function route(m,t){
 const span=m.units?.find(u=>u.span)?.span;
 return span?[...(span.cross?[]:[span.entry]),span.exit,t]:t===game.ship?[t]:via(game.level,m,t);
}

