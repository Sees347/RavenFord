import {game} from '../core/state.js';
import {presentation} from '../core/presentation.js';
import {notify} from '../core/feedback.js';
import {clamp,river} from '../core/math.js';

export function specialGiant(x,z,blue=false){
 const hp=blue?16:game.level<=2?8:game.level<=5?10:12;
 const g={x,z,ox:x,oz:z,home:null,kind:2,team:blue?1:2,blue,final:!blue,
  id:++game.serial,hp,maxHp:hp,face:0,walk:0,flash:0,cd:.45,wind:0,age:0,
  dead:0,focus:null,think:0,mode:'增援',name:blue?'蓝卫巨人':'突袭巨人',bank:z<river(x)?-1:1};
 (blue?game.allies:game.giants).push(g);
 return g;
}

export function lastStand(){
 if(game.finalWave)return;
 const count=[0,3,3,3,4,4,5,6][game.level];
 const entries=[[13,-8.55],[17.95,5.9],[17.95,-5.2],[10,8.55],[8,-8.55],[17.95,2.8]];
 game.finalWave={at:game.time,count};
 for(const [x,z] of entries.slice(0,count))specialGiant(x,z);
 presentation.sound('warHorn');
 notify('敌方总攻 · '+count+' 名巨人从边境来袭，护船 20 秒','arrival',3);
}

export function callBlue(){
 const b=game.ship;
 if(game.relief || b.hp<=0 || b.hp>=b.maxHp/2)return;
 const count=game.level>=6?3:2;
 game.relief={at:game.time,count};
 for(const [dx,side] of [[-2,-1],[-1,1],[2,-1]].slice(0,count)){
  const x=clamp(b.x+dx,-17.9,17.9);
  specialGiant(x,river(x)+side*2.85,true);
 }
 presentation.sound('blueHorn');
 notify('船体告急 · '+count+' 名蓝卫巨人加入护航','reserve',3);
}

// All ship hits use the same ledger. Never transfer ownership, even with no guards.
export function damageShip(n){
 const b=game.ship;
 if(!b.hp||!(n>0))return;
 const guards=Math.min(n,b.n),hull=Math.min(n-guards,b.hp);
 b.n-=guards;b.hp-=hull;b.threat=game.time+3.4;
 game.guardLoss+=guards;
 game.fx.push({x:b.x,z:b.z,height:2,msg:[guards?'驻军 −'+guards:'',hull?'船体 −'+hull:''].filter(Boolean).join('  '),color:hull?'#ff8464':'#ffe29b',life:1.1});
 presentation.flashAt(b,2);presentation.sound('hit');
 callBlue();
}

