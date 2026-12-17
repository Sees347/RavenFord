import {route} from '../strategy/infantry.js';
import { game } from '../core/state.js';
import { chapters, mission } from '../config/chapters.js';
import { enemyBases } from '../strategy/counter.js';
import { change, project } from './projection.js';
import { stage, viewportWidth } from '../render/context.js';

const ticker=document.createElement('aside');
ticker.id='warClock';
ticker.innerHTML='<strong></strong><span></span>';
ticker.hidden=true;
stage.parentElement.append(ticker);

export function warClock(){
  const w=game.war;
  ticker.hidden=!w && !game.arrived && !game.relief;
  if(game.arrived || game.relief){
    ticker.classList.toggle('alert',game.arrived);
    change(ticker.firstElementChild,game.arrived?'最后攻势 · '+Math.ceil(game.delivery)+' 秒':'蓝卫救援 · 已出动');
    change(ticker.lastElementChild,'突袭 '+game.giants.filter(g=>g.final&&g.hp).length+'　蓝卫 '+game.allies.filter(g=>g.hp).length);
    return;
  }
  if(!w)return;
  const bases=enemyBases().length;
  const seconds=t=>Math.max(0,Math.ceil(t-game.time));
  const alert=w.plan;
  ticker.classList.toggle('alert',!!alert);
  change(ticker.firstElementChild,alert ?
    alert.from.name+' → '+alert.to.name+'　'+alert.n+' 人 · '+seconds(w.nextRaid)+'秒' :
    !bases?'敌营已压制': '敌营 '+bases+'　巨人 '+seconds(w.nextGiant)+'秒　反攻 '+seconds(w.nextRaid)+'秒');
  change(ticker.lastElementChild,mission(game));
}
export function drawThreat(c){
  const w=game.war;
  if(!w && !game.armies.some(m=>m.raid))return;
  const u=Math.min(1.4,viewportWidth/1440);
  c.save();
  const bases=enemyBases();
  for(const p of bases){
    if(p!==bases[w.wave%bases.length]) continue;
    const [x,y]=project(p.x,.4,p.z);
    c.strokeStyle='#ffb08c';
    c.lineWidth=3*u;
    c.beginPath();
    c.ellipse(x,y,54*u,39*u,0,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0,1-(w.nextGiant-game.time)/chapters[game.level].giant));
    c.stroke();
  }
  const plans=game.armies.filter(m=>m.raid).map(m=>({from:m,to:game.nodes[m.to]}));
  if(w?.plan)plans.push(w.plan);
  for(const {from,to} of plans){
    let [x,y]=project(from.x,.45,from.z);
    for(const q of route(from,to)){
    const [a,b]=project(q.x,.45,q.z);
    c.save();
    c.translate(x,y);c.rotate(Math.atan2(b-y,a-x));
    const len=Math.hypot(a-x,b-y);
    c.beginPath();c.moveTo(0,0);c.lineTo(len,0);
    c.strokeStyle='#601c19aa';c.lineWidth=5*u;c.stroke();
    c.setLineDash([9*u,7*u]);c.lineDashOffset=-game.time*32;
    c.strokeStyle='#ff8768';c.lineWidth=3*u;c.stroke();
    c.setLineDash([]);
    c.fillStyle='#ffeeaa';
    for(let i=24*u;i<len;i+=54*u) {
      c.beginPath();c.moveTo(i,0);c.lineTo(i-9*u,6*u);c.lineTo(i-9*u,-6*u);c.fill();
    }
    c.restore();
    x=a;y=b;
    }
    const [a,b]=project(to.x,.45,to.z);
    c.beginPath();
    c.ellipse(a,b,(32+4*Math.sin(game.time*7))*u,22*u,0,0,Math.PI*2);
    c.lineWidth=3*u;c.strokeStyle='#ff623d';c.stroke();
  }
  c.restore();
}
