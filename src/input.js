const icons={strike:'M12 2V7M12 17V22M2 12H7M17 12H22M4 12A8 8 0 1 1 20 12A8 8 0 1 1 4 12M10 12L12 10L14 12L12 14Z',clock:'M3 12A9 9 0 1 1 21 12A9 9 0 1 1 3 12M12 6V12L16 14',gate:'M3 4H21V7H3ZM5 8V20M19 8V20M9 7V17L10 19M15 7V17L14 19M5 12H19M5 16H19',rush:'M2 7H10L16 12L10 17H2L8 12ZM14 5L22 12L14 19'}
function icon(k,w=20){return '<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
let dialog=false,drag=null,hover=-1
const pins=[],coords=[]
for(let i=0;i<13;i++){
 let el=document.createElement('div')
 el.innerHTML=i<11?'<b></b><span></span>':''
 $('markers').appendChild(el);pins.push(el)
}
function project(x,y,z){
 const v=new T.Vector3(x,y,z).project(cam)
 return [(1+v.x)*W/2,(1-v.y)*H/2,v.z]
}
function place(el,x,y,z,dy=0){
 const pos=project(x,y,z)
 el.hidden=pos[2]>1||pos[2]<-1||pos[0]<-10||pos[0]>W+10||pos[1]<-10||pos[1]>H+10
 el.style.transform='translate('+Math.round(pos[0])+'px,'+Math.round(pos[1]+dy)+'px) translate(-50%,-50%)'
 return pos
}
function change(el,v){if(el.textContent!==String(v))el.textContent=v}
function eta(x){
 const b=G.ship
 return Math.max(0,Math.ceil((x-b.x)/G.speed+(b.x<0&&x>0?Math.max(0,G.gate-Math.max(0,-.95-b.x)/G.speed):0)))
}
function updateMarkers(){
 for(let i=9;i<11;i++)if(!G.nodes[i]){pins[i].hidden=true;coords[i]=null}
 const b=G.ship
 for(let p of G.nodes){
  const el=pins[p.id],is=p.id===SHIP
  if(p.off||p.fired){el.hidden=true;coords[p.id]=null;continue}
  el.className='pin tm'+p.team+(is?' ship':'')+(G.selected.includes(p.id)?' sel':'')+(hover===p.id?' hover':'')
  if(G.aim&&!is)el.className+=validStrike(p)?' eligible':' dim'
  if(G.selected.includes(SHIP)&&!is)el.className+=inReach(p)&&!(p.wave&&p.team===1)?' eligible':' dim'
  if(is)el.dataset.side=p.team===1?'友':'敌'
  if(G.selected.includes(p.id))el.dataset.send='派 '+troops(p)+' 人'
  if(!p.wave){change(el.firstChild,Math.floor(p.n));change(el.lastChild,p.name)}
  if(p.wave){
   el.className+=' post'
   change(el.firstChild,Math.floor(p.n))
   change(el.lastChild,p.name+' · '+(p.to===SHIP?'援船':'援港')+p.wave+' · '+eta(p.x)+'s')
  }
  const y=p.wave?1.8:(is?2.75:p.lv===2?3.26:2.81)*(G.level===1?1.18:1)
  const scale=Math.min(W/1600,window.innerHeight/900)
  const dy=scale*(is?-45:p.wave?-7:G.level===1?-14:-32)
  const pos=place(el,p.x,y,p.z,dy)
  const headroom=Math.max(22,Math.min(W*.625/100,window.innerHeight*.0132)*(G.selected.includes(p.id)?6.8:3))
  if(!el.hidden&&pos[1]+dy<headroom)el.style.transform='translate('+pos[0]+'px,'+headroom+'px) translate(-50%,-50%)'
  coords[p.id]=[pos[0],Math.max(headroom,pos[1]+dy),...project(p.x,.4,p.z),!el.hidden]
 }
 const g=pins[11];g.className='tiny tm0'+(G.gate>0?' closed':'')
 change(g,G.gate>0?'闭闸 '+G.gate.toFixed(1)+' 秒':G.used?'河闸已用':G.arrived?'已抵港':'河闸 · F 落闸')
 place(g,0,.65,river(0)+2.7,Math.min(38,W*.024))
 if(G.level===1)g.hidden=true
 const r=pins[12];r.className='tiny tm2';change(r,G.blocked>0&&G.gate>0?'追艇 · '+Math.ceil(4-G.blocked)+' 秒后撤退':'敌方追艇 16')
 if(G.patrol===null||G.patrol<-19.8||b.x-G.patrol<3.5&&!(G.blocked&&G.gate>0))r.hidden=true
 else place(r,G.patrol,.15,river(G.patrol)+1.1,6)
}
const ink=$('arrows').getContext('2d')
function lines(){
 if(!G.map)return
 if($('arrows').width!==Math.round(W)||$('arrows').height!==Math.round(H)){$('arrows').width=Math.round(W);$('arrows').height=Math.round(H)}
 ink.clearRect(0,0,W,H)
 const here=project(G.actor.x,1.6,G.actor.z)
 mapArrow(ink,here[0],here[1],G.actor.face,Math.max(11,W*.011))
 function arrow(x,y,u,v,c,thin=false){
  let d=Math.hypot(u-x,v-y);if(d<10)return
  ink.save();ink.translate(x,y);ink.rotate(Math.atan2(v-y,u-x));ink.lineCap='round'
  ink.shadowColor='#11212caa';ink.shadowBlur=3;ink.lineWidth=thin?2:3.5;ink.strokeStyle=c;ink.fillStyle=c
  ink.setLineDash(thin?[4,5]:drag?.moved?[8,4]:[]);ink.beginPath();ink.moveTo(0,0);ink.lineTo(d-8,0);ink.stroke()
  ink.beginPath();ink.moveTo(d,0);ink.lineTo(d-11,-5);ink.lineTo(d-11,5);ink.fill();ink.restore()
 }
 drawOrders()
 if(G.level===1&&!drag?.moved){
  const seq=lessonPlan().path
  for(let k=1;k<seq.length;k++){
   const p=coords[seq[k-1]],q=coords[seq[k]]
   if(!p||!q)continue
   if(seq[k]===SHIP&&Math.abs(p[2]-q[2])<W*.11){
    const lift=Math.min(110,W*.082),a=p[2]+lift*.45,b=p[3],x=q[2]+lift*.52,y=q[3]
    const m=Math.max(a,x)+lift*.87
    ink.save();ink.lineCap='round';ink.shadowBlur=4;ink.shadowColor='#332000'
    ink.strokeStyle='#ffe37a';ink.lineWidth=4;ink.beginPath();ink.moveTo(a,b)
    ink.bezierCurveTo(m,b,m,y,x,y);ink.stroke()
    ink.fillStyle='#ffe37a';ink.beginPath();ink.moveTo(x-6,y);ink.lineTo(x+10,y-8);ink.lineTo(x+10,y+8);ink.fill()
    const t=performance.now()%1600/1600,u=1-t
    ink.fillStyle='#fff';ink.beginPath();ink.arc(a*u**3+3*m*u*t+x*t**3,b*u*u*(1+2*t)+y*t*t*(1+2*u),5,0,2*Math.PI);ink.fill()
    ink.restore();continue
   }
   const dx=q[2]-p[2],dy=q[3]-p[3],d=Math.hypot(dx,dy)||1
   const start=Math.min(.23,47/d),end=1-Math.min(.24,39/d)
   arrow(p[2]+dx*start,p[3]+dy*start,p[2]+dx*end,p[3]+dy*end,'#fff1aa')
   let t=start+(end-start)*(performance.now()%1600)/1600
   ink.beginPath();ink.arc(p[2]+dx*t,p[3]+dy*t,5,0,Math.PI*2);ink.fillStyle='#fff';ink.fill()
  }
 }
 for(let a of G.armies){
  let t=G.nodes[a.to],p=project(a.x,.34,a.z),q=project(t.x,.4,t.z)
  if(Math.max(Math.abs(p[2]),Math.abs(q[2]))<=1)arrow(p[0],p[1],q[0],q[1],tokens[a.team],true)
 }
 if(drag?.moved){
  for(let i of G.selected){
   let p=coords[i];if(p?.[5]){const q=coords[hover];arrow(p[2],p[3],q?q[2]:drag.x,q?q[3]:drag.y,'#ffdc73')}
  }
 }
}
function drawOrders(){
 const b=G.ship
 ink.save()
 if(G.selected.includes(SHIP)){
  ink.beginPath()
  for(let i=0;i<=96;i++){
   const angle=i*TWO/96
   const [x,y]=project(b.x+LANDING_RADIUS*Math.cos(angle),.12,b.z+LANDING_RADIUS*Math.sin(angle))
   ink.lineTo(x,y)
  }
  ink.fillStyle='#fce8a51a';ink.fill()
  ink.setLineDash([7,5]);ink.lineWidth=2;ink.strokeStyle='#ffe295';ink.stroke()
 }
 if(G.aim){
  for(const p of G.nodes){
   if(!validStrike(p)||!coords[p.id]?.[5])continue
   const [x,y]=project(p.x,.28,p.z),r=W*(hover===p.id?.039:.031)
   ink.beginPath();ink.ellipse(x,y,r,r*.63,0,0,TWO)
   ink.strokeStyle='#fff4cb';ink.shadowColor='#ff4317';ink.shadowBlur=8;ink.lineWidth=3;ink.stroke()
   ink.fillStyle='#ff672448';ink.fill()
  }
 }
 const fx=G.strike
 if(fx&&G.time-fx.time<1.15){
  const t=(G.time-fx.time)/1.15,p=G.nodes[fx.id]
  const [x,y]=project(p.x,1,p.z),[u,v]=project(fx.x,1,fx.z)
  ink.setLineDash([]);ink.globalAlpha=1-t;ink.shadowColor='#ff622b';ink.shadowBlur=10
  ink.strokeStyle='#ffe6a0';ink.lineWidth=4
  if(t<.22){ink.beginPath();ink.moveTo(u,v);ink.lineTo(x,y);ink.stroke()}
  for(let i=0;i<12;i++){
   const a=i*TWO/12,r=(.018+.055*t)*W
   ink.beginPath();ink.moveTo(x+.6*r*Math.cos(a),y+.6*r*Math.sin(a))
   ink.lineTo(x+r*Math.cos(a),y+r*Math.sin(a));ink.stroke()
  }
  ink.font='bold '+Math.max(19,W*.022)+'px Georgia';ink.textAlign='center'
  ink.fillStyle='#fff6c8';ink.fillText('−'+(fx.before-fx.after),x,y-t*W*.04)
 }
 ink.restore()
}
function switchView(map=!G.map,quiet=false){
 if(menuOpen||dialog||!G.actor||!['ready','play'].includes(G.mode))return
 cancel();clearKeys()
 G.map=map;G.actor.seenMap||=map
 document.body.classList.toggle('field',!map)
 stage.style.cursor=map?'default':'grab'
 change($('follow').firstChild,'返回前线')
 if(!quiet){sound('page');stage.animate([{opacity:.62},{opacity:1}],{duration:200})}
 // Reproject before the next event, even if the next frame is slow.
 if(map){cam=over;over.updateMatrixWorld();updateMarkers()}
}
function mapArrow(ctx,x,y,face,r){
 ctx.save();ctx.translate(x,y);ctx.rotate(face);ctx.beginPath()
 ctx.moveTo(0,-r);ctx.lineTo(r*.72,r*.73);ctx.lineTo(0,r*.43);ctx.lineTo(-r*.72,r*.73);ctx.closePath()
 ctx.fillStyle='#fff7c2';ctx.strokeStyle='#112937';ctx.lineWidth=2.5;ctx.stroke();ctx.fill();ctx.restore()
}
function toggleStrike(){
 if(G.aim){cancel();return}
 if(!canStrike())return
 if(!G.map)switchView(true)
 cancel();G.aim=true;sound('select')
}
function locate(e){
 let rect=stage.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top,id=-1,score=1e4
 for(let i=0;i<G.nodes.length;i++){
  let p=coords[i];if(!p?.[5])continue
  const d=Math.min(Math.hypot((p[0]-x)*.65,p[1]-y),Math.hypot(p[2]-x,p[3]-y),Math.hypot(p[2]-x,(p[3]+p[1])/2-y))
  if((d<clamp(W*.033,22,57)||Math.abs(p[0]-x)<pins[i].offsetWidth/2&&Math.abs(p[1]-y)<pins[i].offsetHeight/2)&&d<score){id=i;score=d}
 }
 return {x,y,id}
}
function cancel(){G.aim=false;drag=null;G.selected=[];hover=-1}
stage.oncontextmenu=e=>{e.preventDefault();cancel()}
stage.onpointerdown=e=>{
 if(!G.map&&!dialog&&!menuOpen){
  stage.setPointerCapture(e.pointerId);orbit={x:e.clientX,y:e.clientY};return
 }
 if(e.button!==0||dialog||menuOpen){cancel();return}
 let p=locate(e)
 stage.setPointerCapture(e.pointerId)
 if(G.aim){drag={aim:true,src:p.id};return}
 if(p.id<0){cancel();return}
 drag={...p,src:p.id,sx:p.x,sy:p.y,old:G.selected.slice(),moved:false}
 if(G.selected.length&&(G.selected.includes(SHIP)||p.id===SHIP))return
 if(source(G.nodes[p.id])&&!G.selected.includes(p.id)){G.selected.push(p.id);sound(G.selected.length===1?'select':'add')}
}
stage.onpointermove=e=>{
 if(!G.map){
  if(orbit&&!dialog&&!menuOpen){turnView(e.clientX-orbit.x,e.clientY-orbit.y);orbit={x:e.clientX,y:e.clientY}}
  return
 }
 const p=locate(e);hover=p.id;stage.style.cursor=G.aim?'crosshair':p.id>=0?'pointer':drag?'crosshair':'default'
 if(!drag||drag.aim)return
 Object.assign(drag,p)
 if(Math.hypot(drag.sx-p.x,drag.sy-p.y)>6)drag.moved=true
 if(drag.moved&&drag.src!==SHIP&&!G.selected.includes(SHIP)&&p.id>=0&&p.id!==SHIP&&source(G.nodes[p.id])&&!G.selected.includes(p.id)){G.selected.push(p.id);sound(G.selected.length===1?'select':'add')}
}
stage.onpointerup=e=>{
 orbit=null
 if(!G.map||!drag||dialog||menuOpen)return
 const {id}=locate(e),d=drag;drag=null;hover=-1
 if(d.aim){
  if(G.aim&&d.src===id&&id>=0){if(!strike(id))sound('notify')}
  else cancel()
  return
 }
 if(id<0){cancel();return}
 if(id===d.src&&!d.moved&&source(G.nodes[id])){
  if(d.old.includes(id))G.selected=G.selected.filter(n=>n!==id)
  else if(d.old.length){G.selected=d.old;command(d.old,id)}
 }else if(G.selected.length)command(G.selected.slice(),id)
 else if(G.nodes[id].wave)note(G.nodes[id].fired?'已完成增援':'从蓝色据点拖到这里，船经过时派出 '+G.nodes[id].wave+' 人驰援'+G.nodes[G.nodes[id].to].name)
 else if(id===SHIP)note('从蓝方据点拖线至金色绞盘船，兵力超过守卫即可占领')
}
stage.onpointercancel=()=>{cancel();clearKeys()}
stage.onpointerleave=()=>{if(!drag)hover=-1}
function lessonPlan(){
 const boat=G.ship.team===1,port=G.nodes[PORT].team===1
 if(boat&&port)return {step:3,title:'等待抵港',tip:'船港均已拿下，绞盘船正加速入港',path:[]}
 const target=boat?PORT:SHIP
 const onWay=G.armies.filter(a=>a.to===target).reduce((s,a)=>s+a.n,0)
 const wait=onWay>G.nodes[target].n
 const path=wait?[]:boat?[0,1,PORT]:[0,SHIP]
 const tip=wait?(boat?'援军正在赶往蓝湾港':'部队正在登船，夺船后再攻港'):boat?'从西境堡拖过南哨，在蓝湾港松开':'从西境堡拖到金色绞盘船上松开'
 return {step:boat?2:1,title:boat?'集结夺港':'拖线截船',tip,path}
}
function hud(){
 const b=G.ship,port=G.nodes[PORT],clock=Math.floor(G.time)
 const pad=x=>String(x).padStart(2,'0')
 change($('clock'),pad(Math.floor(clock/60))+':'+pad(clock%60))
 const label=G.mode==='ready'?(G.level===1?'开始教学':'开始战役'):'暂停战役'
 if($('start').textContent!==label||!$('start').childElementCount){
  const ready=G.mode==='ready'
  $('start').classList.toggle('primary',ready);contents('start',label,ready)
 }
 $('strike').hidden=G.level===1
 $('strike').disabled=!canStrike()
 $('strike').setAttribute('aria-pressed',String(G.aim))
 change($('dInfo'),G.strike?'本局已使用':b.team!==1?'夺船解锁':G.aim?'点击取消':'守军减半 · 1 次')
 if(G.level===1){
  let l=lessonPlan()
  change($('lesson'),l.title);change($('guide'),l.tip)
 }
 function skill(id,sub,active,used,fraction,txt){
  const el=$(id)
  el.disabled=active||used
  el.classList.toggle('active',active);el.classList.toggle('used',used)
  el.style.setProperty('--progress',clamp(fraction,0,1))
  change($(sub),txt)
 }
 skill('gate','gInfo',G.gate>0,!G.gate&&(G.used||G.arrived),G.gate/12,G.gate>0?'闭闸剩余 '+Math.ceil(G.gate)+' 秒':G.used?'本局已使用':G.arrived?'已抵港':'仅 1 次 · 持续 12 秒')
 skill('rush','eInfo',G.boost>0,G.skill>0&&!G.boost,G.boost>0?G.boost/6:G.skill>0?1-G.skill/14:0,G.boost>0?'加速剩余 '+Math.ceil(G.boost)+' 秒':G.skill>0?'冷却剩余 '+Math.ceil(G.skill)+' 秒':'速度翻倍 · 6 秒')
 ratios.forEach((r,i)=>r.classList.toggle('pick',i===G.ratio))
 $('trail').style.width=((b.x+16)/31*100)+'%'
 change($('routeMsg'),G.arrived?'交付倒计时　'+Math.ceil(G.delivery)+' 秒':(b.team===1?'我方控船':'敌方押运')+'　·　约 '+eta(15)+' 秒抵港')
 for(const [id,t] of [['own',b],['port',port]]){
  $(id).classList.toggle('done',t.team===1)
  change($(id).lastChild,t.team===1?'已控':'敌控')
 }
 $('trail').className='tm'+b.team
 const urgent=G.arrived&&G.mode!=='win'
 $('deliver').classList.toggle('urgent',urgent);$('routeMsg').classList.toggle('urgent',urgent)
 change($('deliver'),G.mode==='win'?'交付成功':urgent?'交付剩余 '+Math.ceil(G.delivery)+' 秒':b.team!==1?'截获绞盘船':port.team!==1?'攻占蓝湾港':'等待抵港')
 if(!G.map){fieldHud();return}
 if(G.level===1){
  const step=b.team!==1?(G.armies.some(m=>m.to===SHIP)?4:3):port.team===1||G.armies.some(m=>m.to===PORT)?6:5
  change($('step'),'0'+step+' / 06')
 }
 if(G.level>1&&!G.selected.length&&G.gate>0&&G.blocked>0)change($('gInfo'),'拦截 '+Math.min(4,G.blocked).toFixed(1)+' / 4 秒')
 if(tutorialHold())change($('routeMsg'),b.team===1?'派兵攻港后启航':'等待截船')
 let hint=G.mode==='ready'?'抵港时同时控制船和蓝湾港，无需登船。':b.team!==1?'拖线派兵截获绞盘船，船上兵力必须超过守军':port.team!==1?'已截获绞盘船，向东进攻蓝湾港':'守住船和港口，注意敌方增援'
 if(!G.used&&G.mode==='play'&&b.x>-5&&b.x<0)hint='按 F 远程落闸 · 早拦绞盘船，晚拦追艇'
 if(!G.used&&b.x>=0&&G.patrol!==null&&G.patrol<0)hint='按 F 远程落闸 · 拦住追艇 4 秒可阻止 16 人增援'
 if(G.level===3&&!G.selected.length){
  const post=G.nodes.slice(9).find(p=>!p.fired)
  if(post&&post.team===2&&(eta(post.x)<=14||G.mode==='ready'))hint='抢占'+post.name+' · '+eta(post.x)+' 秒后向'+G.nodes[post.to].name+'派出 '+post.wave+' 人'
 }
 if(G.level===1)hint=G.ship.team===1&&port.team===1?'船港已控 · 等待抵港':G.ship.team===1?'拖线划过多个蓝色据点，合兵攻港':'蓝方是你 · 每次派出一半兵力，超过守军即可占领'
 if(G.arrived)hint=(b.team===1?'立即夺下蓝湾港':'立即夺回绞盘船')+' · 交付还剩 '+Math.ceil(G.delivery)+' 秒'
 if(port.team===1&&b.team!==1&&!G.arrived&&G.level===2)hint='蓝湾港已占领，集中兵力截获绞盘船。'
 if(G.level>1&&b.team===1&&!G.arrived&&hover===SHIP)hint='从绞盘船拖向附近据点即可登陆，至少留 1 人护船'
 if(G.time<G.until)hint=G.notice
 if(G.arrived&&G.mode==='play'&&G.time>=G.until)hint=b.team===1?'立即夺取蓝湾港，同时守住绞盘船。':port.team===1?'立即夺回绞盘船，同时守住蓝湾港。':'尽快夺取绞盘船与蓝湾港。'

 if(G.selected.length){
  const n=G.selected.reduce((s,i)=>s+troops(G.nodes[i]),0)
  hint='已选 '+G.selected.length+' 处　·　派出 '+n+' 人　　'+(hover>=0&&!G.selected.includes(hover)?'松开前往'+G.nodes[hover].name:'拖向目标')+'　/　右键取消'
 }
 if(G.nodes[hover]?.wave&&!G.nodes[hover].fired){
  const p=G.nodes[hover]
  const dest=G.nodes[p.to].name
  const {first,timely,count}=postPreview(p,G.selected)
  if(p.team===1)hint=p.name+'已夺取 · '+eta(p.x)+' 秒后我方 '+p.wave+' 人增援'+dest
  else if(!count)hint='守军 '+p.n+' 人 · '+eta(p.x)+' 秒内抢下'+p.name+'，让 '+p.wave+' 人驰援'+dest
  else hint='最快约 '+first.toFixed(1)+' 秒 · 预计赶到 '+timely+'/'+count+' 人 · '+(timely>p.n?'可夺'+p.name:'需超过 '+p.n+' 名守军')
 }
 if(G.selected.includes(SHIP)){
  const n=troops(b)
  if(!n)hint='当前无法出兵 · 至少留 1 人护船，请增援或提高比例'
  else if(hover>=0&&hover!==SHIP&&!inReach(G.nodes[hover]))hint='超出登陆范围 · 选择船边高亮的据点'
  else if(!G.nodes[hover]?.wave)hint='登陆 '+n+' 人 · 留船 '+(b.n-n)+' 人　选择高亮据点 / 右键取消'
 }
 if(G.aim){
  const p=G.nodes[hover]
  hint=validStrike(p)?'破阵 · '+p.name+' 守军 '+Math.floor(p.n)+' → '+afterStrike(p)+' 人　点击确认 / 右键取消':p?'此处无法破阵 · 请选择至少有 2 人的红方据点　/　Esc 取消':'破阵 · 点击高亮的敌方据点，守军减半　/　Esc 取消'
 }
 $('tip').classList.toggle('focus',G.aim||G.selected.length>0||urgent||G.time<G.until);change($('tip'),hint)
}
let last=0,accum=0
function loop(ts){
 const dt=clamp((ts-last)/1000,0,.25);last=ts
 if(!dialog&&!menuOpen){
  if(G.mode==='win'){
   if(!G.celebrate){
    G.celebrate=ts+1150;clearKeys();cancel();G.map=false
    document.body.classList.add('field');resetCamera()
    for(const sel of ['header','footer','#game'])document.querySelector(sel).inert=true
   }
   G.actor.clock+=dt
   frame3d(G.actor.clock,dt);hud()
   if(ts>=G.celebrate){G.celebrate=0;result()}
   requestAnimationFrame(loop);return
  }
  accum+=dt
  while(accum>=1/60){fixedFrame();accum-=1/60}
  frame3d(G.actor.clock,dt);lines();hud()
  if(G.mode==='loss')result()
 }
 requestAnimationFrame(loop)
}
addEventListener('resize',resize)
buildModels().then(()=>{scenery();bindOrbit();activateField();applyChapter();resize();frame3d(0);hud();$('load').hidden=true;requestAnimationFrame(loop)}).catch(e=>{console.error(e);loadFailure('资源载入失败，请检查文件完整性并重新载入。')})
