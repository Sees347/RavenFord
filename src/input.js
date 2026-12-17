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
for(let i=0;i<11;i++){
 let el=document.createElement('div')
 el.innerHTML=i<9?'<b></b><span></span>':''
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
function updateMarkers(){
 const b=G.ship
 for(let p of G.nodes){
  const el=pins[p.id],is=p.id===SHIP
  el.className='pin tm'+p.team+(is?' ship':'')+(G.selected.includes(p.id)?' sel':'')+(hover===p.id?' hover':'')
  change(el.firstChild,Math.floor(p.n));change(el.lastChild,p.name)
  const y=is?2.75:p.lv===2?3.26:2.81
  const pos=place(el,p.x,y,p.z,-8)
  if(!el.hidden&&pos[1]<30)el.style.transform='translate('+pos[0]+'px,25px) translate(-50%,-50%)'
  if(follow&&!is&&dist(p,G.ship)>11.5)el.hidden=true
  coords[p.id]=[pos[0],Math.max(25,pos[1]-8),...project(p.x,.4,p.z),!el.hidden]
 }
 const g=pins[9];g.className='tiny tm0'
 change(g,G.gate>0?'闭闸 '+Math.ceil(G.gate)+'s':G.used?'已开闸':'河闸 · F')
 place(g,0,.65,river(0)+2.7,6)
 if(follow&&Math.abs(G.ship.x)>10)g.hidden=true
 const r=pins[10];r.className='tiny tm2';change(r,G.blocked>0&&G.gate>0?'撤退 '+Math.ceil(4-G.blocked)+'s':'追艇 16')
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
 for(let i=0;i<9;i++){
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
 if(p.id!==SHIP&&G.nodes[p.id].team===1&&!G.selected.includes(p.id))G.selected.push(p.id)
}
stage.onpointermove=e=>{
 const p=locate(e);hover=p.id;stage.style.cursor=p.id>=0?'pointer':drag?'crosshair':'default'
 if(!drag)return
 Object.assign(drag,p)
 if(Math.hypot(drag.sx-p.x,drag.sy-p.y)>6)drag.moved=true
 if(drag.moved&&p.id>=0&&p.id!==SHIP&&G.nodes[p.id].team===1&&!G.selected.includes(p.id))G.selected.push(p.id)
}
stage.onpointerup=e=>{
 if(!drag||dialog)return
 const {id}=locate(e),d=drag;drag=null;hover=-1
 if(id<0){cancel();return}
 if(id===d.src&&!d.moved&&G.nodes[id].team===1&&id!==SHIP){
  if(d.old.includes(id))G.selected=G.selected.filter(n=>n!==id)
  else if(d.old.length){G.selected=d.old;command(d.old,id)}
  else sound('select')
 }else if(G.selected.length)command(G.selected.slice(),id)
 else if(id===SHIP)note('从蓝方据点拖线至金色绞盘船，兵力超过守卫即可占领')
}
stage.onpointercancel=cancel
function setFollow(v){cancel();follow=v;change($('follow'),v?'返回俯视　C':'跟船视角　C');$('follow').classList.toggle('on',v)}
stage.onpointerleave=()=>{if(!drag)hover=-1}
function audioToggle(){muted=!muted;music.muted=muted;$('audio').innerHTML=icon(muted?'silent':'sound',18);if(!muted)startMusic()}
function show(title,txt,main,alt='重新开始'){
 cancel();dialog=true;music.pause();$('shade').hidden=false;change($('title'),title);$('detail').innerHTML=txt;change($('ok'),main);change($('again'),alt)
}
function close(){dialog=false;$('shade').hidden=true;if(G.mode==='play')startMusic()}
function reset(){accum=0;music.pause();music.currentTime=0;G=initialize();setFollow(false);close();shutter.position.y=.13}
function pause(){
 if(dialog){if(G.mode==='ready'||G.mode==='play')close();return}
 show('战局暂停','河闸只能使用一次。早落闸可以截停绞盘船，等船通过再落闸，挡住追艇 4 秒可迫使其撤退。<br><br>按 <b>Q</b> 切换比例，<b>E</b> 全军急行，<b>F</b> 落闸，<b>C</b> 切换镜头。','继续')
}
function help(){
 show('夺械与护送','<b>蓝方是你，红方是敌军。</b> 从蓝方据点拖向目标，途中划过其他蓝方据点可一同出兵。也能点选起点、再点目标。右键取消。<br><br><b>先夺船，也可以先夺港。</b> 攻方兵力超过守军即可占领。友军抵达时增援。大堡每秒招兵 1.5 人，小哨每秒 0.75 人，跨河进攻对岸据点会减速。船上不能招兵。<br><br><b>河闸只可落一次，持续 12 秒。</b> 你能拦住绞盘船，也能等它通过后挡住载有 16 人的追艇，连续拦住 4 秒会迫使它撤退。按 E 可让己方部队急行 6 秒。<br><br>船抵达东岸后有 18 秒交付时间。<b>同时控制绞盘船和蓝湾港</b> 即可获胜。','明白了')
}
function result(){
 const win=G.mode==='win'
 show(win?'护送成功':'护送失败',G.why+'。<br><br>首次夺船　<b>'+(G.seized===null?'未夺船':G.seized.toFixed(1)+' 秒')+'</b>　　落闸结果　<b>'+G.gateHit+'</b><br>船只易手　<b>'+G.changes+' 次</b>　　　 战局用时　<b>'+G.time.toFixed(1)+' 秒</b><br><br>'+(win?'再次挑战时，试试改变夺港和夺船的顺序。':G.nodes[PORT].team!==1?'试试先占领石桥镇，用它给蓝湾港持续施压。':'留出一队援兵，等追艇登船后夺回绞盘船。'),'再战一局','返回布阵')
}
$('audio').onclick=audioToggle;$('help').onclick=help;$('pause').onclick=pause;$('reset').onclick=reset
$('follow').onclick=()=>setFollow(!follow)
$('gate').onclick=gate;$('rush').onclick=charge
const ratios=[...$('ratio').querySelectorAll('button')]
ratios.forEach((b,i)=>b.onclick=()=>{G.ratio=i;sound('select')})
$('start').onclick=()=>G.mode==='ready'?start():pause()
$('again').onclick=reset
$('ok').onclick=()=>{if(['win','loss'].includes(G.mode)){reset();start()}else close()}
document.addEventListener('keydown',e=>{
 if(e.repeat)return
 if(e.code==='Space'||e.code==='Enter')e.preventDefault()
 if(e.code==='KeyM')audioToggle()
 if(e.code==='KeyR'){reset();return}
 if(dialog){if(e.code==='Escape'&&['win','loss'].includes(G.mode))reset();else if(['Space','Enter','Escape'].includes(e.code))$('ok').click();return}
 switch(e.code){
 case 'KeyC':setFollow(!follow);break
 case 'KeyQ':G.ratio=(G.ratio+1)%3;break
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
 change($('start'),G.mode==='ready'?'开始战役':'暂停战役')
 change($('gInfo'),G.gate>0?'闭闸 '+G.gate.toFixed(1)+' 秒':G.used?'已使用':'仅一次 · 12 秒')
 change($('eInfo'),G.boost>0?'急行 '+Math.ceil(G.boost)+' 秒':G.skill>0?'冷却 '+Math.ceil(G.skill)+' 秒':'行军速度 ×2')
 $('gate').classList.toggle('used',G.used&&!G.gate||G.arrived)
 $('rush').classList.toggle('used',G.skill>0&&G.boost<=0)
 ratios.forEach((r,i)=>r.classList.toggle('pick',i===G.ratio))
 $('trail').style.width=((b.x+16)/31*100)+'%'
 change($('routeMsg'),G.arrived?'交付倒计时　'+Math.ceil(G.delivery)+' 秒':(b.team===1?'我方护送':'敌方押运')+'　·　约 '+Math.ceil((15-b.x)/.54+(b.x<0?Math.max(0,G.gate-(-.95-b.x)/.54):0))+' 秒抵港')
 $('own').classList.toggle('done',b.team===1);$('port').classList.toggle('done',port.team===1);$('deliver').classList.toggle('done',G.mode==='win')
 let hint=G.mode==='ready'?'从蓝方据点拖向绞盘船或城镇，沿途划过友军可一同出兵':b.team!==1?'拖线派兵截获绞盘船，船上兵力必须超过守军':port.team!==1?'已截获绞盘船，向东进攻蓝湾港':'守住船和港口，注意敌方增援'
 if(!G.used&&G.mode==='play'&&b.x>-5&&b.x<0)hint='按 F 可截停绞盘船，等它过闸再按可拦追艇'
 if(!G.used&&b.x>=0&&G.patrol!==null&&G.patrol<0)hint='现在按 F 关闭河闸 · 拦住追艇 4 秒可阻止 16 人增援'
 if(G.arrived)hint=(b.team===1?'立即夺下蓝湾港':'立即夺回绞盘船')+' · 交付还剩 '+Math.ceil(G.delivery)+' 秒'
 if(G.time<G.until)hint=G.notice
 if(G.selected.length){
  const n=G.selected.reduce((s,i)=>s+(i===hover&&drag?.moved?0:Math.floor(G.nodes[i].n*squads[G.ratio])),0)
  hint='已选 '+G.selected.length+' 处 · 出兵 '+n+' 人　'+(hover>=0&&!G.selected.includes(hover)?'前往 '+G.nodes[hover].name:'拖到目标松开，右键取消')
 }
 if(follow&&G.time>=G.until&&!G.selected.length&&!G.arrived)hint='跟船视角　·　从岸边拖线增援，按 C 返回全局'
 change($('tip'),hint)
}
let last=0,accum=0
function loop(ts){
 const dt=Math.min(.25,(ts-last)/1000);last=ts
 if(!dialog){
  accum+=dt
  while(accum>=1/60){tick(1/60);accum-=1/60}
  frame3d(ts/1000);lines();hud()
  if(G.mode==='win'||G.mode==='loss')result()
 }
 requestAnimationFrame(loop)
}
addEventListener('resize',resize)
buildModels().then(()=>{scenery();resize();frame3d(0);hud();$('load').hidden=true;requestAnimationFrame(loop)}).catch(e=>{console.error(e);$('load').textContent='资源载入失败，请使用支持 WebGL 2 的浏览器重新打开。'})
