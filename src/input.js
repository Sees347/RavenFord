const icons={castle:'M4 21V4H8V7H10V4H14V7H16V4H20V21ZM10 21V16Q12 12 14 16V21M8 11V12M16 11V12',pause:'M8 5V19M16 5V19',reset:'M4 4V10H10M4 10A8.5 8.5 0 1 1 5 17',help:'M8 8A4 4 0 1 1 14 11Q12 12 12 15M12 18V19',sound:'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19',silent:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15',clock:'M3 12A9 9 0 1 1 21 12A9 9 0 1 1 3 12M12 6V12L16 14',gate:'M3 4H21V7H3ZM5 8V20M19 8V20M9 7V17L10 19M15 7V17L14 19M5 12H19M5 16H19',rush:'M2 7H10L16 12L10 17H2L8 12ZM14 5L22 12L14 19'}
function icon(k,w=20){return '<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon,el.closest('.seal,.logo')?29:18))
const music=new Audio('data:audio/mpeg;base64,'+MUSIC)
music.loop=true;music.volume=.216
let ac,muted=false,dialog=false,drag=null,hover=-1
function startMusic(){
 if(!ac&&window.AudioContext)ac=new AudioContext()
 if(ac?.state==='suspended')ac.resume()
 if(!muted&&G.mode==='play'&&!dialog)music.play().catch(()=>{})
}
function sound(kind){
 if(!ac||muted)return
 const notes=({hit:[113,82],go:[220,330,440],win:[330,440,554,659,880],loss:[220,165,110],join:[392,523],gate:[105,69,52],capture:[392,493,587],send:[196,294]})[kind]||[395]
 notes.forEach((hz,i)=>{
  let o=ac.createOscillator(),gain=ac.createGain(),t=ac.currentTime+i*.096
  o.type=kind==='gate'?'sawtooth':'triangle'
  o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*(hz<130?.42:1.01),t+.26)
  gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.13,t+.012);gain.gain.exponentialRampToValueAtTime(.001,t+.4)
  o.connect(gain);gain.connect(ac.destination);o.start(t);o.stop(t+.43)
 })
}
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
  if(!p.wave){change(el.firstChild,Math.floor(p.n));change(el.lastChild,p.name)}
  if(p.wave){
   el.className+=' post'
   change(el.firstChild,Math.floor(p.n))
   change(el.lastChild,p.name+' · '+(p.to===SHIP?'援船':'援港')+p.wave+' · '+eta(p.x)+'s')
  }
  const y=p.wave?1.8:(is?2.75:p.lv===2?3.26:2.81)*(G.level===1?1.18:1)
  const pos=place(el,p.x,y,p.z,-8)
  if(!el.hidden&&pos[1]<30)el.style.transform='translate('+pos[0]+'px,25px) translate(-50%,-50%)'
  if(follow&&!is&&dist(p,G.ship)>11.5)el.hidden=true
  coords[p.id]=[pos[0],Math.max(25,pos[1]-8),...project(p.x,.4,p.z),!el.hidden]
 }
 const g=pins[11];g.className='tiny tm0'
 change(g,G.gate>0?'闭闸 '+Math.ceil(G.gate)+'s':G.used?'已开闸':'河闸 · F')
 place(g,0,.65,river(0)+2.7,6)
 if(G.level===1||follow&&Math.abs(G.ship.x)>10)g.hidden=true
 const r=pins[12];r.className='tiny tm2';change(r,G.blocked>0&&G.gate>0?'撤退 '+Math.ceil(4-G.blocked)+'s':'追艇 16')
 if(G.patrol===null||G.patrol<-19.8||b.x-G.patrol<3.5&&!(G.blocked&&G.gate>0))r.hidden=true
 else place(r,G.patrol,.15,river(G.patrol)+1.1,6)
}
const ink=$('arrows').getContext('2d')
function lines(){
 if($('arrows').width!==Math.round(W)||$('arrows').height!==Math.round(H)){$('arrows').width=Math.round(W);$('arrows').height=Math.round(H)}
 ink.clearRect(0,0,W,H)
 function arrow(x,y,u,v,c,thin=false){
  let d=Math.hypot(u-x,v-y);if(d<10)return
  ink.save();ink.translate(x,y);ink.rotate(Math.atan2(v-y,u-x));ink.lineCap='round'
  ink.shadowColor='#11212caa';ink.shadowBlur=3;ink.lineWidth=thin?2:3.5;ink.strokeStyle=c;ink.fillStyle=c
  ink.setLineDash(thin?[3,6]:[]);ink.beginPath();ink.moveTo(0,0);ink.lineTo(d-8,0);ink.stroke()
  ink.beginPath();ink.moveTo(d,0);ink.lineTo(d-11,-5);ink.lineTo(d-11,5);ink.fill();ink.restore()
 }
 if(G.level===1&&!follow&&!drag?.moved){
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
   let p=coords[i];if(p[5])arrow(p[2],p[3],drag.x,drag.y,'#ffdc73')
  }
 }
}
function locate(e){
 let rect=stage.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top,id=-1,score=1e4
 for(let i=0;i<G.nodes.length;i++){
  let p=coords[i];if(!p?.[5])continue
  const d=Math.min(Math.hypot((p[0]-x)*.65,p[1]-y),Math.hypot(p[2]-x,p[3]-y),Math.hypot(p[2]-x,(p[3]+p[1])/2-y))
  if(d<clamp(W*.033,22,57)&&d<score){id=i;score=d}
 }
 return {x,y,id}
}
function cancel(){drag=null;G.selected=[];hover=-1}
stage.oncontextmenu=e=>{e.preventDefault();cancel()}
stage.onpointerdown=e=>{
 if(e.button!==0||dialog){cancel();return}
 let p=locate(e)
 stage.setPointerCapture(e.pointerId)
 if(p.id<0){cancel();return}
 drag={...p,src:p.id,sx:p.x,sy:p.y,old:G.selected.slice(),moved:false}
 if(source(G.nodes[p.id])&&!G.selected.includes(p.id))G.selected.push(p.id)
}
stage.onpointermove=e=>{
 const p=locate(e);hover=p.id;stage.style.cursor=p.id>=0?'pointer':drag?'crosshair':'default'
 if(!drag)return
 Object.assign(drag,p)
 if(Math.hypot(drag.sx-p.x,drag.sy-p.y)>6)drag.moved=true
 if(drag.moved&&p.id>=0&&source(G.nodes[p.id])&&!G.selected.includes(p.id))G.selected.push(p.id)
}
stage.onpointerup=e=>{
 if(!drag||dialog)return
 const {id}=locate(e),d=drag;drag=null;hover=-1
 if(id<0){cancel();return}
 if(id===d.src&&!d.moved&&source(G.nodes[id])){
  if(d.old.includes(id))G.selected=G.selected.filter(n=>n!==id)
  else if(d.old.length){G.selected=d.old;command(d.old,id)}
  else sound('select')
 }else if(G.selected.length)command(G.selected.slice(),id)
 else if(G.nodes[id].wave)note(G.nodes[id].fired?'已完成增援':'从蓝色据点拖到这里，船经过时派出 '+G.nodes[id].wave+' 人驰援'+G.nodes[G.nodes[id].to].name)
 else if(id===SHIP)note('从蓝方据点拖线至金色绞盘船，兵力超过守卫即可占领')
}
stage.onpointercancel=cancel
function setFollow(v){cancel();follow=v;change($('follow'),v?'返回俯视　C':'跟船视角　C');$('follow').classList.toggle('on',v)}
stage.onpointerleave=()=>{if(!drag)hover=-1}
function audioToggle(){muted=!muted;music.muted=muted;$('audio').innerHTML=icon(muted?'silent':'sound',18);if(!muted)startMusic()}
function show(title,txt,main,alt='重新开始'){
 cancel();dialog=true;music.pause();$('shade').hidden=false;change($('title'),title);$('detail').innerHTML=txt;change($('ok'),main);change($('again'),alt)
}
function close(){last=performance.now();dialog=false;$('shade').hidden=true;if(G.mode==='play')startMusic()}
const tabs=[...document.querySelectorAll('.chapters button')]
function applyChapter(){
 const easy=G.level===1
 document.body.dataset.chapter=String(G.level)
 tabs.forEach((el,i)=>el.setAttribute('aria-pressed',String(i+1===G.level)))
 $('tactics').hidden=easy;$('coach').hidden=!easy
 change($('mid'),easy?'南哨':'河闸')
}
function reset(level=G.level){
 pending=0;cancel();accum=0;music.pause();music.currentTime=0
 for(const {g,label} of moving.values()){world.remove(g);label.remove()}
 moving.clear()
 G=initialize(level);setFollow(false);close();applyChapter()
 setLandscape();frame3d(0);lines();hud()
}
let pending=0
function choose(level){
 if(level===G.level)return
 if(G.mode==='play'){
  pending=level
  show('切换关卡','切换到第 '+level+' 关「'+chapters[level]+'」会结束当前战局。','切换关卡','留在本关')
 }else reset(level)
}
tabs.forEach((button,i)=>button.onclick=()=>choose(i+1))
function lessonPlan(){
 const boat=G.ship.team===1,port=G.nodes[PORT].team===1
 if(boat&&port)return {step:3,title:'护送入港',tip:'船港均已拿下，绞盘船正加速入港',path:[]}
 const target=boat?PORT:SHIP
 const onWay=G.armies.filter(a=>a.to===target).reduce((s,a)=>s+a.n,0)
 const wait=onWay>G.nodes[target].n
 const path=wait?[]:boat?[0,1,PORT]:[0,SHIP]
 const tip=wait?(boat?'援军正在赶往蓝湾港':'部队正在登船，夺船后再攻港'):boat?'从西境堡拖过南哨，在蓝湾港松开':'从西境堡拖到金色绞盘船上松开'
 return {step:boat?2:1,title:boat?'集结夺港':'拖线截船',tip,path}
}
const campHelp='<b>西渡援船 16 人，东渡援港 24 人。</b> 在绞盘船经过之前拖线打下渡口，援军就会倒向你。拖向渡口可预估有多少人能准时赶到。倒计时归零时按归属发兵一次。守卫不招兵，无法主动调出。迟到的部队会继续赶往对应目标。<br><br>'
function pause(){
 if(dialog){if(G.mode==='ready'||G.mode==='play')close();return}
 show('战局暂停',G.level===1?lessonPlan().tip+'。教学关固定派出一半兵力。':(G.level===3?campHelp:'')+'早落闸可以截停绞盘船，等船通过再落闸，挡住追艇 4 秒可迫使其撤退。<br><br>按 Q 切换比例，E 全军急行，F 落闸，C 切换镜头。','继续')
}
function help(){
 const basic='<b>你是蓝方。</b> 从蓝色据点拖到目标。划过其他蓝方据点可一起出兵，也可依次点击起点和目标。右键取消。兵力超过守军即可占领。<br><br>'
 const rules=G.level===1?'<b>本关固定派出一半兵力。</b> 从西境堡截船，再从西境堡拖过南哨，松手攻港。红方只防守，拿下两个目标后船会加速。':(G.level===3?campHelp:'')+'<b>岸上据点自动招兵，绞盘船不会补兵。</b> 按 Q 切换比例，按 E 急行 6 秒。跨河进攻对岸据点会减速。<br><br><b>按 F 落闸，持续 12 秒，仅一次。</b> 提前落闸可截船，船过闸后落闸可挡住追艇。拦满 4 秒，追艇上的 16 人就会撤离。'
 show('第 '+G.level+' 关 · '+chapters[G.level],basic+rules+'<br><br>抵港后 18 秒内<b>同时控制绞盘船和蓝湾港</b>即可获胜。按 C 切换镜头。','明白了')
}
function result(){
 const win=G.mode==='win',next=win&&G.level<3
 let extra=G.level===1?'出兵次数　<b>'+G.orders+' 次</b>':'落闸结果　<b>'+G.gateHit+'</b>'
 if(G.level===3)extra+='<br>'+G.nodes.slice(9).map(p=>p.name+'　<b>'+(!p.fired?'未触发':p.team===1?'我方增援':'敌方增援')+'</b>').join('　　 ')
 const tip=win?['','下一关开放出兵比例、急行与河闸。红方也会主动争船夺港。','下一关增加两座渡口。船经过时，守方将派出援军。','三关已完成。试试改变夺渡和落闸的顺序。'][G.level]:G.level===1?'先从西境堡拖向绞盘船，再联合南哨夺港。':G.level===3?'西渡先发兵。开局可从南哨进攻西渡，再从西境堡截船。':'先取石桥镇，缩短攻港路线。别忘了给船留兵。'
 show(win?'护送成功':'护送失败',G.why+'。<br><br>首次夺船　<b>'+(G.seized===null?'未夺船':G.seized.toFixed(1)+' 秒')+'</b>　　战局用时　<b>'+G.time.toFixed(1)+' 秒</b><br>'+extra+'<br><br>'+tip,next?'下一关 · '+chapters[G.level+1]:win?'返回第一关':'再战一局',win?'重玩本关':'返回布阵')
}
$('audio').onclick=audioToggle;$('help').onclick=help;$('pause').onclick=pause;$('reset').onclick=()=>reset()
$('follow').onclick=()=>setFollow(!follow)
$('gate').onclick=gate;$('rush').onclick=charge
const ratios=[...$('ratio').querySelectorAll('button')]
ratios.forEach((b,i)=>b.onclick=()=>{G.ratio=i;sound('select')})
$('start').onclick=()=>G.mode==='ready'?start():pause()
$('again').onclick=()=>{if(pending){pending=0;close()}else reset()}
$('ok').onclick=()=>{
 if(pending){const n=pending;pending=0;reset(n)}
 else if(G.mode==='win')reset(G.level%3+1)
 else if(G.mode==='loss')reset()
 else close()
}
document.addEventListener('keydown',e=>{
 if(e.repeat||$('load').hidden===false)return
 if(e.code==='Space'||e.code==='Enter')e.preventDefault()
 if(e.code==='KeyM')audioToggle()
 if(e.code==='KeyR'){reset();return}
 if(dialog){if(e.code==='Escape'&&pending){pending=0;close()}else if(e.code==='Escape'&&['win','loss'].includes(G.mode))reset();else if(['Space','Enter','Escape'].includes(e.code))$('ok').click();return}
 switch(e.code){
 case 'KeyC':setFollow(!follow);break
 case 'KeyQ':if(G.level!==1)G.ratio=(G.ratio+1)%3;break
 case 'KeyF':gate();break
 case 'KeyE':charge();break
 case 'Escape':G.selected.length?cancel():pause();break
 case 'KeyP':pause();break
 case 'Space':case 'Enter':$('start').click();break
 }
})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G.mode==='play'&&!dialog)pause()})
function hud(){
 const b=G.ship,port=G.nodes[PORT],clock=Math.floor(G.time)
 const pad=x=>String(x).padStart(2,'0')
 change($('clock'),pad(Math.floor(clock/60))+':'+pad(clock%60))
 change($('start'),G.mode==='ready'?(G.level===1?'开始教学':'开始战役'):'暂停战役')
 if(G.level===1){
  let l=lessonPlan()
  change($('step'),'0'+l.step+' / 03');change($('lesson'),l.title);change($('guide'),l.tip)
 }
 change($('gInfo'),G.gate>0?'闭闸 '+G.gate.toFixed(1)+' 秒':G.used?'已使用':'仅一次 · 12 秒')
 change($('eInfo'),G.boost>0?'急行 '+Math.ceil(G.boost)+' 秒':G.skill>0?'冷却 '+Math.ceil(G.skill)+' 秒':'行军速度 ×2')
 $('gate').classList.toggle('used',G.used&&!G.gate||G.arrived)
 $('rush').classList.toggle('used',G.skill>0&&G.boost<=0)
 ratios.forEach((r,i)=>r.classList.toggle('pick',i===G.ratio))
 $('trail').style.width=((b.x+16)/31*100)+'%'
 change($('routeMsg'),G.arrived?'交付倒计时　'+Math.ceil(G.delivery)+' 秒':(b.team===1?'我方护送':'敌方押运')+'　·　约 '+eta(15)+' 秒抵港')
 $('own').classList.toggle('done',b.team===1);$('port').classList.toggle('done',port.team===1);$('deliver').classList.toggle('done',G.mode==='win')
 let hint=G.mode==='ready'?'从蓝方据点拖向绞盘船或城镇，沿途划过友军可一同出兵':b.team!==1?'拖线派兵截获绞盘船，船上兵力必须超过守军':port.team!==1?'已截获绞盘船，向东进攻蓝湾港':'守住船和港口，注意敌方增援'
 if(!G.used&&G.mode==='play'&&b.x>-5&&b.x<0)hint='按 F 可截停绞盘船，等它过闸再按可拦追艇'
 if(!G.used&&b.x>=0&&G.patrol!==null&&G.patrol<0)hint='现在按 F 关闭河闸 · 拦住追艇 4 秒可阻止 16 人增援'
 if(G.level===3&&!G.selected.length){
  const post=G.nodes.slice(9).find(p=>!p.fired)
  if(post&&post.team===2&&(eta(post.x)<=14||G.mode==='ready'))hint='抢占'+post.name+' · '+eta(post.x)+' 秒后向'+G.nodes[post.to].name+'派出 '+post.wave+' 人'
 }
 if(G.level===1)hint=G.ship.team===1&&port.team===1?'护送中 · 按 C 可切换跟船视角':G.ship.team===1?'拖线划过多个蓝色据点，合兵攻港':'蓝方是你 · 每次派出一半兵力，超过守军即可占领'
 if(G.arrived)hint=(b.team===1?'立即夺下蓝湾港':'立即夺回绞盘船')+' · 交付还剩 '+Math.ceil(G.delivery)+' 秒'
 if(G.time<G.until)hint=G.notice
 if(G.selected.length){
  const n=G.selected.reduce((s,i)=>s+(i===hover&&drag?.moved?0:Math.floor(G.nodes[i].n*squads[G.ratio])),0)
  hint='已选 '+G.selected.length+' 处 · 出兵 '+n+' 人　'+(hover>=0&&!G.selected.includes(hover)?'前往 '+G.nodes[hover].name:'拖到目标松开，右键取消')
 }
 if(G.nodes[hover]?.wave&&!G.nodes[hover].fired){
  const p=G.nodes[hover]
  const dest=G.nodes[p.to].name
  const {first,timely,count}=postPreview(p,G.selected)
  if(p.team===1)hint=p.name+'已夺取 · '+eta(p.x)+' 秒后我方 '+p.wave+' 人增援'+dest
  else if(!count)hint='守军 '+p.n+' 人 · '+eta(p.x)+' 秒内抢下'+p.name+'，让 '+p.wave+' 人驰援'+dest
  else hint='最快约 '+first.toFixed(1)+' 秒 · 预计赶到 '+timely+'/'+count+' 人 · '+(timely>p.n?'可夺'+p.name:'需超过 '+p.n+' 名守军')
 }
 if(follow&&G.time>=G.until&&!G.selected.length&&!G.arrived&&!G.nodes[hover]?.wave)hint='跟船视角　·　从岸边拖线增援，按 C 返回全局'
 change($('tip'),hint)
}
let last=0,accum=0
function loop(ts){
 const dt=clamp((ts-last)/1000,0,.25);last=ts
 if(!dialog){
  accum+=dt
  while(accum>=1/60){tick(1/60);accum-=1/60}
  frame3d(ts/1000);lines();hud()
  if(G.mode==='win'||G.mode==='loss')result()
 }
 requestAnimationFrame(loop)
}
addEventListener('resize',resize)
buildModels().then(()=>{scenery();applyChapter();resize();frame3d(0);hud();$('load').hidden=true;requestAnimationFrame(loop)}).catch(e=>{console.error(e);$('load').textContent='资源载入失败，请使用支持 WebGL 2 的浏览器重新打开。'})
