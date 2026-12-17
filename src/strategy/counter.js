import { game } from '../core/state.js';
import { distance } from '../core/math.js';
import { notify } from '../core/feedback.js';
import { chapters } from '../config/chapters.js';
import { summon } from '../combat/setup.js';
import { launch } from './orders.js';
import { arrive } from './arrival.js';
import { deckState } from '../deck/state.js';

export function enemyBases() {
  return (chapters[game.level].bases || []).map(i=>game.nodes[i]).filter(t=>t.team===2);
}

export function beginWaves() {
  const c=chapters[game.level];
  if (!c.raid) return;
  game.war={ nextGiant:c.giant, nextRaid:c.raid, wave:0, raids:0, stopped:0, blocked:0, plan:null };
}

// Consider recently lost and lightly guarded targets, distance and this chapter's priority.
function planRaid(bases,c) {
  let best=null;
  for (const from of bases) for (const to of [...game.towns,game.ship]) {
    if (to.team!==1 || game.armies.some(m=>m.raid && m.to===to.id)) continue;
    const rank=c.priority.indexOf(to.id);
    const score=(rank<0?0:16-rank*2.2)+(c.bases.includes(to.id)?9:0)
      -distance(from,to)*.5-Math.min(35,to.n)*.39+(to.threat>game.time?4:0);
    if (!best || score>best.score) best={from,to,score,n:c.force+(game.time>=35?3:0)};
  }
  return best;
}
export function waves() {
  const w=game.war;
  if (!w) return;
  const c=chapters[game.level], bases=enemyBases(), now=game.time;
  const pace=game.level===7 && now>=32 ? .78 : 1;
  if (w.plan && (w.plan.from.team!==2 || w.plan.to.team!==1)) {
    if(w.plan.from.team!==2) {w.blocked++;notify('夺营成功 · 敌方取消反攻','capture');}
    w.plan=null;
    w.nextRaid=now+c.raid*pace;
  }
  if (!bases.length) {
    w.nextRaid=now+c.raid;
    w.nextGiant=now+c.giant;
    return;
  }
  if (now>=w.nextGiant) {
    const base=bases[w.wave%bases.length];
    const kind=game.ship.team===1 && (w.wave%3!==0 || game.level===6) ? 2 : 1;
    const ok=summon(null,kind,base.x+((w.wave%3)-1)*.85,base.z+2.1);
    if(ok) {
      w.wave++;
      const g=game.giants.at(-1);
      g.reinforcement=true;
      g.hp=g.maxHp=game.level===7 ? 8 : 6;
      g.bank=-1;
      game.fx.push({x:g.x,z:g.z,height:2.6,msg:kind===2?'截击增援':'进攻增援',color:'#ffc088',life:1.3});
    }
    w.nextGiant=now+(ok ? c.giant*pace*c.bases.length/bases.length : 1.5);
  }
  if (!w.plan && now>=w.nextRaid-4) {
    w.plan=planRaid(bases,c);
    if (w.plan) notify(w.plan.from.name+' 集结 '+w.plan.n+' 人 → '+w.plan.to.name+' · 4 秒后出发','urgent',2);
    else w.nextRaid=now+5;
  }
  if (w.plan && now>=w.nextRaid) {
    const {from,to,n}=w.plan;
    launch(from,to,2,n);
    const m=game.armies.at(-1);
    m.raid=true;
    m.speed=2.15;
    w.raids++;
    w.plan=null;
    w.nextRaid=now+c.raid*pace*c.bases.length/bases.length;
  }
}

// Red columns do not use blue capture progress or auto-target their own giants.
export function marchRaid(m,dt) {
  const t=game.nodes[m.to];
  if(t.team!==1){ m.done=true; return; }
  const d=distance(m,t);
  const defender=game.armies.find(a=>a.team===1 && !a.done && a.n>0 && distance(m,a)<1.05);
  if (defender) {
    const losses=Math.min(m.n,defender.n);
    m.n-=losses; defender.n-=losses;
    if(!defender.n) defender.done=true;
    game.fx.push({x:m.x,z:m.z,height:1.4,msg:'截援 −'+losses,color:'#ffe2a0',life:1});
    if(!m.n){m.done=true;game.war.stopped++;return;}
  }
  if(d<.55) {
    m.done=true;
    if(t===game.ship) {
      arrive(t,m);
      if(!deckState.duel) notify('敌军登船 · '+m.n+' 人','raid');
    } else {
      t.threat=game.time+3;
      if(m.n>t.n) {
        t.occupying=false;t.team=2;t.n=0;t.hp=t.max;t.progress=0;t.revive=game.time+15;
        game.selected=game.selected.filter(i=>i!==t.id);
        notify(t.name+' 被反攻夺回','loss');
      } else {
        t.n-=m.n;
        game.war.stopped++;
        notify(t.name+' 守住反攻 · 折损 '+m.n+' 人','join');
      }
    }
    return;
  }
  const step=Math.min(1,dt*m.speed/d);
  m.x+=(t.x-m.x)*step;m.z+=(t.z-m.z)*step;
}
