/* Fixed-step river battle. Nodes 0..7 are stationary. Index 8 is the contested vessel. */
const river=x=>.95*Math.sin((x+1.4)*.33)-.38*Math.cos(x*.6)
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const squads=[.25,.5,1],PORT=3,SHIP=8
const starts=[
 ['西境堡',-15,6.2,1,40,2],['南哨',-5.7,5.6,1,23,1],
 ['石桥镇',5.2,6.15,0,8,2],['蓝湾港',15,5.35,2,12,1],
 ['赤岩堡',-14.7,-6.2,2,22,2],['北哨',-5.4,-5.45,0,7,1],
 ['松岭堡',5.1,-6,2,17,2],['东隘',14.7,-5.85,0,10,1],
 ['绞盘船',-16,river(-16),2,14,0]
]
function initialize(){
 const nodes=starts.map(([name,x,z,team,n,lv],id)=>({name,x,z,team,n,lv,id}))
 return {nodes,ship:nodes[SHIP],armies:[],time:0,mode:'ready',ratio:1,selected:[],skill:0,boost:0,gate:0,used:false,
  blocked:0,patrol:-21.8,gateHit:'未使用',nextAI:5,turn:0,delivery:18,arrived:false,seq:0,seized:null,changes:0,captured:0,orders:0,notice:'',until:0}
}
let G=initialize()
function note(s,fx='notify',seconds=2.35){
 G.notice=s;G.until=G.time+seconds;sound(fx)
}
function start(){
 if(G.mode==='ready'){G.mode='play';startMusic();sound('go')}
}
function command(ids,id,team=1,ratio=squads[G.ratio]){
 const target=G.nodes[id];if(!target)return
 let total=0
 for(const from of new Set(ids)){
  const p=G.nodes[from]
  if(!p||p.team!==team||p===target||from===SHIP)continue
  const n=Math.floor(p.n*ratio)
  if(n<1)continue
  p.n-=n;total+=n
  const across=(p.z<0)!==(target.z<0)
  G.armies.push({id:G.seq++,from,to:id,team,n,x:p.x,z:p.z,speed:3.2*(across&&id!==SHIP?.55:1)})
 }
 if(team===1&&total){
  start();G.selected=[];G.orders++
  note(total+' 人'+(id===SHIP?(target.team===1?' 登船护送':' 前往截船'):(target.team===1?' 增援':' 进军'))+' · '+target.name,'send',1.25)
 }
}
function arrive(p,a){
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
   note(G.nodes[PORT].team===1?'已夺船！沿途增援，护送入港':'已夺船！下一步夺取东侧蓝湾港','capture')
  }else note('绞盘船被夺回，立即派兵夺回控制权','loss')
 }else if(a.team===1){G.captured++;note('占领 · '+p.name,'capture')}
 else if(old===1)note(p.name+' 已失守','loss')
}
function gate(){
 if(G.used||G.arrived||!['ready','play'].includes(G.mode))return
 start();G.used=true;G.gate=12;G.gateHit='未拦到船'
 note(G.ship.x<0?'闸门落下，绞盘船将在闸前停靠':'闸门已落，留意后方追艇','gate')
}
function charge(){
 if(G.skill>0||!['ready','play'].includes(G.mode))return
 start();G.skill=20;G.boost=6;note('急行令 · 我方部队行军速度翻倍 6 秒','go')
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
 G.mode=win?'win':'loss';G.why=why;G.selected=[];sound(win?'win':'loss');music.pause()
}
function tick(dt){
 if(G.mode!=='play')return
 const b=G.ship,port=G.nodes[PORT]
 G.time+=dt
 for(let k of ['skill','boost','gate'])G[k]=Math.max(0,G[k]-dt)
 for(const p of G.nodes.slice(0,SHIP)){
  if(!p.team)continue
  const cap=40*p.lv
  p.n=p.n>cap?Math.max(cap,p.n-2*dt):Math.min(cap,p.n+.75*p.lv*dt)
 }
 if(G.time>=G.nextAI){ai();G.nextAI+=5.8}
 if(!G.arrived){
  let nx=b.x+dt*.54
  if(G.gate>0&&b.x<0&&nx>=-.95){
   nx=Math.max(b.x,-.95)
   if(G.gateHit!=='拦住绞盘船'){G.gateHit='拦住绞盘船';note('绞盘船受阻 · 现在可以集中出兵','gate')}
  }
  b.x=Math.min(15,nx);b.z=river(b.x)
  if(b.x>=15){G.arrived=true;note('到达港口！18 秒内同时控制港口和船','go')}
 }else G.delivery-=dt
 if(G.patrol!==null){
  const nx=G.patrol+dt*(b.x>1.3?1.38:.54)
  if(G.gate>0&&G.patrol<0&&nx>=-.58&&b.x>0){
   G.patrol=Math.max(G.patrol,-.58)
   G.blocked+=dt
   if(G.gateHit!=='拦住追艇'){G.gateHit='拦住追艇';note('再拦 4 秒，追艇将撤离','gate')}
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
 if(G.arrived&&b.team===1&&port.team===1)finish(true,'绞盘船已安全交付蓝湾港')
 else if(G.delivery<=0)finish(false,b.team!==1?'期限已到，绞盘船仍在敌方手中':'未能在卸货前夺下蓝湾港')
 else if(!G.nodes.slice(0,SHIP).some(p=>p.team===1)&&!G.armies.some(a=>a.team===1)&&!(b.team===1&&port.team===1))finish(false,'失去全部岸上据点，增援中断')
}
