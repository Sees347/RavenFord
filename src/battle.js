/* Fixed-step river battle. Nodes 0..7 are stationary. Index 8 is the contested vessel. */
const river=x=>.95*Math.sin((x+1.4)*.33)-.38*Math.cos(x*.6)
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const squads=[.25,.5,1],PORT=3,SHIP=8
const LANDING_RADIUS=9,ROUTE=31,ESCORT_GOAL=.5,GOAL_LABEL=ESCORT_GOAL*100+'%'
const starts=[
 ['西境堡',-15,6.2,1,40,2],['南哨',-5.7,5.6,1,23,1],
 ['石桥镇',5.2,6.15,0,8,2],['蓝湾港',15,5.35,2,12,1],
 ['赤岩堡',-14.7,-6.2,2,22,2],['北哨',-5.4,-5.45,0,7,1],
 ['松岭堡',5.1,-6,2,17,2],['东隘',14.7,-5.85,0,10,1],
 ['绞盘船',-16,river(-16),2,14,0]
]
// Stages share node IDs so a replay of the original battle remains deterministic.
const chapters=['','初渡','夺械','双烽']
function initialize(level=1){
 const nodes=starts.map(([name,x,z,team,n,lv],id)=>({name,x,z,team,n,lv,id}))
 if(level===1){
  for(const p of nodes)p.off=![0,1,PORT,SHIP].includes(p.id)
  Object.assign(nodes[0],{n:36})
  Object.assign(nodes[1],{x:0,z:5.8,n:24})
  nodes[PORT].n=14
  nodes[SHIP].n=9
 }
 if(level===3){
  for(const [id,name,x,side,n,wave,to] of [[9,'西渡',-10,1,8,16,SHIP],[10,'东渡',10,-1,12,24,PORT]]){
   nodes.push({id,name,x,z:river(x)+side*3.34,team:2,n,lv:0,wave,to,fired:false})
  }
 }
 return {level,speed:level===1?1:.54,nodes,ship:nodes[SHIP],armies:[],time:0,mode:'ready',ratio:1,selected:[],skill:0,boost:0,gate:0,used:false,
  escorted:0,landed:0,strike:null,aim:false,blocked:0,patrol:level===1?null:-21.8,gateHit:'未使用',nextAI:level===1?Infinity:5,turn:0,delivery:18,arrived:false,seq:0,seized:null,changes:0,captured:0,orders:0,notice:'',until:0}
}
let G=initialize()
function note(s,fx='notify',seconds=2.35){
 G.notice=s;G.until=G.time+seconds;sound(fx)
}
function start(){
 if(G.mode==='ready'){G.mode='play';startMusic();sound('go')}
}
function source(p){
 return p&&!p.off&&p.team===1&&(p.id<SHIP||p===G.ship&&G.level>1)
}
function inReach(p){
 return p&&!p.off&&!p.fired&&p!==G.ship&&dist(G.ship,p)<=LANDING_RADIUS
}
function troops(p,ratio=squads[G.ratio]){
 const n=Math.floor(p.n*ratio)
 return p===G.ship?Math.max(0,Math.min(n,Math.floor(p.n)-1)):n
}
function escortMet(){return G.level===1||G.escorted+1e-8>=ROUTE*ESCORT_GOAL}
function escortLost(){return G.level>1&&G.escorted+15-G.ship.x+1e-8<ROUTE*ESCORT_GOAL}
function escortPct(){return Math.floor(100*G.escorted/ROUTE+1e-8)}
function canStrike(){
 return G.mode==='play'&&G.level>1&&G.ship.team===1&&!G.strike
}
function validStrike(p){
 return p&&p===G.nodes[p.id]&&p!==G.ship&&!p.off&&!p.fired&&p.team===2&&p.n>=2
}
function afterStrike(p){return Math.max(1,Math.floor(p.n/2))}
function strike(id){
 const p=G.nodes[id]
 if(!canStrike()||!validStrike(p))return false
 const before=Math.floor(p.n)
 p.n=afterStrike(p)
 G.strike={id,time:G.time,x:G.ship.x,z:G.ship.z,before,after:p.n}
 G.aim=false;G.selected=[]
 note('破阵 · '+p.name+' 守军 '+before+' → '+p.n+' 人，派兵占领','strike',2.7)
 return true
}
function marchSpeed(p,target){
 const across=(p.z<0)!==(target.z<0)
 return 3.2*(across&&p.id!==SHIP&&target.id!==SHIP?.55:1)
}
function launch(p,target,team,n){
 G.armies.push({id:G.seq++,from:p.id,to:target.id,team,n,x:p.x,z:p.z,speed:marchSpeed(p,target)})
}
// Compare arrival frames, including the current charge and the delay of an active gate.
// Reserves launch before arriving squads resolve on the same frame.
function postPreview(post,ids){
 const frames=Math.ceil((post.x-G.ship.x)/G.speed*60-1e-8)
 const delay=G.ship.x<0&&post.x>0?Math.max(0,G.gate-Math.max(0,-.95-G.ship.x)/G.speed):0
 const limit=frames+Math.round(delay*60)
 const boosted=Math.max(0,Math.ceil(60*G.boost-1e-8)-1)
 let timely=0,count=0,first=Infinity
 function include(p,n,speed){
  if(!n)return
  const ticks=Math.max(0,(dist(p,post)-.52)/speed*60)
  const needed=Math.max(1,Math.floor(Math.max(ticks/2,ticks-boosted))+1)
  first=Math.min(first,needed/60)
  if(needed<limit)timely+=n
  count+=n
 }
 for(const i of ids){
  const p=G.nodes[i]
  if(source(p)&&(p!==G.ship||inReach(post)))include(p,troops(p),marchSpeed(p,post))
 }
 for(const a of G.armies)if(a.to===post.id&&a.team===1)include(a,a.n,a.speed)
 return {first,timely,count}

}
function callReserves(){
 for(const post of G.nodes.slice(9)){
  if(post.fired||G.ship.x<post.x)continue
  post.fired=true
  const dest=G.nodes[post.to]
  launch(post,dest,post.team,post.wave)
  note(post.name+'发兵 · '+(post.team===1?'我方':'敌方')+post.wave+' 人驰援'+dest.name,post.team===1?'reserve':'raid',3)
 }
}
function command(ids,id,team=1,ratio=squads[G.ratio]){
 const target=G.nodes[id];if(!target||target.off||!['ready','play'].includes(G.mode))return
 if(target.wave&&target.team===team&&!target.fired){G.selected=[];note('已控制'+target.name+'，无需继续派兵');return}
 if(target.fired){G.selected=[];note(target.name+'已发兵，改派其他目标');return}
 if(G.level===1)ratio=.5
 if(team===1&&target===G.ship&&ids.length===1&&ids[0]===SHIP)return
 if(team===1&&ids.includes(SHIP)&&source(G.ship)&&!inReach(target)&&target!==G.ship){
  G.selected=[];note('超出登陆范围，请选择船边高亮的据点');return
 }
 let total=0
 for(const from of new Set(ids)){
  const p=G.nodes[from]
  if(!p||p.team!==team||p===target||p.off||from>SHIP||from===SHIP&&!source(p))continue
  const n=troops(p,ratio)
  if(n<1){
   if(p===G.ship)note('船上至少留 1 人，请先增援或提高出兵比例')
   continue
  }
  if(p===G.ship)G.landed+=n
  p.n-=n;total+=n
  launch(p,target,team,n)
 }
 if(team===1&&total){
  start();G.selected=[];G.orders++
  note(total+' 人'+(id===SHIP?(target.team===1?' 登船护送':' 前往截船'):(target.team===1?' 增援':' 进军'))+' · '+target.name,'send',1.25)
 }
}
function arrive(p,a){
 // A late detachment keeps marching to the same objective, but cannot flip the wave.
 if(p.fired||p.wave&&p.team===a.team){launch(p,G.nodes[p.to],a.team,a.n);if(a.team===1)note('部队继续前往'+G.nodes[p.to].name);return}
 if(p.team===a.team){p.n+=a.n;if(a.team===1)sound('join');return}
 p.n-=a.n
 if(p.n>=0){sound('hit');return}
 const old=p.team
 p.team=a.team;p.n=Math.max(1,Math.round(-p.n))
 G.selected=G.selected.filter(i=>i!==p.id)
 if(p===G.ship){
  G.changes++
  if(p.team===1){
   G.seized??=G.time
   note(G.level===1?'已夺船！下一步夺取东侧蓝湾港':'已夺船 · 从船拖线登陆，按 D 破阵','seize')
  }else {G.aim=false;note('绞盘船被夺回，立即派兵夺回控制权','loss')}
 }else if(p.wave){G.captured++;note('拿下'+p.name+'！船经过时 '+p.wave+' 人将驰援'+G.nodes[p.to].name,'capture')}
 else if(a.team===1){G.captured++;note('占领 · '+p.name,'capture')}
 else if(old===1)note(p.name+' 已失守','loss')
}
function gate(){
 if(G.level===1||G.used||G.arrived||!['ready','play'].includes(G.mode))return
 start();G.used=true;G.gate=12;G.gateHit='未拦到船'
 note(G.ship.x<0?'闸门落下，绞盘船将在闸前停靠':'闸门已落，留意后方追艇','gate')
}
function charge(){
 if(G.level===1||G.skill>0||!['ready','play'].includes(G.mode))return
 start();G.skill=20;G.boost=6;note('急行令 · 我方部队行军速度翻倍 6 秒','rush')
}
function ai(){
 const turn=G.turn++,nodes=G.nodes
 // Alternate pressure on the boat and territorial expansion. Allied reinforcements can be intercepted at source.
 let candidates=nodes.slice(0,SHIP).filter(p=>p.team===2&&p.n>=10).sort((a,b)=>b.n-a.n)
 if(!candidates.length)return
 const p=candidates[0],enemies=nodes.slice(0,SHIP).filter(q=>q.team!==2)
 const score=q=>q.n*.72+dist(q,p)-(q.id===PORT?10:0)
 const best=enemies.sort((a,b)=>score(a)-score(b))[0]
 let t=turn%3===0||!best?G.ship:best
 if(G.ship.team===1&&turn%3===1&&p.x>0)t=G.ship
 if(turn%5===4&&nodes[PORT].team===1)t=nodes[PORT]
 if(t.id!==SHIP&&t.n>=p.n*.82)t=G.ship
 command([p.id],t.id,2,turn%3===0?.52:.66)
}
function finish(win,why){
 G.mode=win?'win':'loss';G.aim=false;G.why=why;G.selected=[];sound(win?'win':'defeat')
}
function tick(dt){
 if(G.mode!=='play')return
 const b=G.ship,port=G.nodes[PORT]
 G.time+=dt
 for(let k of ['skill','boost','gate'])G[k]=Math.max(0,G[k]-dt)
 for(const p of G.nodes.slice(0,SHIP)){
  if(p.off||!p.team||G.level===1&&p.team===2)continue
  const cap=40*p.lv
  p.n=p.n>cap?Math.max(cap,p.n-2*dt):Math.min(cap,p.n+.75*p.lv*dt)
 }
 if(G.time>=G.nextAI){ai();G.nextAI+=5.8}
 if(!G.arrived){
  G.speed=G.level===1?(b.team===1&&port.team===1?3:1):.54
  let nx=b.x+dt*G.speed
  if(G.gate>0&&b.x<0&&nx>=-.95){
   nx=Math.max(b.x,-.95)
   if(G.gateHit!=='拦住绞盘船'){G.gateHit='拦住绞盘船';note('绞盘船受阻 · 现在可以集中出兵','block')}
  }
  // Count only forward travel under blue control. Resolve arrivals after movement.
  const previous=b.x
  b.x=Math.min(15,nx);b.z=river(b.x)
  if(b.team===1)G.escorted+=b.x-previous
  if(escortLost()){finish(false,'剩余航程不足，无法护送全程的 '+GOAL_LABEL);return}
  if(G.level===3)callReserves()
  if(b.x>=15){G.arrived=true;note('到达港口！18 秒内同时控制港口和船','arrival')}
 }else {
  const before=G.delivery;G.delivery-=dt
  if(before>5&&G.delivery<=5)sound('urgent')
 }
 if(G.patrol!==null){
  const nx=G.patrol+dt*(b.x>1.3?1.38:.54)
  if(G.gate>0&&G.patrol<0&&nx>=-.58&&b.x>0){
   G.patrol=Math.max(G.patrol,-.58)
   G.blocked+=dt
   if(G.gateHit!=='拦住追艇'){G.gateHit='拦住追艇';note('再拦 4 秒，追艇将撤离','block')}
   if(G.blocked>=4){G.patrol=null;G.gateHit='逼退追艇';note('追艇撤离 · 敌方失去 16 人增援','capture',3.5)}
  }else G.patrol=nx
  if(G.patrol!==null&&b.x-G.patrol<=1.55){
   G.patrol=null;arrive(b,{team:2,n:16})
   note(b.team===1?'追艇抵达 · 护卫折损 16 人':'红方追艇登船 · 尽快夺船','hit')
  }
 }
 for(const a of G.armies){
  const t=G.nodes[a.to],d=dist(a,t),ds=dt*a.speed*(G.boost>0&&a.team===1?2:1)
  if(d<ds+.52){arrive(t,a);a.done=true}
  else {a.x+=(t.x-a.x)*ds/d;a.z+=(t.z-a.z)*ds/d}
 }
 G.armies=G.armies.filter(a=>!a.done)
 if(G.arrived&&escortMet()&&b.team===1&&port.team===1)finish(true,'绞盘船已安全交付蓝湾港')
 else if(G.delivery<=0)finish(false,b.team!==1?'期限已到，绞盘船仍在敌方手中':'未能在卸货前夺下蓝湾港')
 else if(!G.nodes.slice(0,SHIP).some(source)&&!G.armies.some(a=>a.team===1)&&!(source(b)&&b.n>=2))finish(false,'失去全部岸上据点，增援中断')
}
