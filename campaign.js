// Campaign parameters in world units and seconds. Limit updates to six real giants.
const cfg={giantHP:10,pace:.65,reach:1.8,vision:5,wind:1.05,period:2,respawn:30,limit:6,
 garrisonHit:2,wallHit:3,hullHit:2,hull:30,playerHP:10,playerHit:2,hurt:2,immune:.8,revive:5,
 arc:100,swordRange:2.2,attack:.8,anticipation:.2,recover:.25,targets:2,
 search:4,range:1.5,volley:2.5,per:5,cap:4,capture:3,shipRange:2.7,shipRate:2.5,shipPower:2,
 expand:4,threshold:10,keep:6,ratio:.30,minimum:3,maximum:10,priority:5,breakHit:5}
const roads=[[1,4],[0,2,5],[1,3,6],[2,7],[0,5],[4,6,1],[5,7,2],[6,3]]
const giantNames=['守卫','进攻','截击']
const near=(p,list,lim=Infinity)=>{let best=null,min=lim;for(const t of list){const d=dist(p,t);if(d<=min){min=d;best=t}}return best}
const living=()=>G.giants.filter(g=>g.hp>0)
function campaign(){
 const a=G.actor
 Object.assign(a,{hp:cfg.playerHP,lock:null,down:0,cd:0,slash:0,hurt:0,held:false,manual:0,chain:0})
 Object.assign(G,{giants:[],serial:0,fx:[],autoCount:0,slain:0,assists:0,respawns:0,round:0,nextWave:cfg.expand,arrows:[],hits:0})
 G.towns=G.nodes.slice(0,8).filter(p=>!p.off)
 for(const p of G.towns){
  const max=p.id===3?25:p.lv===2?20:10
  Object.assign(p,{auto:true,hp:max,max,progress:0,rest:0,revive:0,cool:0,threat:0,links:G.level===1?[[1],[0,3],[],[1]][p.id]:roads[p.id]})
  if(p.team!==1)p.n=0
 }
 Object.assign(G.ship,{hp:cfg.hull,cool:0,threat:0})
 if(G.level===1){
  a.yaw=a.face=1.29
  summon(null,0,-14.7,3.04)
  summon(G.nodes[3],0,12.7,4.65)
 }else{
  summon(G.nodes[3],0,12.9,5.4)
  summon(G.nodes[4],1,-14.5,-3.95)
  summon(G.nodes[6],2,3.5,-3.55)
 }
}
function summon(home,kind,x,z){
 if(living().length>=cfg.limit)return false
 const h=home||G.nodes[0]
 const q=landPoint(x??h.x,z??(h.z-2.35*Math.sign(h.z)),Math.sign(z??h.z),.39)
 const g={...q,ox:q.x,oz:q.z,home,kind,id:++G.serial,hp:cfg.giantHP,face:-1.38,walk:0,flash:0,cd:.65,
 wind:0,age:0,dead:0,focus:null,think:0,mode:'待机',name:giantNames[kind]+'巨人',bank:Math.sign(q.z)}
 G.giants.push(g)
 if(home){home.guardian=g;home.revive=0}
 return true
}
function textHit(p,msg,color='#ffe089',height=1.6){
 if(G.fx.length>20)G.fx.shift()
 G.fx.push({x:p.x,z:p.z,msg,color,height,life:.78})
}
function hurtGiant(g,n,source){
 if(!g?.hp)return
 n=Math.min(g.hp,n);g.hp-=n;g.flash=.19
 textHit(g,'−'+n,source===G.actor?'#ffed9e':'#fff6dd',2.47)
 if(source===G.actor)G.hits++
 if(!g.hp){
  g.dead=.8;g.wind=0;g.mode='倒下';G.slain++
  if(source===G.actor)G.actor.defeated++
  if(g.home&&g.home.team===2)g.home.revive=G.time+cfg.respawn
  if(G.actor.lock===g)G.actor.lock=null
  sound('seize');flashAt(g,1)
  if(G.level===1&&!g.home)note('河岸已安全 · Tab 打开地图，派兵截船','capture')
 }else if(G.map||dist(g,G.actor)<7)sound('hit')
}
function breakGiant(g){
 if(!canStrike()||!g||g.hp<=1){note('选择生命高于 1 的巨人，本次未消耗');return}
 G.strike={id:g.id,time:G.time,x:G.ship.x,z:G.ship.z,before:g.hp,target:g}
 hurtGiant(g,Math.min(cfg.breakHit,g.hp-1),G.ship)
 G.strike.after=g.hp;cancel()
 note('破阵 · '+g.name+' 剩 '+g.hp+' 点生命','strike')
}
function expansion(){
 G.round++
 for(const p of G.towns){
  if(p.team!==1||!p.auto||p.rest>G.time||p.n<cfg.threshold||p.threat>G.time)continue
  const links=p.links.map(i=>G.nodes[i]),b=G.ship
  const incoming=q=>G.armies.some(a=>!a.done&&a.to===q.id&&a.team===1)
  const choices=links.filter(q=>!incoming(q))
  let target=choices.find(q=>q.team===1&&q.threat>G.time)
  if(!target&&b.team===1&&dist(p,b)<9&&!incoming(b)&&(b.n<8||b.threat>G.time||G.patrol!==null&&b.x-G.patrol<7||living().some(g=>g.kind===2&&dist(g,b)<6)))target=b
  if(!target)target=choices.find(q=>!q.team)||choices.find(q=>q.team===2)
  if(!target)target=choices.find(q=>q.team===1&&q.n<cfg.threshold&&q.n+6<p.n&&q.links.some(i=>G.nodes[i].team!==1)&&!(q.lastFrom===p.id&&q.rest>G.time))
  if(!target)continue
  const n=Math.min(Math.floor(p.n)-cfg.keep,clamp(Math.floor(p.n*cfg.ratio),cfg.minimum,cfg.maximum))
  if(n<cfg.minimum)continue
  p.n-=n;launch(p,target,1,n);G.armies.at(-1).auto=true;G.autoCount++
  G.arrows.push({x:p.x,z:p.z,to:target,ttl:2.8})
 }
}
function giantGoal(g){
 const a=G.actor,b=G.ship,blue=G.towns.filter(p=>p.team===1)
 const unit=near(g,G.armies.filter(t=>t.team===1&&t.n>0&&!t.done),cfg.vision)
 const heroTarget=!a.down&&!a.transfer&&dist(a,g)<cfg.vision?a:null
 const town=near(g,blue)
 if(g.kind===0){
  if(Math.hypot(g.ox-g.x,g.oz-g.z)>4.7)return null
  return unit||heroTarget
 }
 if(g.kind===2&&b.team===1&&dist(b,g)<6.8)return b
 if(unit&&dist(g,unit)<3.5)return unit
 if(heroTarget&&dist(g,a)<2.45)return a
 if(g.kind===2)return b.team===1?b:unit||heroTarget
 return town||unit||heroTarget
}
function hitBlue(g,p){
 const a=G.actor,b=G.ship
 if(p===a){
  if(a.hurt||a.down||a.transfer)return
  a.hp=Math.max(0,a.hp-cfg.hurt);a.hurt=cfg.immune
  textHit(a,'−'+cfg.hurt,'#ff8973');sound('hit')
  if(!a.hp){
   a.down=cfg.revive;a.lock=null;a.slash=0;a.held=false;a.deck=false;a.transfer=null
   switchView(true,true);note('指挥官阵亡 · 5 秒后集结，仍可调兵','loss',5)
  }
  return
 }
 if(p.team!==1||p.done)return
 if(p===b||p.max){
  p.threat=G.time+3.4
  if(p.n>=1){const lost=Math.min(Math.floor(p.n),cfg.garrisonHit);p.n-=lost;textHit(p,'−'+lost+' 兵','#ffb48e',2)}
  else{
   const n=p===b?cfg.hullHit:cfg.wallHit;p.hp=Math.max(0,p.hp-n);textHit(p,'耐久 −'+n,'#ff9870',2)
   if(!p.hp&&p!==b){
    p.team=2;p.n=0;p.hp=p.max;p.revive=G.time+cfg.respawn;p.progress=0;G.selected=G.selected.filter(i=>i!==p.id)
    note(p.name+' 失守 · 调兵夺回','loss')
   }
  }
 }else{
  p.n=Math.max(0,p.n-cfg.garrisonHit);if(!p.n)p.done=true
  textHit(p,'−'+cfg.garrisonHit,'#ff9870',1.13)
 }
 flashAt(p,2);sound('hit')
}
function giantStep(g,dt){
 if(!g.hp){g.dead-=dt;return}
 g.age+=dt;g.flash=Math.max(0,g.flash-dt);g.cd=Math.max(0,g.cd-dt);g.think-=dt
 g.moving=false
 if(g.wind>0){
  g.wind=Math.max(0,g.wind-dt)
  const p=g.focus
  if(!g.wind&&p&&!p.done&&dist(g,p)<=g.radius+.28&&Math.cos(Math.atan2(p.x-g.x,g.z-p.z)-g.face)>.1)hitBlue(g,p)
  return
 }
 const a=G.actor,b=G.ship
 if(g.think<=0||g.focus?.done||g.focus===a&&a.down){g.focus=giantGoal(g);g.think=.31}
 const t=g.focus
 let x=t?.x??g.ox,z=t?.z??g.oz
 if(g.kind===2&&!t){x=clamp(b.x+3,-14,13);z=shore(x,g.bank)}
 const r=t===b?Math.max(2.55,width(b.x)+.78):t?.max?2.45:cfg.reach
 const d=Math.hypot(x-g.x,z-g.z)
 const ang=Math.atan2(x-g.x,g.z-z)
 if(d>.08)g.face+=deltaAngle(ang-g.face)*Math.min(1,dt*9)
 if(t&&d<=r){
  if(!g.cd&&Math.abs(deltaAngle(ang-g.face))<.37){
   g.wind=cfg.wind;g.cd=cfg.period;g.radius=r;g.mode='蓄力'
   if(t===b||t.max)t.threat=G.time+3
  }else g.mode='对峙'
  return
 }
 if(!t&&d<.14){g.mode='待机';return}
 const speed=cfg.pace*dt
 let nx=g.x+Math.sin(ang)*speed,nz=g.z-Math.cos(ang)*speed
 // Avoid a settlement centre while preserving crossings for offensive giants.
 if(g.kind===2&&t===b){nx=g.x+clamp(b.x-g.x,-speed,speed);nz=g.z+clamp(shore(nx,g.bank)-g.z,-speed,speed)}
 if(g.kind===1&&t?.max&&dist(g,t)<3.7&&Math.abs(nz-t.z)<.9&&Math.abs(nx-t.x)<1.3){nz=t.z-Math.sign(t.z)*1.4}
 if(g.kind===0&&g.home){const h=g.home;if(Math.hypot(nx-h.x,nz-h.z)<1.62)nx=h.x+Math.sign(g.x-h.x||1)*Math.sqrt(Math.max(0,1.62**2-(nz-h.z)**2))}
 g.x=nx;g.z=nz;g.moving=true;g.walk+=dt*5;g.mode=t?'追击':'巡行'
}
function squadStep(m,dt){
 if(m.done)return
 const t=G.nodes[m.to],d=dist(m,t)
 const old=m.enemy
 let g=old?.hp&&dist(m,old)<cfg.search+.5?old:near(m,living(),cfg.search)
 if(m.to===SHIP&&d<2.2)g=null
 m.enemy=g;m.cool=Math.max(0,(m.cool||0)-dt)
 if(g){
  const r=dist(m,g)
  if(r<=cfg.range+.02){
   if(!m.cool){hurtGiant(g,clamp(Math.floor(m.n/cfg.per),1,cfg.cap),m);m.cool=cfg.volley}
   return
  }
 }else if(d<.58){
  if(t===G.ship||t.wave||t.team===m.team){
   arrive(t,m);m.done=true;return
  }
  t.occupying=true
  return
 }
 const q=g||t,ds=Math.min(dist(m,q),dt*m.speed*(G.boost>0?2:1)),r=dist(m,q)||1
 m.x+=(q.x-m.x)*ds/r;m.z+=(q.z-m.z)*ds/r
}
function frontStep(dt){
 const b=G.ship
 for(const f of G.fx)f.life-=dt
 G.fx=G.fx.filter(f=>f.life>0)
 for(const f of G.arrows)f.ttl-=dt
 G.arrows=G.arrows.filter(f=>f.ttl>0)
 for(const p of G.towns){
  p.occupying=false
  if(p.team===2&&p.revive&&G.time>=p.revive&&!p.guardian?.hp)summon(p,p.id===3?0:p.id===6?2:1)
 }
 if(G.nextWave<=G.time){G.nextWave+=cfg.expand;expansion()}
 playerStep(dt)
 for(const g of G.giants)giantStep(g,dt)
 G.giants=G.giants.filter(g=>g.hp||g.dead>0)
 if(G.level>1&&b.x>-4.6&&!G.ambush){
  G.ambush=true
  if(G.level===2){
   if(!living().some(g=>g.kind===1&&g.z>1))summon(null,1,-10.5,4.45)
   if(!living().some(g=>g.kind===2&&dist(g,b)<5))summon(null,2,-1.95,shore(-1.95,1))
  }
  const q=G.giants.find(g=>g.kind===2&&g.hp)
  if(q){q.think=0;note('截击巨人逼近 · 护船或先清理河岸','raid')}
 }
 for(const m of G.armies){squadStep(m,dt);if(duel)return}
 G.armies=G.armies.filter(m=>!m.done)
 for(const p of [...G.towns,b]){
  if(p.team===1){
   p.cool=Math.max(0,p.cool-dt)
   if(p.n>=1&&!p.cool){
    const g=near(p,living(),p===b?cfg.shipRange:2.65)
    if(g){hurtGiant(g,p===b?cfg.shipPower:clamp(Math.floor(p.n/cfg.per),1,cfg.cap),p);p.cool=p===b?cfg.shipRate:cfg.volley}
   }
  }else if(p!==b){
   if(!p.occupying||near(p,living(),2.5)){p.progress=0;continue}
   p.progress+=dt
   if(p.progress>=cfg.capture){
    p.progress=0;p.team=1;p.revive=0;p.hp=p.max;p.n=0;p.rest=G.time+2;G.captured++
    flashAt(p,1);note('占领 · '+p.name,'capture')
   }
  }
 }
}

