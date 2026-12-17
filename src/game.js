// Distances are in the existing map's x/z units, times in seconds.
const FIELD=Object.freeze({
 walk:1.85,run:3.55,accel:12,turn:13,radius:.17,edgeX:18.15,edgeZ:8.65,
 lens:58,pitch:.275,distance:2.85,near:1.72,far:5.4,
 board:4.45,lock:1.68,reach:2.42,orders:4.6,guard:6,assist:3,
 deckX:1.44,deckZ:.78,deckY:.65,step:1/60,particles:72,
 shadow:1536,renderScale:1.25
})
function newOfficer(){
 return {x:-17.46,z:3.79,face:.93,yaw:.93,pitch:FIELD.pitch,zoom:FIELD.distance,
 vx:0,vz:0,speed:0,phase:0,move:0,clock:0,deck:false,lx:0,lz:0,guard:FIELD.guard,
 spent:0,assisted:0,action:'',until:0,transfer:null,walked:0,looked:false,seenMap:false,boarded:false,
 state:'Idle',bank:1,steps:0,posted:false}
}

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
  if(G.actor){orderPose('Command');if(id===PORT)G.actor.posted=true}
  note(total+' 人'+(id===SHIP?(target.team===1?' 登船护送':' 前往截船'):(target.team===1?' 增援':' 进军'))+' · '+target.name,'send',1.25)
 }
}
function arrive(p,a){
 // A late detachment keeps marching to the same objective, but cannot flip the wave.
 if(p.fired||p.wave&&p.team===a.team){launch(p,G.nodes[p.to],a.team,a.n);if(a.team===1)note('部队继续前往'+G.nodes[p.to].name);return}
 if(p.team===a.team){p.n+=a.n;if(a.team===1)sound('join');return}
 const count=G.actor?fieldSupport(p,a.team,a.n):a.n
 if(!count)return
 if(G.actor&&typeof flashAt==='function')flashAt(p,a.team)
 p.n-=count
 if(p.n>=0){sound('hit');return}
 const old=p.team
 p.team=a.team;p.n=Math.max(1,Math.round(-p.n))
 G.selected=G.selected.filter(i=>i!==p.id)
 if(p===G.ship){
  G.changes++
  if(p.team===1){
   G.seized??=G.time
   note(G.level===1?'已夺船 · 返回前线按 F 登船':'已夺船 · 从船拖线登陆，按 G 破阵','seize')
  }else if(G.actor?.deck)leave(true)
  else {G.aim=false;note('绞盘船被夺回，立即派兵夺回控制权','loss')}
 }else if(p.wave){G.captured++;note('拿下'+p.name+'！船经过时 '+p.wave+' 人将驰援'+G.nodes[p.to].name,'capture')}
 else if(a.team===1){G.captured++;note('占领 · '+p.name,'capture')}
 else if(old===1)note(p.name+' 已失守','loss')
}
function gate(){
 if((G.actor&&!atLock())||G.level===1||G.used||G.arrived||!['ready','play'].includes(G.mode))return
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
  let nx=G.actor&&tutorialHold()?b.x:b.x+dt*G.speed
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
   if(!G.actor||G.time>=G.until||!G.notice.includes('撤回岸上')&&!G.notice.includes('亲自守备'))note(b.team===1?'追艇抵达 · 护卫折损 16 人':'红方追艇登船 · 尽快夺船','hit')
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

const T=THREE,$=id=>document.getElementById(id),PI=Math.PI,TWO=2*PI
const stage=$('board')
if(!stage.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'})){
 loadFailure('请在支持 WebGL 2 的浏览器中启用硬件加速，然后重新载入。')
 throw new Error('WebGL 2 required')
}
const renderer=new T.WebGLRenderer({canvas:stage,antialias:true,alpha:false,powerPreference:'high-performance'})
renderer.setClearColor(0xadcfc3)
const world=new T.Scene(),over=new T.OrthographicCamera(-24,24,14,-14,.2,140)
let cam=over,W,H,seed=1234567
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const rand=(a,b)=>a+(b-a)*rnd(),pick=a=>a[Math.floor(rnd()*a.length)]
const add=(parent,o,x=0,y=0,z=0)=>{o.position.set(x,y,z);parent.add(o);return o}
const group=(p=world,...xyz)=>add(p,new T.Group(),...xyz)
const std=(color,opts={})=>new T.MeshStandardMaterial({color,roughness:.94,...opts})
const flat=(color,opts={})=>new T.MeshBasicMaterial({color,...opts})
const mesh=(p,g,m,...xyz)=>add(p,new T.Mesh(g,m),...xyz)
const block=new T.BoxGeometry(1,1,1),needle=new T.ConeGeometry(1,1,7),pebble=new T.IcosahedronGeometry(1,0)
function box(p,m,x,y,z,w,h,d){let a=mesh(p,block,m,x,y,z);a.scale.set(w,h,d);return a}
function ground(x,z){
 const edge=Math.abs(z-river(x))-width(x)
 return -.27+clamp((edge+.08)*1.6,0,1)*.65+clamp((edge-.7)*.4,0,1)*(.085*Math.sin(x*1.3-z)+.09*Math.sin(z*1.6+.1*x))
}
function width(x){return 1.72+.14*Math.cos(x*.44)+.19*Math.sin(x*.9)}
const maps={},paints=['#efe2ba','#178bd4','#bb382b'],tokens=['#e5dbbf','#56c5ff','#ff6555']
function buildModels(){
 const raw=Uint8Array.from(atob(ASSET),s=>s.charCodeAt(0)),dv=new DataView(raw.buffer),n=dv.getUint32(12,true)
 const gl=JSON.parse(new TextDecoder().decode(raw.subarray(20,20+n))),offset=28+n
 function arr(id){
  const a=gl.accessors[id],v=gl.bufferViews[a.bufferView],ty={5123:Uint16Array,5125:Uint32Array,5126:Float32Array,5121:Uint8Array}[a.componentType]
  return new ty(raw.buffer,offset+(v.byteOffset||0)+(a.byteOffset||0),a.count*({VEC2:2,VEC3:3,SCALAR:1}[a.type]))
 }
 const images=gl.images.map(im=>{
  const v=gl.bufferViews[im.bufferView],start=offset+v.byteOffset
  const img=new Image();img.src=URL.createObjectURL(new Blob([raw.subarray(start,start+v.byteLength)],{type:im.mimeType}))
  return img.decode().then(()=>{URL.revokeObjectURL(img.src);let m=new T.Texture(img);m.flipY=false;m.colorSpace=T.SRGBColorSpace;m.wrapT=m.wrapS=T.RepeatWrapping;m.needsUpdate=true;return m})
 })
 return Promise.all(images).then(tex=>{
  const mats=gl.materials.map(m=>{
   let r=m.pbrMetallicRoughness||{},t=std(new T.Color(...(r.baseColorFactor||[1,1,1]).slice(0,3)),{side:T.DoubleSide})
   t.name=m.name; if(r.baseColorTexture)t.map=tex[gl.textures[r.baseColorTexture.index].source]
   if(m.emissiveFactor)t.emissive.setRGB(...m.emissiveFactor)
   return t
  })
  for(let node of gl.nodes){
   const g=maps[node.name]=new T.Group()
   for(let p of gl.meshes[node.mesh].primitives){
    let geo=new T.BufferGeometry()
    for(let [key,prop,k] of [['POSITION','position',3],['NORMAL','normal',3],['TEXCOORD_0','uv',2]]){
     let a=p.attributes[key];if(a!==undefined)geo.setAttribute(prop,new T.BufferAttribute(arr(a),k))
    }
    geo.setIndex(new T.BufferAttribute(arr(p.indices),1))
    if(!geo.attributes.normal)geo.computeVertexNormals()
    mesh(g,geo,mats[p.material])
   }
  }
 })
}
function model(key,p,x,y,z,s=1,r=0){const o=add(p,maps[key].clone(),x,y,z);o.scale.setScalar(s);o.rotation.y=r
 if(key.startsWith('Flag'))o.userData.banner=true
 if(key==='Brazier'){
  const flame=mesh(o,needle,flameMat,0,2.66,0);flame.scale.set(.38,.86,.38);flame.userData.fire=true
 }
 return o}
const sun=add(world,new T.DirectionalLight(0xffefd2,2.35),-13,23,10)
world.add(new T.HemisphereLight(0xfff6de,0xb3b4bc,1.48))
const waterMat=flat(0xffffff)
let treeBatch=[],rockBatch=[],stemBatch=[],waveBatch=[],tileBatch=[]
const tmp=new T.Object3D()
function instances(g,list,mat=std(0xffffff,{flatShading:true})){
 if(!list.length)return
 let o=new T.InstancedMesh(g,mat,list.length)
 list.forEach(([x,y,z,w,h,d,t,c,rx=0,rz=0],i)=>{
  tmp.position.set(x,y,z);tmp.rotation.set(rx,t,rz);tmp.scale.set(w,h,d);tmp.updateMatrix()
  o.setMatrixAt(i,tmp.matrix);o.setColorAt(i,new T.Color(c))
 })
 world.add(o);return o
}
function surface(terrain,easy){
 seed=1234567
 treeBatch=[];rockBatch=[];stemBatch=[];waveBatch=[]
 const layout=starts.map(a=>a.slice())
 if(easy){layout[1][1]=0;layout[1][2]=5.8}
 const sites=layout.slice(0,8).filter((_,i)=>!easy||[0,1,3].includes(i))
 const cv=document.createElement('canvas');cv.width=3072;cv.height=2048
 const ctx=cv.getContext('2d');ctx.scale(48,48);ctx.translate(32,64/3)
 function el(x,z,w,d,c,ang=0){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,z,w,d,ang,0,TWO);ctx.fill()}
 function line(points,color,w,d=[]){
  ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=w;ctx.setLineDash(d);ctx.lineJoin=ctx.lineCap='round';for(let [x,z] of points)ctx.lineTo(x,z);ctx.stroke();ctx.setLineDash([])
 }
 function shadow(x,z,w,h){el(x+w*.29,z-h*.29,w,h,'#112b223b',-.25);el(x,z,w*.75,h*.7,'#112b2231')}
 ctx.fillStyle='#92aa69';ctx.fillRect(-34,-23,68,46)
 for(let i=0;i<5500;i++)el(rand(-32,32),rand(-20,20),rand(.3,2.4),rand(.24,1.36),pick(['#f2cb6115','#135e5220','#ffffbb11','#468d4e15']),rand(-.8,.8))
 for(let i=0;i<125;i++){
  let x=rand(-24,24),z=pick([-1,1])*rand(4,13)
  if(sites.some(a=>Math.hypot(x-a[1],z-a[2])<2.6))continue
  ctx.save();ctx.translate(x,z);ctx.rotate(rand(-.45,.45))
  let w=rand(.9,2.6),h=rand(.6,1.4)
  ctx.fillStyle=pick(['#c5aa54','#c4b662','#81914e','#acba6b','#dbb762']);ctx.fillRect(0,0,w,h)
  for(let t=0;t<h;t+=.12)line([[0,t],[w,t]],'#57341733',.045)
  ctx.restore()
 }
 function path(a,b){
  let A=layout[a],B=layout[b],pts=[]
  for(let i=0;i<=28;i++){let t=i/28;pts.push([A[1]*(1-t)+B[1]*t+.23*Math.sin(t*7),A[2]*(1-t)+B[2]*t+.28*Math.sin(9*t)])}
  line(pts,'#6c613b66',1.17);line(pts,'#ddc18c',1.07);line(pts,'#f2d298',.8);line(pts,'#97754777',.05,[.05,.18])
 }
 if(easy){path(0,1);path(1,3)}else{
 for(let k of [0,1,2,4,5,6])path(k,k+1)
 for(let k of [0,1,2,3])path(k,k+4)
 }
 for(let [name,x,z,team,num,lv] of sites){
  let r=lv===2?2.25:1.92
  el(x,z,r,r*.94,'#7d713e');el(x,z,r-.09,r*.94-.09,'#c9ae76')
  el(x,z,r-.29,r*.94-.29,'#c2ac7b');shadow(x+.08,z,r*.78,r*.62)
 }
 for(let i=0;i<55000;i++)el(rand(-29,29),rand(-17,17),rand(.014,.08),rand(.015,.04),pick(['#fff7b13d','#243c3b33','#ffe9b757']))
 for(let [off,col] of [[.8,'#a18f5455'],[.57,'#d2b574'],[.32,'#efd69e'],[.13,'#f3ebbd'],[0,'#7fc8b6'],[-.15,'#52afac'],[-.36,'#3399a9'],[-.77,'#24849a'],[-1.26,'#247993']]){
  ctx.fillStyle=col;ctx.beginPath()
  for(let side of [1,-1])for(let i=-640;i<=640;i++){
   let x=i*.05*side;ctx.lineTo(x,river(x)+side*(width(x)+off+rand(-.075,.075)))
  }
  ctx.fill()
 }
 for(let i=0;i<3000;i++){
  let x=rand(-27,27),z=river(x)+rand(-1,1)*width(x)
  el(x,z,rand(.04,.28),.014,'#c7f5e532')
 }
 for(let i=0;i<105;i++){
  let x=rand(-25,25),z=river(x)+pick([-1,1])*rand(1.93,2.48),s=rand(.1,.4)
  if(Math.abs(x)<1.7||s>.22)continue
  rockBatch.push([x,.22,z,s,s*.9,s*.9,rnd()*5,pick([0xb2a993,0x909487,0x737f76])]);shadow(x,z,s,s)
 }
 for(let i=0;i<72;i++){
  let x=rand(-29,29),z=pick([-1,1])*rand(12.2,16.2)
  const s=rand(1,3.5)
  rockBatch.push([x,.04,z,s,rand(1,3.3),s*.83,rnd()*4,pick([0x7e8676,0x858975,0x656d61,0x778278])])
  shadow(x,z,s,s)
 }
 for(let i=0;i<165;i++){
  let xx=rand(-27,27),zz=rand(-16,16)
  for(let j=0;j<9;j++){
   let x=xx+rand(-1.5,1.5),z=zz+rand(-1.5,1.5)
   if(Math.abs(z-river(x))<width(x)+.85||Math.abs(x)<1.9&&Math.abs(z)<4.7||sites.some(s=>Math.hypot(x-s[1],z-s[2])<(s[5]===2?2.7:2.35)))continue
   if(Math.abs(z)<9.45&&Math.abs(x)<19.55)continue
   if(!easy&&Math.min(Math.hypot(x+10,z-river(-10)-3.34),Math.hypot(x-10,z-river(10)+3.34))<1.6)continue
   let h=rand(.6,1.65)*(Math.abs(z)>9?1.38:1),y=ground(x,z),r=h*rand(.21,.36)
   let col=pick([0x265f45,0x316c48,0x458349,0x306446,0x336d51,0x719442,0x57863b,0x396d41,0xb78a36])
   stemBatch.push([x,y+h*.21,z,.095,h*.48,.095,0,0x65442e])
   if(rnd()<.77){
    treeBatch.push([x,y+h*.52,z,r,h*.74,r,rnd()*5,col],[x,y+h*.82,z,r*.75,h*.67,r*.75,rnd()*4,col])
   }else rockBatch.push([x,y+h*.61,z,r*1.35,h*.41,r*1.45,rnd()*3,col])
   shadow(x,z,r*1.6,r*1.35)
  }
 }
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 let geo=new T.PlaneGeometry(64,128/3,224,152);geo.rotateX(-PI/2)
 for(let i=0;i<geo.attributes.position.count;i++){
  let p=geo.attributes.position,x=p.getX(i),z=p.getZ(i)
  p.setY(i,Math.max(0,ground(x,z)))
 }
 geo.computeVertexNormals()
 mesh(terrain,geo,std(0xffffff,{map:tex}))
 terrain.add(instances(needle,treeBatch),instances(pebble,rockBatch),instances(block,stemBatch))
 for(let i=0;i<250;i++){
  let x=rand(-26,26);waveBatch.push([x,.022,river(x)+rand(-1.35,1.35),rand(.09,.6),.016,.021,0,0xc0f4f2])
 }
 const flow=instances(block,waveBatch,flat(0xffffff,{transparent:true,opacity:.48}))
 terrain.add(flow);return flow
}

const wood=std(0x754526),oak=std(0xbc8754),iron=std(0x383331),cream=std(0xffe7b3),gold=std(0xffb92e),teamMat=paints.map(c=>std(c)),baseM=std(0x65573f)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=2
renderer.shadowMap.autoUpdate=false
sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-27,right:27,top:22,bottom:-22,near:.5,far:80})
sun.shadow.camera.updateProjectionMatrix()
sun.shadow.mapSize.set(FIELD.shadow,FIELD.shadow);sun.shadow.bias=-.00038;sun.shadow.normalBias=.028
function shadows(obj){
 obj.traverse(o=>{if(o.isMesh&&!o.material.isMeshBasicMaterial){o.castShadow=true;o.receiveShadow=true}})
 renderer.shadowMap.needsUpdate=true
}
const towns=[],moving=new Map(),roof=[std(0x866036),std(0x234479),std(0x9a2820)]
let vessel,hunter,shutter,waterFlow,locks,forts
const landscapes=[],posts=[]
function ring(p,r,width,m,y){
 const ob=mesh(p,new T.RingGeometry(r-width,r,64),m,0,y,0)
 ob.rotation.x=-PI/2;return ob
}
function village(p){
 let obj=towns[p.id]
 if(p.off){if(obj)obj.root.visible=false;return}
 if(!obj){
  let root=group(world,p.x,.42,p.z),a=group(root)
  obj={root,a,team:-1};towns[p.id]=obj
  const radius=p.lv===2?2.1:1.76
  obj.edge=ring(root,radius,.13,flat(0xffffff),.13)
  ring(root,radius-.16,.036,flat(0xffedbd),.136)
  obj.mark=ring(root,radius+.14,.11,flat(0xffd05a),.14)
  mesh(root,new T.CylinderGeometry(radius-.18,radius-.06,.3,18),baseM,0,-.12,0)
  mesh(root,new T.CylinderGeometry(radius-.24,radius-.24,.12,18),std(0xc5ad80),0,.04,0)
  a.position.y=.09
 }
 obj.root.visible=true;obj.root.position.set(p.x,.42,p.z)
 obj.root.scale.setScalar(G.level===1?1.18:1)
 if(obj.team===p.team)return
 obj.a.clear();obj.edge.material.color.set(tokens[p.team]);obj.team=p.team
 let g=obj.a,blue=p.team===1,red=p.team===2,flag=blue?'FlagBlue':'FlagRed'
 function tower(x,z,scale){model(blue?'TowerBlue':'TowerRed',g,x,0,z,scale)}
 if(p.id===PORT){
  model('StoneQuay',g,0,-.05,-.76,.27)
  model('TimberPier',g,-.2,-.13,-1.84,.33)
  model('WharfHouse',g,.46,.1,.05,.29,-.32)
  tower(-.86,.06,.161)
  model(flag,g,.86,.1,-.58,.45)
 }else if(p.lv===2&&p.id!==2){
  model('Battlement',g,0,0,.61,.43)
  model('Battlement',g,0,0,-.75,.43)
  model('Battlement',g,-1.25,0,-.1,.27,PI/2)
  model('Battlement',g,1.25,0,-.1,.27,PI/2)
  tower(-1.12,.55,.156);tower(1.12,.55,.156);tower(0,-.47,.231)
  box(g,wood,0,.38,.92,.48,.75,.23);model('Brazier',g,-.55,.04,1.15,.27);model('Brazier',g,.55,.04,1.15,.27)
 }else{
  model('Palisade',g,-.4,0,-.86,.385)
  model('Palisade',g,-1.08,0,-.1,.36,PI/2)
  if(p.id===2||p.id===7){
   model('WharfHouse',g,-.18,.005,.12,p.id===2?.337:.265,.19)
   model('Brazier',g,.82,0,.79,.275)
  }else if(red)model('Lookout',g,0,0,0,.35)
  else if(blue)tower(-.1,.1,.16)
  else {model('Battlement',g,0,0,.47,.359);box(g,wood,.21,.44,-.22,.91,.84,.84);mesh(g,needle,cream,.21,1.07,-.22).scale.set(.84,.7,.84)}
  if(p.team)model(flag,g,.76,0,-.27,.47)
  else box(g,oak,.76,.22,-.27,.46,.44,.44)
 }
 g.traverse(o=>{if(o.material?.name==="Art_ClothDark_blue")o.material=roof[p.team]})
 shadows(obj.root);refreshEffects()
}
function transport(){
 const g=group(),hull=group(g)
 const oakLight=std(0xcb965b)
 for(const [y,r,w,d,m] of [[.23,.38,2.24,1.14,wood],[.43,.085,2.32,1.19,iron],[.51,.095,2.38,1.22,oak]]){
  const o=mesh(hull,new T.CylinderGeometry(1,.88,r,8,1,false,PI/8),m,0,y,0)
  o.scale.set(w,1,d)
 }
 for(let j=-8;j<=8;j++){
  box(hull,j%3===0?oakLight:oak,j*.236,.56,0,.23,.064,Math.min(2.08,2.05-Math.max(0,Math.abs(j)-5)*.26))
 }
 for(let s of [-1,1]){
  for(let j=-4;j<=4;j++)box(hull,wood,j*.408,.67,s*1.02,.063,.33,.081)
  box(hull,gold,0,.81,1.02*s,3.46,.076,.081)
  box(hull,wood,0,.618,1.02*s,3.46,.109,.103)
  box(hull,iron,1.13,.89,s*.37,.13,.65,.115)
  const disk=mesh(hull,new T.CylinderGeometry(.32,.32,.085,12),gold,1.13,1.04,.31*s)
  disk.rotation.x=PI/2
  box(hull,wood,1.13,.65,0,.92,.12,.76)
  box(hull,gold,1.13,1.04,.435*s,.13,.13,.12)
 }
 mesh(hull,new T.CylinderGeometry(.255,.255,.58,14),oakLight,1.13,1.04,0).rotation.x=PI/2
 for(let i=-3;i<=3;i++)mesh(hull,new T.TorusGeometry(.255,.028,5,16),wood,1.13,1.04,.069*i)
 g.userData.mast=box(hull,wood,-1.57,1.46,0,.075,2.18,.075)
 g.userData.flag=box(hull,teamMat[2],-1.98,2.18,0,.84,.5,.036)
 g.userData.braid=box(hull,cream,-1.63,2.18,0,.055,.49,.045)
 g.userData.halo=ring(g,2.52,.047,flat(0xffdf81),.06)
 g.userData.halo.scale.y=.58
 return g
}
function boat(small){
 const g=group(),hull=group(g)
 const mat=small?teamMat[2]:gold
 const body=mesh(hull,new T.CylinderGeometry(1,.78,.5,8,1,false,PI/8),wood,0,.28,0)
 body.scale.set(1.75,1,.83)
 box(hull,oak,0,.52,0,2.44,.15,1.33)
 for(let side of [-1,1]){box(hull,mat,0,.66,.67*side,2.48,.19,.12);box(hull,iron,-.12,.38,.714*side,2.29,.08,.08)}
 box(hull,wood,-.88,1.43,0,.09,1.98,.09)
 const pennant=box(hull,mat,-.48,2.2,0,.83,.46,.06);if(!small)g.userData.flag=pennant
 box(hull,cream,-.5,2.22,.035,.11,.36,.021)
 box(hull,teamMat[2],.23,1.29,0,1.15,1.08,.23).rotation.z=.2
 for(let i of [-1,1])box(hull,flat(0xd0eee0,{transparent:true,opacity:.8}),-1.2,.063,.77*i,1.6,.025,.065).rotation.y=.32*i
 if(small)g.scale.setScalar(.67)
 return g
}
function setLandscape(){
 const easy=G.level===1,id=easy?0:1
 if(!landscapes[id]){
  let g=group()
  landscapes[id]={g,flow:surface(g,easy)}
 }
 landscapes.forEach((l,k)=>l.g.visible=k===id)
 waterFlow=landscapes[id].flow
 forts.visible=locks.visible=!easy
 vessel.scale.setScalar(1)
 posts.forEach(o=>o.root.visible=G.level===3)
 shutter.position.y=.13
 shadows(landscapes[id].g);shadows(forts);shadows(locks)
 posts.forEach(p=>shadows(p.root));refreshEffects()
}
function buildPost(p){
 const root=group(world,p.x,.41,p.z),side=p.id===9?1:-1
 mesh(root,new T.CylinderGeometry(1.22,1.39,.31,12),baseM,0,-.06,0)
 model('StoneQuay',root,0,.02,-side*.58,.18)
 model('Lookout',root,0,.11,0,.31,.2)
 model('Brazier',root,-.7,.18,.47,.28)
 const pennants=['FlagRed','FlagBlue'].map(k=>model(k,root,.76,.12,.35,.5))
 const edge=ring(root,1.44,.12,flat(0xffffff),.16)
 const fl=mesh(root,needle,flat(0xffb530),-.7,1.04,.47);fl.scale.set(.17,.45,.17)
 posts.push({root,pennants,edge,fl})
}
function scenery(){
 locks=group();forts=group()
 for(let p of initialize(3).nodes.slice(9))buildPost(p)
 for(const p of G.nodes.slice(0,SHIP))village(p)
 for(let s of [-1,1]){
  let z=river(0)+s*2.24
  model('StoneQuay',locks,0,.1,z,.19,PI/2)
  model('Battlement',locks,0,.31,z,.32,PI/2)
  for(let x of [-.54,.54]){box(locks,wood,x,1.14,z,.26,2.48,.29);model('Brazier',locks,x,2.37,z,.23)}
  model('Lookout',locks,1.1,.42,z+s*.84,.39,1.4)
  for(let x of [-10,10]){const z=river(x)+s*2.04;model('TimberPier',world,x,.05,z,.245);model('Brazier',world,x-.52,.18,z,.27)}
 }
 shutter=group(locks,0,0,river(0))
 for(let i=-7;i<=7;i++)box(shutter,wood,0,-.86,.284*i,.19,2,.19)
 for(let y of [0,-.76,-1.47])box(shutter,iron,0,y,0,.26,.16,4.65)
 for(let i of [-1,1]){
  model('TowerRed',forts,-19.55,.24,-7+i*1.83,.208)
  model('Battlement',forts,-19.55,.25,-7,.56,PI/2)
  model('Brazier',forts,14+i*1.62,.35,3.53,.36)
 }
 model('KeepRed',forts,-14.5,.35,-9.7,.31)
 model('TowerRed',forts,-10.78,.36,-9.67,.185)
 model('TowerRed',forts,-18.25,.36,-9.67,.185)
 vessel=transport();hunter=boat(true);setLandscape();landscapeFX()
 const ln=flat(0xfff0bf,{transparent:true,opacity:.75})
 const dashes=[]
 for(let i=-42;i<=36;i++){
  let x=i*.41
  if(Math.abs(x)<.65)continue
  dashes.push([x,.056,river(x),.15,.018,.045,0,0xffffff])
  dashes[dashes.length-1][6]=-Math.atan((river(x+.1)-river(x))/.1)
 }
 world.userData.dashed=instances(block,dashes,ln)
}
function frame3d(t,dt=0){
 const b=G.ship
 world.userData.dashed.visible=G.map
 officerVisual(dt)
 if(!G.map)fieldCamera(dt)
 else{cam=over;world.fog=null}
 cam.updateMatrixWorld()
 for(let p of G.nodes.slice(0,SHIP)){
  village(p);if(!p.off){const mark=towns[p.id].mark;mark.visible=G.selected.includes(p.id);towns[p.id].edge.visible=G.map||dist(p,G.actor)<4}
 }
 for(let p of G.nodes.slice(9)){
  const o=posts[p.id-9]
  if(o.pennants[0].visible!==(p.team===2))renderer.shadowMap.needsUpdate=true
  o.fl.visible=!p.fired;o.fl.scale.y=.49+.12*Math.sin(t*8)
  o.pennants[0].visible=p.team===2;o.pennants[1].visible=p.team===1
  o.edge.material.color.set(p.fired?0xa1977a:tokens[p.team])
 }
 vessel.userData.flag.material=teamMat[b.team]
 vessel.position.set(b.x,deckHeight()-.592,b.z);vessel.userData.halo.visible=G.map
 vessel.rotation.set(.009*Math.sin(t*3),-boatHeading(),.008*Math.cos(t*2))
 hunter.visible=G.patrol!==null
 if(hunter.visible){let x=G.patrol;hunter.position.set(x,.067+.05*Math.cos(t*2.4),river(x));hunter.rotation.y=-Math.atan((river(x+.1)-river(x))/.1)}
 shutter.position.y+=(G.gate>0?1.54-shutter.position.y:.13-shutter.position.y)*.22
 waterFlow.position.x=.24*Math.sin(t*1.16)
 effects(t);marches();if(G.map)updateMarkers();renderer.render(world,cam)
}
const mist=new T.Fog(0xc3d7d3,10,35)
function resize(){
 const r=stage.getBoundingClientRect();W=r.width;H=r.height
 renderer.setPixelRatio(Math.min(FIELD.renderScale,window.devicePixelRatio||1))
 renderer.setSize(W,H,false)
 let w=Math.max(41.3,18.8*W/H),h=w*H/W
 over.left=-w/2;over.right=w/2;over.top=h/2;over.bottom=-h/2
 over.position.set(0,36,24.5);over.lookAt(0,.86,0)
 over.updateProjectionMatrix();fieldCam.aspect=W/H;fieldCam.updateProjectionMatrix();
}

// Local forward is -Z. The mantle pivots independently of the hip and spine.
const mail=std(0x445367),steel=std(0xaabec9,{metalness:.33}),dark=std(0x20293b),trim=std(0xf2ba54),hide=std(0x543527),azure=std(0x1459aa),cloth=std(0x113f80),skin=std(0xc88959)
const jointGeo=new T.DodecahedronGeometry(.5,0)
function gem(parent,m,x,y,z,w,h,d){
 const o=mesh(parent,jointGeo,m,x,y,z);o.scale.set(w,h,d);return o
}
function taper(p,m,y,up,low,h,z=1,count=9){
 const o=mesh(p,new T.CylinderGeometry(up,low,h,count),m,0,y,0);o.scale.z=z;return o
}
function officerModel(){
 const root=group(),hips=group(root,0,.405,0),body=group(hips),head=group(body,0,.36,0)
 const legs=[],arms=[]
 taper(body,cloth,.005,.135,.194,.17,.72)
 taper(body,trim,-.072,.191,.196,.016,.72)
 taper(body,mail,.157,.186,.125,.245,.71)
 taper(body,hide,.057,.147,.15,.065,.8)
 box(body,trim,0,.058,-.118,.074,.047,.023)
 box(body,azure,0,.183,-.112,.145,.187,.026)
 box(body,trim,0,.18,-.13,.056,.056,.01).rotation.z=PI/4
 taper(body,azure,.292,.14,.211,.062,.74)
 taper(body,trim,.267,.208,.21,.012,.74)
 gem(head,skin,0,.022,-.006,.193,.221,.186)
 gem(head,steel,0,.098,0,.271,.249,.254)
 taper(head,mail,.023,.132,.135,.11,.96,12)
 taper(head,trim,.071,.134,.136,.023,1,12)
 box(head,dark,0,.016,-.117,.171,.051,.032)
 box(head,steel,0,-.014,-.14,.028,.108,.024)
 box(head,trim,0,.149,0,.032,.137,.198)
 for(let j=0;j<5;j++){
  const feather=gem(head,j<3?azure:cloth,0,.222+.04*Math.sin(j*.92)-.015*j,.016+j*.046,.068,.12-j*.012,.1)
  feather.rotation.x=.8
 }
 const cape=group(body,0,.285,.104)
 const vs=[],cols=[]
 // Pleats change the silhouette and catch the key light.
 for(let k=0;k<8;k++){
  const edge=i=>[.046*(i-4),.006,.012*(i%2)]
  const hem=i=>[.059*(i-4),-.471+.012*(i%2)+.026*Math.abs(i-4),.065+.028*(i%2)]
  const a=edge(k),b=edge(k+1),c=hem(k),d=hem(k+1)
  vs.push(...a,...c,...b,...b,...c,...d)
  for(let i=0;i<6;i++)cols.push(...new T.Color(k===0||k===7?0xe0aa4a:k%2?0x1764bf:0x1258ae).toArray())
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vs,3));geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals()
 mesh(cape,geo,std(0xffffff,{vertexColors:true,side:T.DoubleSide}))
 // Gilded raven badge
 const crest=group(cape,0,-.17,.055);crest.rotation.x=-.15
 box(crest,trim,0,0,0,.065,.065,.012).rotation.z=PI/4
 for(const s of [-1,1]){
  for(let j=0;j<3;j++)box(crest,trim,s*(.067-.01*j),.014-.033*j,0,.108-.021*j,.021,.013).rotation.z=s*.45
  const leg=group(hips,s*.076,0,0),knee=group(leg,0,-.179,0)
  taper(leg,dark,-.105,.071,.054,.21)
  gem(knee,steel,0,0,-.027,.126,.12,.125)
  taper(knee,hide,-.11,.057,.047,.18)
  taper(knee,trim,-.054,.059,.059,.015)
  box(knee,hide,0,-.188,-.029,.108,.078,.165)
  legs.push({leg,knee,s})
  const arm=group(body,s*.186,.241,0),elbow=group(arm,0,-.154,0)
  gem(arm,steel,0,-.019,0,.175,.167,.216)
  taper(arm,trim,-.055,.091,.085,.029,1.1)
  taper(arm,azure,-.113,.064,.046,.112)
  taper(elbow,mail,-.058,.048,.06,.119)
  taper(elbow,trim,-.116,.061,.061,.016)
  gem(elbow,hide,0,-.155,-.012,.106,.128,.113)
  arms.push({arm,elbow,s})
 }
 const shade=mesh(root,new T.CircleGeometry(.226,16),flat(0x1a2020,{opacity:.35,transparent:true,depthWrite:false}),0,.012,0)
 shade.rotation.x=-PI/2
 return {root,hips,body,head,cape,legs,arms,shade}
}
const hero=officerModel()
function pose(a,dt){
 const {hips,body,head,cape,legs,arms}=hero,t=a.clock,k=a.phase
 const w=a.move,run=clamp((a.speed-FIELD.walk)/1.65,0,1),step=Math.sin(k)*w
 const state=G.mode==='win'?'Victory':a.clock<a.until?a.action:w<.07?'Idle':run>.35?'Run':'Walk'
 a.state=state
 const gesture=state==='Victory'?1:state==='Command'||state==='Interact'?Math.sin(clamp((a.until-t)/.72,0,1)*PI):0
 const smooth=dt?1-Math.exp(-16*dt):1
 hips.position.y=.405+.008*Math.sin(t*3)+(.035+.016*run)*w*Math.sin(k)**2
 body.rotation.x=-w*(.08+.19*run)-(state==='Interact'?.23*gesture:0)
 body.rotation.y=.13*step
 head.rotation.y=-.105*step+.06*Math.sin(t*1.9)
 cape.rotation.x=-.065-w*(.42+.22*run)-(.045+.08*w)*Math.sin(k*2+t*2.2)
 cape.rotation.z=.05*Math.sin(t*3.1)+.05*step
 for(const {leg,knee,s} of legs){
  const lift=Math.max(0,Math.cos(k)*s)*w
  leg.rotation.x=step*s*(.57+run*.21)+.36*lift
  knee.rotation.x=-.065-lift*(.79+run*.51)
 }
 for(const {arm,elbow,s} of arms){
  const signal=s===1||state==='Victory'?gesture:0
  arm.rotation.x+=smooth*(-s*step*(.49+.34*run)+signal*(state==='Victory'?2.65:1.46)-arm.rotation.x)
  arm.rotation.z+=smooth*(s*(.13+(state==='Board'?.62:0)+signal*.22)-arm.rotation.z)
  elbow.rotation.x=.19+.52*w+.13*Math.sin(t*2)*(.5-w)
 }
}

// Independent field colliders. No obstacle is consulted by the marching simulation.
let barriers=[]
function fieldLayout(){
 barriers=[]
 function addWall(x,z,rx,rz,top){barriers.push({x,z,rx,rz,top})}
 for(const p of G.nodes){
  if(p.off||p===G.ship)continue
  const k=G.level===1?1.18:1
  const part=(x,z,w,d,h)=>addWall(p.x+k*x,p.z+k*z,k*w,k*d,.55+h*k)
  if(p.wave)part(0,0,.41,.41,1.95)
  else if(p.id===PORT){
   part(.46,.05,.79,.73,1.9);part(-.86,.06,.45,.45,2.1)
  }else if(p.lv===2&&p.id!==2){
   part(0,-.11,1.49,1.07,1.35)
   part(0,-.47,.63,.63,2.81)
   for(const x of [-1.12,1.12])part(x,.55,.44,.44,1.89)
  }else{
   part(-.4,-.86,.8,.1,1.05);part(-1.08,-.1,.11,.73,1)
   if(p.id===2||p.id===7)part(-.18,.12,.87,.76,2)
   else part(0,.03,.52,.56,2)
  }
 }
 if(G.level>1)for(const s of [-1,1]){
  addWall(1.1,river(0)+s*3.08,.48,.48,2.73)
  addWall(0,river(0)+s*2.24,.71,.32,2.55)
 }
 for(const [x,y,z] of stemBatch)if(Math.abs(z)<9&&Math.abs(x)<18.6) addWall(x,z,.077,.077,y*1.85)
}
function shore(x,bank){return river(x)+bank*(width(x)+.46)}
function landPoint(x,z,bank,r=FIELD.radius){
 x=clamp(x,-FIELD.edgeX,FIELD.edgeX)
 z=bank*clamp(bank*z,bank*shore(x,bank),FIELD.edgeZ)
 for(let k=0;k<4;k++){
  let hit=false
  for(const ob of barriers){
   let dx=x-ob.x,dz=z-ob.z,px=ob.rx+r-Math.abs(dx),pz=ob.rz+r-Math.abs(dz)
   if(px<=0||pz<=0)continue
   hit=true
   if(px<pz)x+=(dx<0?-1:1)*(px+.0001)
   else z+=(dz<0?-1:1)*(pz+.0001)
  }
  x=clamp(x,-FIELD.edgeX,FIELD.edgeX);z=bank*clamp(bank*z,bank*shore(x,bank),FIELD.edgeZ)
  if(!hit)break
 }
 return {x,z}
}
function safe(q){
 return !barriers.some(o=>Math.abs(q.x-o.x)<o.rx+FIELD.radius-.00001&&Math.abs(q.z-o.z)<o.rz+FIELD.radius-.00001)
}
function shoreExit(x,bank){
 let best=null,cost=Infinity
 for(let i=0;i<=16;i++)for(let sign of [-1,1]){
  const u=x+.2*i*sign,q=landPoint(u,shore(u,bank)+bank*.19,bank)
  const d=Math.hypot(q.x-x,q.z-river(x))
  if(d<cost&&safe(q)){best=q;cost=d}
 }
 return best
}
function floorAt(x,z){
 let y=Math.max(.04,ground(x,z))
 for(const p of G.nodes){
  if(p.off||p===G.ship)continue
  const r=p.wave?1.29:(p.lv===2?1.91:1.59)*(G.level===1?1.18:1)
  const mix=clamp((r+.18-Math.hypot(x-p.x,z-p.z))/.25,0,1)
  y=Math.max(y,y+(.558-y)*mix)
 }
 return y
}

const keys=new Set()
let orbit=null
function clearKeys(){
 keys.clear();orbit=null
 if(G.actor)G.actor.vx=G.actor.vz=G.actor.speed=G.actor.move=0
}
function activateField(){
 G.actor=newOfficer();G.map=false
 clearKeys();fieldLayout();resetCamera()
}
function deltaAngle(v){return Math.atan2(Math.sin(v),Math.cos(v))}
function orderPose(action,duration=.72){
 const a=G.actor
 if(a){a.action=action;a.until=a.clock+duration}
}
function travel(dt){
 const a=G.actor
 a.clock+=dt
 if(typeof riverLevel!=='undefined'&&riverLevel&&Math.floor(a.clock*60)%10===0)riverLevel.value=a.deck?.09:clamp(.09-Math.abs(a.z-river(a.x))*.01,.022,.08)
 const forward=Number(keys.has('KeyW'))-Number(keys.has('KeyS'))
 const side=Number(keys.has('KeyD'))-Number(keys.has('KeyA'))
 const move=!G.map&&!a.transfer
 const v=move?(keys.has('ShiftLeft')||keys.has('ShiftRight')?FIELD.run:FIELD.walk)/Math.max(1,Math.hypot(side,forward)):0
 const sn=Math.sin(a.yaw),cs=Math.cos(a.yaw),k=1-Math.exp(-FIELD.accel*dt)
 a.vx+=((sn*forward+cs*side)*v-a.vx)*k
 a.vz+=((-cs*forward+sn*side)*v-a.vz)*k
 const dx=a.vx*dt,dz=a.vz*dt
 let step=0
 if(a.deck)step=walkDeck(a,dx,dz)
 else if(Math.abs(dx)+Math.abs(dz)>.00001){
  const q=landPoint(a.x+dx,a.z+dz,a.bank)
  if(safe(q)&&dist(a,q)<.14){step=dist(a,q);a.x=q.x;a.z=q.z}
 }
 a.speed=step/dt;a.walked+=step
 if(a.speed>.05)a.face+=deltaAngle(Math.atan2(a.vx,-a.vz)-a.face)*(1-Math.exp(-dt*FIELD.turn))
 a.move+=(clamp(a.speed/1.38,0,1)-a.move)*k
 a.phase+=step*PI/(.43+.13*clamp((a.speed-1.8)/1.7,0,1))
 if(Math.floor(a.phase/PI)>a.steps){a.steps=Math.floor(a.phase/PI);sound(a.deck?'plank':a.speed>2?'running':'foot')}
 if(a.transfer&&a.clock>=a.transfer.end)a.transfer=null
}
function fixedFrame(){
 if(G.mode==='play'||G.mode==='ready'){
  travel(FIELD.step)
  tick(FIELD.step)
  if(G.actor.deck)walkDeck(G.actor,0,0)
 }
}

const fieldCam=new T.PerspectiveCamera(FIELD.lens,1,.035,75)
const look=new T.Vector3(),eye=new T.Vector3(),aimPoint=new T.Vector3(),viewDir=new T.Vector3()
let snap=true,armLength=FIELD.distance
function resetCamera(){snap=true;armLength=FIELD.distance}
function officerVisual(dt){
 const a=G.actor,p=hero.root.position
 let y=a.deck?deckHeight():floorAt(a.x,a.z)
 p.set(a.x,y,a.z)
 if(a.transfer){
  const j=a.transfer,t=clamp(1-(j.end-a.clock)/.47,0,1)
  p.lerp(j.from,1-t*t*(3-2*t));p.y+=Math.sin(t*PI)*.48
 }
 hero.root.rotation.y=-a.face
 pose(a,dt)
}
function fieldCamera(dt){
 const a=G.actor
 cam=fieldCam;world.fog=mist
 aimPoint.copy(hero.root.position);aimPoint.y+=.79
 const f=snap?1:1-Math.exp(-dt*23)
 look.lerp(aimPoint,f)
 const c=Math.cos(a.pitch)
 viewDir.set(-Math.sin(a.yaw)*c,Math.sin(a.pitch),Math.cos(a.yaw)*c)
 let length=a.zoom
 // Shorten the boom before a roof or wall. Ease back out once clear.
 for(const o of barriers){
  if(Math.abs(o.x-look.x)>length+o.rx+.1||Math.abs(o.z-look.z)>length+o.rz+.1)continue
  let enter=0,exit=length
  for(const key of ['x','z']){
   const d=viewDir[key]||1e-8,r=o['r'+key]+.105,v=o[key]-look[key]
   enter=Math.max(enter,v/d-r/Math.abs(d));exit=Math.min(exit,v/d+r/Math.abs(d))
  }
  if(exit>enter&&look.y+viewDir.y*enter<o.top+.08)length=Math.min(length,Math.max(.24,enter-.06))
 }
 armLength=snap?length:Math.min(length,armLength+(length-armLength)*(1-Math.exp(-dt*8)))
 eye.copy(look).addScaledVector(viewDir,armLength)
 eye.y=Math.max(eye.y,ground(eye.x,eye.z)+.25)
 cam.position.copy(eye);cam.lookAt(look);snap=false
}
function turnView(x,y){
 const a=G.actor
 a.yaw+=x*.005;a.pitch=clamp(a.pitch+y*.004,-.07,.84);a.looked=true
}
function bindOrbit(){
 stage.addEventListener('wheel',e=>{
  if(dialog||menuOpen||G.map)return
  e.preventDefault()
  G.actor.zoom=clamp(G.actor.zoom+e.deltaY*.0027,FIELD.near,FIELD.far)
 },{passive:false})
 window.addEventListener('keyup',e=>keys.delete(e.code))
 window.addEventListener('blur',clearKeys)
}

// All deck coordinates are local to the same moving hull.
const boatHeading=()=>Math.atan((river(G.ship.x+.12)-G.ship.z)/.12)
const deckHeight=()=>FIELD.deckY+.023*Math.sin(G.actor.clock*2.5)
function walkDeck(a,dx,dz){
 const h=boatHeading(),c=Math.cos(h),s=Math.sin(h),x=a.lx,z=a.lz
 let u=clamp(x+dx*c+dz*s,-FIELD.deckX,FIELD.deckX),v=clamp(z-dx*s+dz*c,-FIELD.deckZ,FIELD.deckZ)
 // Keep the central aisle clear of the winch and aft standard.
 if(u>.49&&Math.abs(v)<.58){
  if(x<=.49)u=.49
  else v=Math.sign(z)*.58
 }
 if(u< -1.21&&Math.abs(v)<.24){
  if(x>=-1.21)u=-1.21
  else v=Math.sign(z)*.24
 }
 a.lx=u;a.lz=v
 a.x=G.ship.x+c*u-s*v;a.z=G.ship.z+s*u+c*v
 return Math.hypot(u-x,v-z)
}
function lockPoint(bank){return {x:-.52,z:shore(-.52,bank)+.66*bank,name:'河闸'}}
function atLock(){
 const a=G.actor
 return a&&!a.deck&&G.level>1&&!G.used&&!G.arrived&&dist(a,lockPoint(a.bank))<=FIELD.lock
}
function canBoard(){
 const a=G.actor
 return !a.deck&&G.ship.team===1&&dist(a,G.ship)<=FIELD.board
}
function departure(a){
 const bank=Math.abs(a.lz)>.15?Math.sign(a.lz):a.bank
 const q=shoreExit(a.x,bank)
 return q&&dist(q,a)<=FIELD.board?{...q,bank}:null
}
function crossing(a){
 clearKeys()
 a.transfer={from:hero.root.position.clone(),end:a.clock+.47}
 orderPose('Board',.47)
}
function embark(){
 const a=G.actor
 if(!canBoard()||a.transfer)return
 crossing(a);a.deck=a.boarded=true;a.lx=-.45;a.lz=.23*a.bank
 a.face=a.yaw=PI/2+boatHeading();a.pitch=.31
 walkDeck(a,0,0)
 note(G.level===1?'已登船 · Tab 打开地图，合兵夺港':'已登船 · 护卫受袭时自动支援','embark')
}
function leave(forced=false){
 const a=G.actor
 if(!a.deck)return
 const q=forced?shoreExit(G.ship.x,a.bank):departure(a)
 if(!q&&!forced)return
 crossing(a);a.deck=false
 const dest=q||{x:-17.46,z:3.79,bank:1}
 a.x=dest.x;a.z=dest.z;a.bank=dest.bank||a.bank
 if(forced){G.aim=false;G.selected=[];a.transfer=null;resetCamera()}
 note(forced?'绞盘船失守 · 已撤回岸上，重新组织截船':'已离船 · 可在岸边再次登船',forced?'loss':'ashore',3)
}
function interact(){
 const a=G.actor
 if(G.map||dialog||menuOpen||a.transfer||!['play','ready'].includes(G.mode))return
 if(a.deck)return leave()
 if(atLock()){gate();orderPose('Interact');return}
 if(canBoard())return embark()
 note(G.level>1?'靠近蓝船登船，或前往两岸闸台':'先用 Tab 打开战术地图截船')
}
function nearestAlly(a){
 let best=null,d=FIELD.orders
 for(const p of G.nodes){
  if(!source(p)||p===G.ship||p.n<2)continue
  const r=dist(a,p)
  if(r<d){best=p;d=r}
 }
 return best
}
function quickPair(){
 const a=G.actor,b=G.ship,port=G.nodes[PORT],near=nearestAlly(a)
 if(a.deck&&source(b)&&inReach(port)&&troops(b))return [b,port]
 if(!near)return []
 const target=b.team!==1||port.team===1||near===port?b:port
 return [near,target]
}
function quickOrder(){
 if(G.level===1||G.map||G.actor.transfer)return
 const [p,t]=quickPair()
 if(!p||!troops(p)){note('附近兵力不足，按 Tab 调度远处据点');return}
 command([p.id],t.id)
}
function fieldSupport(p,team,count){
 const a=G.actor
 if(!a||G.level===1||a.transfer)return count
 const present=p===G.ship?a.deck:!a.deck&&dist(p,a)<=FIELD.reach
 if(!present)return count
 if(team===2&&p.team===1&&a.guard>0){
  const saved=Math.min(a.guard,count)
  a.guard-=saved;a.spent+=saved
  note('亲自守备 · 抵消 '+saved+' 人，余 '+a.guard,'join')
  return count-saved
 }
 if(team===1&&p!==G.ship&&p.team!==1&&!a.assisted){
  // Only support a real incoming squad. Never create survivors from this bonus.
  const value=Math.min(Math.floor(p.n),FIELD.assist)
  if(value>0){p.n-=value;a.assisted=value;note('临阵接应 · 守军减少 '+value+' 人','order')}
 }
 return count
}
function tutorialHold(){
 return G.level===1&&G.actor&&(!G.actor.boarded||!G.actor.posted||G.nodes[PORT].team!==1&&!G.armies.some(o=>o.to===PORT))
}

// Static foothills, ribbons of foam, visual-only infantry and event bursts.
const flock=new T.InstancedMesh(block,std(0xffffff),1850)
flock.frustumCulled=false;flock.instanceMatrix.setUsage(35048 /* GL_DYNAMIC_DRAW */);world.add(flock)
const dust=new T.InstancedMesh(pebble,flat(0xffffff),FIELD.particles)
dust.frustumCulled=false;world.add(dust)
const plumes=[],flares=[],wake=[],flags=[],signalPads=[],colors=new Map()
const piece=new T.Object3D(),base=new T.Object3D()
function tint(value){
 if(!colors.has(value))colors.set(value,new T.Color(value))
 return colors.get(value)
}
function landscapeFX(){
 const ridge=[],meadow=[]
 for(let i=0;i<140;i++){
  const a=i*2.4,r=rand(22,35),h=rand(3,11)
  ridge.push([Math.cos(a)*r*1.32,-.75,Math.sin(a)*r,rand(3,8),h,rand(4,8),a,pick([0x637e75,0x7c9786,0x5e827f,0x668176])])
 }
 instances(pebble,ridge,std(0xffffff,{flatShading:true}))
 for(let i=0;i<370;i++){
  const x=rand(-20,20),z=rand(-9.5,9.5)
  if(Math.abs(z-river(x))<width(x)+.48||Math.abs(z)>4.3&&Math.abs(z)<7.3||Math.abs(x)<1.3)continue
  for(let j=-2;j<3;j++){
   const u=x+j*.047,v=z+rand(-.08,.08),h=rand(.05,.155)
   meadow.push([u,ground(u,v)+.32*h,v,.028,h,.035,j,pick([0x88a248,0x657b30,0xc7bd62,0x9ca339]),0,.21*j])
  }
  if(i%3===0)meadow.push([x,ground(x,z)+.132,z,.04,.07,.04,0,0xffd479])
 }
 instances(needle,meadow)
 const foam=flat(0xbaf4eb,{transparent:true,opacity:.77})
 for(let j=0;j<24;j++)wake.push(mesh(world,block,foam))
 for(let side of [-1,1]){
  const q=lockPoint(side)
  const pad=ring(locks,.53,.061,flat(0xffde80),floorAt(q.x,q.z)+.031)
  pad.position.x=q.x;pad.position.z=q.z;signalPads.push(pad)
 }
 const b=vessel.userData
 b.cloth=[0,1,2].map(i=>std(paints[i],{transparent:true}))
 // Static sky colours, with a lighter band at the horizon.
 const sky=new T.ShaderMaterial({side:1 /* BackSide */,depthWrite:false,
 vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 v;void main(){float h=normalize(v).y;gl_FragColor=vec4(mix(vec3(.88,.89,.77),vec3(.30,.67,.91),smoothstep(-.09,.39,h)),1.);}'})
 const dome=mesh(world,new T.SphereGeometry(45,32,16),sky)
 dome.renderOrder=-10;world.userData.sky=dome
}
function flashAt(p,team){
 if(!G.actor)return
 flares.push({x:p.x,z:p.z,time:G.actor.clock,team})
 if(flares.length>8)flares.shift()
}
function refreshEffects(){
 plumes.length=0;flags.length=0
 world.traverseVisible(o=>{
  if(o.userData.fire)plumes.push(o)
  if(o.userData.banner)flags.push(o)
 })
}
function effects(t){
 const a=G.actor,b=G.ship,kit=vessel.userData
 const sky=world.userData.sky
 sky.visible=!G.map;sky.position.copy(cam.position)
 kit.flag.material=kit.cloth[b.team];kit.flag.material.opacity=a.deck&&!G.map?.065:1;kit.mast.visible=kit.braid.visible=!a.deck||G.map
 kit.flag.rotation.y=.15*Math.sin(4*t);kit.flag.rotation.z=.048*Math.sin(t*5)
 for(const f of flags)f.rotation.y=.14*Math.sin(3*t+f.position.x)
 for(const o of plumes)o.scale.y=.67+.17*Math.sin(t*10+o.id)+.13*Math.sin(t*15)
 for(const pad of signalPads){pad.visible=!G.used;pad.scale.setScalar(.98+.09*Math.sin(t*4))}
 for(let j=0;j<wake.length;j++){
  const o=wake[j],u=(j/24+t*.61)%1,x=b.x-1.45-3*u
  o.visible=!G.arrived&&!tutorialHold()&&G.mode==='play'&&!(G.gate&&Math.abs(b.x+.95)<.01)
  o.position.set(x,.038,river(x)+(j%2?1:-1)*(.6+.43*u+.1*Math.sin(j)))
  o.scale.set(.28*(1-u),.013,.065*(1-u));o.rotation.y=-Math.atan((river(x+.1)-river(x))/.1)
 }
 let count=0
 function motes(x,y,z,r,color){
  if(count>=FIELD.particles)return
  piece.position.set(x,y,z);piece.scale.setScalar(r);piece.updateMatrix()
  dust.setMatrixAt(count,piece.matrix);dust.setColorAt(count++,tint(color))
 }
 for(const e of flares){
  const u=(t-e.time)/.82
  if(u<0||u>1)continue
  for(let j=0;j<14;j++){
   const q=j*2.4
   motes(e.x+Math.sin(q)*(1+u),.52+u*(3+j%3)*.8-1.8*u*u,e.z+Math.cos(q)*(1+u),.105*(1-u),j%3?tokens[e.team]:0xffefaf)
  }
 }
 for(const m of G.armies){
  if(ground(m.x,m.z)<.2)continue
  for(let j=0;j<3;j++){
   const u=(t*2+j/3)%1
   motes(m.x-.27*u,.44+.21*u,m.z+.18*Math.sin(j*4),.089*(1-u),0xe3c18a)
  }
 }
 dust.count=count;dust.instanceMatrix.needsUpdate=true
 if(dust.instanceColor)dust.instanceColor.needsUpdate=true
}
function marches(){
 let n=0
 function part(x,y,z,w,h,d,color,rx=0){
  if(n>=flock.instanceMatrix.count)return
  piece.position.set(x,y,z);piece.scale.set(w,h,d);piece.rotation.set(rx,0,0);piece.updateMatrix()
  piece.matrix.premultiply(base.matrix)
  flock.setMatrixAt(n,piece.matrix);flock.setColorAt(n++,tint(color))
 }
 function soldier(x,y,z,angle,team,step,size=1){
  const c=team===1?0x1462b6:0xbd3223
  base.position.set(x,y+.025*Math.abs(step),z);base.rotation.y=angle;base.scale.setScalar(size);base.updateMatrix()
  part(0,.31,0,.193,.234,.145,c)
  part(0,.48,0,.142,.144,.142,0x9a6647)
  part(0,.524,0,.164,.106,.164,0x6a7884)
  part(0,.531,0,.177,.022,.177,0xffdb8c)
  part(0,.485,-.078,.16,.037,.021,0x212936)
  part(0,.24,0,.21,.045,.167,0x55382a)
  part(0,.293,.092,.177,.259,.036,c,-.2)
  for(let s of [-1,1]){
   part(.054*s,.112,-.06*s*step,.079,.217,.085,0x433735,.55*s*step)
   part(.122*s,.321,.047*s*step,.063,.189,.084,0x69757f,-.5*s*step)
   part(.122*s,.397,0,.079,.047,.105,c)
  }
 }
 for(const [id,item] of moving)if(!G.armies.some(a=>a.id===id)){item.label.remove();moving.delete(id)}
 for(const a of G.armies){
  const t=G.nodes[a.to],turn=Math.atan2(a.x-t.x,a.z-t.z)
  let item=moving.get(a.id)
  if(!item){
   const label=document.createElement('span')
   label.className='army tm'+a.team;label.textContent=a.n;$('markers').appendChild(label)
   moving.set(a.id,item={label,yaw:turn})
  }
  item.yaw+=deltaAngle(turn-item.yaw)*.36
  const v=item.yaw,far=!G.map&&dist(a,G.actor)>12
  for(let j=0;j<Math.min(far?2:7,a.n);j++){
   const dx=(j%3-1)*.31,dz=Math.floor(j/3)*.32,x=a.x+dx*Math.cos(v)+dz*Math.sin(v),z=a.z+dz*Math.cos(v)-dx*Math.sin(v)
   soldier(x,Math.max(.035,ground(x,z)),z,v,a.team,Math.sin(G.time*16+j))
  }
  if(G.map)place(item.label,a.x,1.69,a.z)
 }
 const b=G.ship,h=boatHeading()
 for(let j=0;j<Math.min(4,Math.ceil(b.n/5));j++){
  const x=j<2?-.93:.21,z=(j%2?1:-1)*.87
  if(G.actor.deck&&Math.hypot(x-G.actor.lx,z-G.actor.lz)<.31)continue
  soldier(b.x+x*Math.cos(h)-z*Math.sin(h),deckHeight(),b.z+x*Math.sin(h)+z*Math.cos(h),-PI/2-h,b.team,0,1.08)
 }
 flock.count=n;flock.instanceMatrix.needsUpdate=true
 if(flock.instanceColor)flock.instanceColor.needsUpdate=true
}
const flameMat=flat(0xffb248)

// Keep long scores compressed. Short cues and the crossfaded river loop use Web Audio.
const music=new Audio(),scores=['','ford','siege','beacons']
music.loop=true
let riverLevel,ac,master,scoreGain,scoreName='',muted=false,epoch=0,variant=0,riverOn=false
const samples=new Map(),voices=new Set(),played=new Map()
function unlockAudio(){
 if(!ac){
  const Ctx=window.AudioContext||window.webkitAudioContext
  if(!Ctx)return false
  try{
   ac=new Ctx()
   master=ac.createGain()
   const guard=ac.createDynamicsCompressor()
   guard.threshold.value=-6;guard.knee.value=4;guard.ratio.value=12
   guard.attack.value=.003;guard.release.value=.15
   master.connect(guard).connect(ac.destination)
   scoreGain=ac.createGain()
   scoreGain.gain.value=0
   ac.createMediaElementSource(music).connect(scoreGain).connect(master)
  }catch(e){ac=null;return false}
 }
 if(ac.state==='suspended')ac.resume().catch(()=>{})
 return true
}
function decodeCue(name){
 if(!samples.has(name)){
  const data=Uint8Array.from(atob(AUDIO[name]),ch=>ch.charCodeAt(0))
  samples.set(name,ac.decodeAudioData(data.buffer).catch(()=>null))
 }
 return samples.get(name)
}
function stopCues(){
 epoch++;riverOn=false;played.clear()
 for(const source of voices)source.stop()
 voices.clear()
}
function quietBattle(){
 music.pause()
 if(ac){scoreGain.gain.cancelScheduledValues(ac.currentTime);scoreGain.gain.value=0}
 stopCues()
}
function resetAudio(){
 quietBattle()
 if(scoreName)music.currentTime=0
}
function startMusic(){
 if(muted||G.mode!=='play'||dialog||menuOpen||document.hidden||!unlockAudio())return
 const track=scores[G.level]
 if(scoreName!==track){
  scoreName=track
  music.src='data:audio/mpeg;base64,'+AUDIO[track]
 }
 if(music.paused){
  const now=ac.currentTime
  scoreGain.gain.cancelScheduledValues(now)
  scoreGain.gain.setValueAtTime(0,now)
  scoreGain.gain.linearRampToValueAtTime(.265,now+.48)
  music.play().catch(()=>{})
 }
 if(!riverOn){riverOn=true;cue('river',.06,0,1,true)}
}
function cue(name,volume,delay=0,rate=1,loop=false){
 const token=epoch,at=ac.currentTime+delay
 decodeCue(name).then(buffer=>{
  if(!buffer||muted||token!==epoch||document.hidden||(!loop&&ac.currentTime-at>.5))return
  const src=ac.createBufferSource(),out=ac.createGain()
  src.buffer=buffer;src.playbackRate.value=rate;src.loop=loop
  out.gain.value=volume
  if(loop&&name==='river')riverLevel=out.gain
  src.connect(out).connect(master)
  voices.add(src)
  src.onended=()=>{voices.delete(src);src.disconnect();out.disconnect()}
  src.start(Math.max(ac.currentTime,at))
 })
}
function duckScore(){
 const now=ac.currentTime,g=scoreGain.gain
 g.cancelScheduledValues(now)
 g.setTargetAtTime(.115,now,.04)
 g.setTargetAtTime(.265,now+.65,.26)
}
function sound(kind){
 if(muted||document.hidden||!unlockAudio())return
 if(kind==='win'||kind==='defeat'){
  quietBattle()
  if(kind==='win')cue('victory',.28,.09)
  else cue('defeat',.34,.09)
  return
 }
 const now=ac.currentTime
 const cooldown=({hit:.36,send:.16,join:.3,capture:.35,loss:.52,select:.06,add:.06})[kind]??.12
 if(now-(played.get(kind)??-1)<cooldown)return
 played.set(kind,now)
 if(['seize','loss','gate','arrival','urgent','strike','reserve','raid'].includes(kind))duckScore()
 switch(kind){
 case 'foot':cue('step',.115,0,1.04);break
 case 'running':cue('boot',.145,0,1.16);break
 case 'plank':cue('board',.132,0,1.03);break
 case 'embark':cue('dock',.33);cue('board',.32,.3);break
 case 'ashore':cue('buckle',.23);cue('boot',.25,.3);break
 case 'order':cue('flag',.28);break
 case 'select':cue('pick',.28);break
 case 'add':cue('add',.26,0,1.14);break
 case 'ratio':cue('click',.20);break
 case 'page':cue('page',.23);break
 case 'go':cue('flag',.19);break
 case 'send':
  cue('order',.245);cue('boot',.32,.055);cue('step',.26,.235);break
 case 'join':cue('buckle',.18);cue('board',.24,.08);break
 case 'hit':cue(variant++%2?'steel':'clash',.18);break
 case 'strike':cue('drop',.55,0,.64);cue('clash',.28,.11,.75);cue('dock',.31,.18,.78);break
 case 'gate':
  cue('chain',.33,0,.78);cue('drop',.53,.46,.85);cue('catch',.29,.54);break
 case 'block':cue('dock',.37);cue('chain',.18,.06);break
 case 'rush':cue('gallop',.43,0,1.12);break
 case 'seize':cue('bell',.34,0,.96);cue('bell',.275,.31,1.44);break
 case 'capture':cue('bell',.26,0,1.25);break
 case 'loss':cue('toll',.32,0,.79);cue('dock',.28);break
 case 'reserve':case 'raid':
  cue('gallop',.25,0,.96)
  if(kind==='reserve')cue('bell',.26,.08,1.25)
  else cue('toll',.31,.08,.78)
  break
 case 'arrival':cue('dock',.35);cue('bell',.29,.12);break
 case 'urgent':cue('toll',.31);cue('toll',.25,.42);break
 default:cue('pick',.19,0,.8)
 }
}
function audioToggle(){
 muted=!muted;music.muted=muted
 $('audio').classList.toggle('muted',muted);$('audio').setAttribute('aria-pressed',String(muted))
 if(muted)quietBattle()
 else {startMusic();sound('ratio')}
}

const chart=$('mini').getContext('2d')
function renderChart(a,b){
 const ctx=chart,X=x=>220+x*11,Y=z=>103+z*10
 ctx.fillStyle='#384e45';ctx.fillRect(0,0,440,206)
 ctx.lineWidth=2;ctx.strokeStyle='#b4a179';ctx.beginPath()
 for(const j of [0,4])for(let i=j;i<j+4;i++){
  const p=G.nodes[i];if(!p.off)ctx.lineTo(X(p.x),Y(p.z))
  if(i===3){ctx.stroke();ctx.beginPath()}
 }
 ctx.stroke()
 ctx.beginPath()
 for(const s of [1,-1])for(let i=-40;i<=40;i++){
  const x=s*i/2;ctx.lineTo(X(x),Y(river(x)+width(x)*s))
 }
 ctx.closePath();ctx.fillStyle='#217997';ctx.fill();ctx.strokeStyle='#80bdbe';ctx.stroke()
 if(G.level>1){ctx.fillStyle=G.gate?'#ff9863':'#eabb6c';ctx.fillRect(218,72,4,53)}
 for(const m of G.armies){ctx.fillStyle=tokens[m.team];ctx.fillRect(X(m.x)-2,Y(m.z)-2,5,5)}
 for(const p of G.nodes){
  if(p.off||p.fired)continue
  ctx.save();ctx.translate(X(p.x),Y(p.z));if(p===b||p.wave)ctx.rotate(PI/4)
  let r=p===b?10:p.wave?6:p.lv===2?9:7
  ctx.fillStyle=tokens[p.team];ctx.strokeStyle=p===b||p.id===PORT?'#ffe190':'#182834'
  ctx.lineWidth=3;ctx.fillRect(-r,-r,2*r,2*r);ctx.strokeRect(-r,-r,2*r,2*r);ctx.restore()
 }
 if(G.patrol!==null){ctx.fillStyle='#ff846a';ctx.beginPath();ctx.arc(X(G.patrol),Y(river(G.patrol)),6,0,TWO);ctx.fill()}
 ctx.save();ctx.translate(X(a.x),Y(a.z));ctx.rotate(a.yaw)
 ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,51,-2.16,-.98);ctx.closePath()
 ctx.fillStyle='#fff3c746';ctx.fill();ctx.restore()
 mapArrow(ctx,X(a.x),Y(a.z),a.face,15)
}
function lessonField(a,b,port){
 if(b.team!==1){
  if(G.armies.some(m=>m.to===SHIP))return ['04','等待截船','蓝旗升起后，靠近绞盘船']
  if(!a.seenMap&&a.walked<.16)return ['01','沿岸出发','WASD 移动 · 拖动鼠标环顾']
  if(!a.looked&&!a.seenMap)return ['02','找到绞盘船','按住鼠标拖动，寻找金色绞盘']
  return ['03','打开战术地图','按 Tab，从西境堡拖到绞盘船']
 }
 if(!a.boarded)return ['06','亲自登船',canBoard()?'按 F 登船，船会等你':'跟随上方指引靠近绞盘船']
 if(!a.posted||port.team!==1&&!G.armies.some(m=>m.to===PORT))return ['07','合兵夺港','Tab 打开地图，划过南哨再攻港']
 return ['08','护送入港',port.team===1?'船港已控 · 正在加速交付':'等待援军抵达蓝湾港']
}
function fieldHud(){
 const a=G.actor,b=G.ship,port=G.nodes[PORT],easy=G.level===1
 const q=nearestAlly(a),[p,t]=quickPair(),lock=lockPoint(a.bank)
 const owned=b.team===1,remaining=15-b.x+G.escorted-15.5
 const nearGate=!G.used&&b.x>-7&&b.x<3&&!easy
 const post=G.nodes.slice(9).find(o=>!o.fired)
 let dest=owned?(nearGate?lock:!a.deck&&canBoard()?b:port):b
 if(easy&&owned&&!a.boarded)dest=b
 if(atLock()&&owned)dest=lock
 const bearing=Math.atan2(dest.x-a.x,a.z-dest.z)-a.yaw
 $('bearing').style.transform='rotate('+bearing+'rad)'
 change($('bearing'),'↑');change($('destination'),dest.name+(dest.n!==undefined?' · '+Math.floor(dest.n)+' 人':''));change($('range'),dist(a,dest).toFixed(1))
 const [step,title,detail]=easy?lessonField(a,b,port):[
  owned?'护送途中':'截获器械',
  !owned?'夺取绞盘船':!escortMet()?'守住绞盘船':port.team!==1?'攻占蓝湾港':'护送至港口',
  G.arrived?'交付剩余 '+Math.ceil(G.delivery)+' 秒':!owned&&remaining<4?'余程告急 · 立刻夺船':post&&eta(post.x)<14?post.name+' '+eta(post.x)+' 秒后发兵 '+post.wave+' 人':atLock()?(b.x<0?'现在落闸可截船，过闸后可拦追艇':'绞盘船已过闸 · 现在落闸拦追艇'):nearGate?(a.deck?'离船赶往闸台，可拦截追艇':'靠近金色闸台，等船过闸'):G.gate>0?'闭闸 '+Math.ceil(G.gate)+' 秒 · '+G.gateHit:G.mode==='ready'?'按 Tab 调兵或按 Q 就近派兵':owned?'约 '+eta(15)+' 秒抵港 · 持续增援':'Tab 打开地图 · 拖线截船']
 change($('phase'),easy?'初渡指引　'+step+' / 08':step+'　·　'+(G.mode==='ready'?'待命':G.arrived?'抵港':'第 '+Math.floor(G.time)+' 秒'))
 if($('quest').textContent!==title)$('quest').animate([{opacity:.3},{opacity:1}],{duration:360})
 change($('quest'),title);change($('brief'),detail)
 change($('role'),a.deck?'甲板指挥官　·　'+b.n+' 人':'前线指挥官　·　'+(a.bank>0?'南岸':'北岸'))
 change($('reserve'),easy?'Shift 奔跑　·　滚轮缩放':'守备 '+a.guard+' / '+FIELD.guard+'　·　接应'+(a.assisted?'已用':'就绪'))
 const local=G.nodes.filter(o=>!o.off&&!o.fired&&o!==b&&dist(a,o)<3.25).sort((l,r)=>dist(a,l)-dist(a,r))[0]
 change($('nearby'),!a.deck&&local?local.name+' · '+['中立','友军','敌军'][local.team]+' '+Math.floor(local.n)+' 人'+(dist(a,local)<=FIELD.reach&&!easy?' · 可支援':''):a.deck?'绞盘船 '+b.n+' 人　·　'+(G.patrol===null?'无追艇':'追艇相距 '+Math.max(0,b.x-G.patrol).toFixed(1)):q?q.name+' '+Math.floor(q.n)+' 人　·　距船 '+dist(a,b).toFixed(1):'附近无友军　·　距船 '+dist(a,b).toFixed(1))
 if(!easy)change($('deliver'),G.mode==='win'?'护送成功':G.arrived?'交付剩余 '+Math.ceil(G.delivery)+' 秒':'护送 '+escortPct()+'% / 50%'+(escortMet()?' ✓':''))
 let msg=easy&&!a.seenMap?'拖动鼠标观察　·　Tab 战术地图':''
 if(a.deck){const out=departure(a);msg=out?'F　离船　·　'+(out.bank>0?'南岸':'北岸'):'靠近岸边即可离船'}
 else if(atLock())msg='F　落闸　·　持续 12 秒'
 else if(canBoard())msg='F　登上绞盘船'
 else if(nearGate)msg='闸台距你 '+dist(a,lock).toFixed(1)+'　·　靠近按 F 落闸'
 else if(!owned)msg=easy?'Tab　打开战术地图':'Q　就近调兵　 /　Tab　全局指挥'
 else if(!easy)msg='拖动鼠标环顾　·　Shift 奔跑'
 if(a.transfer)msg='正在转移'
 if(G.mode==='win')msg='蓝湾港 · 交付完成'
 $('prompt').classList.toggle('live',msg.startsWith('F'))
 change($('prompt'),msg)
 const evt=G.mode==='win'?'蓝湾港接收器械 · 护送成功':G.time<G.until&&G.mode==='play'?G.notice:''
 $('event').style.opacity=evt?'1':'0';if(evt)change($('event'),evt)
 for(const id of ['fast','fieldRush','fieldStrike'])$(id).hidden=easy
 change($('quick'),p&&troops(p)?p.name+' → '+t.name:'无可调部队')
 $('fast').disabled=!p||!troops(p)||!!a.transfer
 $('fieldRush').disabled=G.skill>0
 change($('fieldRush').lastChild,G.boost?'急行 '+Math.ceil(G.boost)+'s':G.skill?'冷却 '+Math.ceil(G.skill)+'s':'急行令')
 $('fieldStrike').disabled=!canStrike()
 $('fieldStrike').classList.toggle('lit',canStrike())
 change($('fieldStrike').lastChild,G.strike?'破阵已用':owned?'破阵 ×1':'夺船解锁')
 renderChart(a,b)
}
$('fieldStrike').onclick=()=>toggleStrike()
$('fieldRush').onclick=()=>charge()
$('fast').onclick=()=>quickOrder()
$('switchMap').onclick=()=>switchView(true)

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
 change(g,G.gate>0?'闭闸 '+G.gate.toFixed(1)+' 秒':G.used?'河闸已用':atLock()?'河闸 · 可落闸':'河闸 · 靠近操作')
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
 if(boat&&!G.actor.boarded)return {step:2,title:'返回前线',tip:'按 Tab 返回前线，靠近蓝船按 F 登船',path:[]}
 if(boat&&port)return {step:3,title:'护送入港',tip:'船港均已拿下，绞盘船正加速入港',path:[]}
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
 change($('routeMsg'),G.arrived?'交付倒计时　'+Math.ceil(G.delivery)+' 秒':(b.team===1?'我方护送':'敌方押运')+'　·　约 '+eta(15)+' 秒抵港')
 for(const [id,t] of [['own',b],['port',port]]){
  $(id).classList.toggle('done',t.team===1)
  change($(id).lastChild,t.team===1?'已控':'敌控')
 }
 const tight=!escortMet()&&15-b.x+G.escorted-ROUTE*ESCORT_GOAL<4
 $('escort').className=escortMet()?'met':tight?'danger':''
 change($('escortLabel'),'护送 '+escortPct()+'% / '+GOAL_LABEL+(escortMet()?' ✓':''))
 $('escort').lastChild.firstChild.style.width=clamp(G.escorted/(ROUTE*ESCORT_GOAL)*100,0,100)+'%'
 $('trail').className='tm'+b.team
 const urgent=G.arrived&&G.mode!=='win'
 $('deliver').classList.toggle('urgent',urgent);$('routeMsg').classList.toggle('urgent',urgent)
 change($('deliver'),G.mode==='win'?'护送成功':urgent?'交付剩余 '+Math.ceil(G.delivery)+' 秒':b.team===1?'护送入港':port.team===1?'截获绞盘船':G.level>1?'截船护送 '+GOAL_LABEL:'同时控制船与港')
 if(!G.map){fieldHud();return}
 if(G.level===1){
  const step=b.team!==1?(G.armies.some(m=>m.to===SHIP)?4:3):!G.actor.boarded?5:port.team===1?8:7
  change($('step'),'0'+step+' / 08')
 }
 if(G.level>1&&!G.selected.length&&G.gate>0&&G.blocked>0)change($('gInfo'),'拦截 '+Math.min(4,G.blocked).toFixed(1)+' / 4 秒')
 if(tutorialHold())change($('routeMsg'),G.actor.boarded?'发出攻港指令后启航':'等待指挥官登船')
 if(G.level>1&&!G.used&&!G.arrived){
  $('gate').disabled=!atLock()
  change($('gInfo'),atLock()?'可落闸 · 12 秒':'靠近闸台解锁')
 }
 let hint=G.mode==='ready'?'尽早截船，护送至少一半航程，再控制船和港口。':b.team!==1?'拖线派兵截获绞盘船，船上兵力必须超过守军':port.team!==1?'已截获绞盘船，向东进攻蓝湾港':'守住船和港口，注意敌方增援'
 if(!G.used&&G.mode==='play'&&b.x>-5&&b.x<0)hint='靠近闸台后落闸 · 早拦绞盘船，晚拦追艇'
 if(!G.used&&b.x>=0&&G.patrol!==null&&G.patrol<0)hint='靠近闸台关闭河闸 · 拦住追艇 4 秒可阻止 16 人增援'
 if(G.level===3&&!G.selected.length){
  const post=G.nodes.slice(9).find(p=>!p.fired)
  if(post&&post.team===2&&(eta(post.x)<=14||G.mode==='ready'))hint='抢占'+post.name+' · '+eta(post.x)+' 秒后向'+G.nodes[post.to].name+'派出 '+post.wave+' 人'
 }
 if(G.level===1)hint=G.ship.team===1&&port.team===1?'护送中 · 按 Tab 返回前线':G.ship.team===1?'拖线划过多个蓝色据点，合兵攻港':'蓝方是你 · 每次派出一半兵力，超过守军即可占领'
 if(G.arrived)hint=(b.team===1?'立即夺下蓝湾港':'立即夺回绞盘船')+' · 交付还剩 '+Math.ceil(G.delivery)+' 秒'
 if(port.team===1&&b.team!==1&&!G.arrived&&G.level===2)hint='蓝湾港已占领，集中兵力截获绞盘船。'
 if(G.level>1&&b.team===1&&!G.arrived&&hover===SHIP)hint='从绞盘船拖向附近据点即可登陆，至少留 1 人护船'
 if(G.time<G.until)hint=G.notice
 if(G.level===1&&b.team===1&&!G.actor.boarded)hint='05 / 08　Tab 返回前线 · 靠近船后按 F 登船'
 if(tight&&b.team!==1)hint='护送距离即将不足！立即夺回绞盘船'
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

// The title opens the chapter switcher. Opening a menu freezes the simulation.
const tabs=[...document.querySelectorAll('.chapters button')]
let menuOpen=false,pending=0,panelKind='',backTo=''
function contents(id,text,accent=false){
 const el=$(id);el.textContent=text
 if(accent){
  el.insertAdjacentHTML('afterbegin','<i class="stud"></i>')
  el.insertAdjacentHTML('beforeend','<i class="stud"></i>')
 }
}
function menu(open,resume=true){
 if(menuOpen===open)return
 menuOpen=open;$('chapters').hidden=!open;$('brand').setAttribute('aria-expanded',String(open))
 cancel();clearKeys()
 if(open){quietBattle();sound('page')}
 else {last=performance.now();if(resume&&G.mode==='play')startMusic()}
}
$('brand').onclick=()=>menu(!menuOpen)
document.addEventListener('pointerdown',e=>{
 if(menuOpen&&!e.target.closest('#brand,.chapters')){
  menu(false)
  if(e.target===stage)e.stopPropagation()
 }
},true)
function show(kind,title,txt,main,alt=''){
 menu(false,false);cancel();clearKeys();dialog=true;panelKind=kind
 if(kind!=='win'&&kind!=='loss')quietBattle()
 if(kind==='manual')sound('page')
 $('shade').hidden=false;$('app').querySelector('.dialog').dataset.kind=kind
 for(const sel of ['header','footer','#game'])document.querySelector(sel).inert=true
 change($('en'),{pause:'CAMPAIGN PAUSED',manual:'FIELD MANUAL',reset:'RESET CAMPAIGN',switch:'SELECT CHAPTER',win:'VICTORY',loss:'DEFEAT'}[kind])
 change($('title'),title);$('detail').innerHTML=txt
 contents('ok',main,true);change($('again'),alt);$('again').hidden=!alt
 $('ok').focus({preventScroll:true})
}
function close(){
 last=performance.now();dialog=false;panelKind='';pending=0;backTo='';$('shade').hidden=true
 for(const sel of ['header','footer','#game'])document.querySelector(sel).inert=false
 if(G.mode==='play')startMusic()
}
function applyChapter(){
 switchView(false,true)
 const easy=G.level===1
 document.body.dataset.chapter=String(G.level)
 tabs.forEach((el,i)=>el.setAttribute('aria-pressed',String(i+1===G.level)))
 $('tactics').hidden=easy;$('coach').hidden=!easy
 change($('mid'),easy?'南哨':'河闸')
 change($('gameTitle'),'渡鸦河 · '+chapters[G.level])
 $('brand').title='第 '+G.level+' 关 · '+chapters[G.level]+'　点击切换关卡'
}
function reset(level=G.level){
 menu(false,false);cancel();accum=0;resetAudio()
 for(const {label} of moving.values())label.remove()
 moving.clear()
 G=initialize(level);activateField();flares.length=0;close();applyChapter()
 setLandscape();frame3d(0);lines();hud()
}
function choose(level){
 menu(false,false)
 if(level===G.level){if(G.mode==='play')startMusic();return}
 if(G.mode==='play'){
  pending=level
  show('switch','切换关卡？','切换到第 '+level+' 关「'+chapters[level]+'」会结束当前战局。<p>按 Esc 取消并返回本关。</p>','切换关卡','留在本关')
 }else reset(level)
}
tabs.forEach((button,i)=>button.onclick=()=>choose(i+1))
function resetPrompt(){
 if(panelKind==='reset')return
 backTo=panelKind
 show('reset','重新开始？','本局进度将清空，所有据点和技能将回到初始状态。<p>按 Esc 可取消并返回原界面。</p>','确认重开','取消')
}
function shortcuts(){
 return '<div class="keys rule">'+(G.level===1?'拖线出兵　　划过友军合兵': '<kbd>Q</kbd> 出兵比例　<kbd>F</kbd> 落闸　<kbd>E</kbd> 急行令　<kbd>G</kbd> 破阵')+'　Tab 前线 / 地图</div>'
}
function pause(){
 if(dialog)return
 const own=G.ship.team===1,port=G.nodes[PORT].team===1
 const task=own?(port?'守住船与港':'尚需夺取蓝湾港'):(port?'尚需截获绞盘船':'尚需夺取船与港')
 const post=G.nodes.slice(9).find(p=>!p.fired)
 const tip=tutorialHold()?'登船并发出攻港指令后，教学船才会启航。':G.arrived?'在交付倒计时结束前，同时控制船与港。':G.level===1?lessonPlan().tip:post?post.name+'将在约 '+eta(post.x)+' 秒后派出 '+post.wave+' 人增援'+G.nodes[post.to].name+'。':G.used?'岸上据点会自行补兵，船上的护卫需要你派兵增援。':'等绞盘船通过河闸，再拦住追艇 4 秒，可阻止敌方增援。'
 const status=(own?'我方护送':'敌方押运')+'　/　'+task+'　/　'+(G.arrived?'交付剩余 '+Math.ceil(G.delivery)+' 秒':tutorialHold()?'教学停泊':'约 '+eta(15)+' 秒抵港')
 show('pause','战局暂停','<b>'+status+(G.level>1?' · 护送 '+escortPct()+'% / '+GOAL_LABEL:'')+'</b><p>'+tip+'</p>'+shortcuts()+'<p>当前战局计时已停止，按空格继续。</p>','继续战役','重新开始')
}
function help(){
 const easy=G.level===1
 const cards=[
 ['前线指挥官','WASD 移动，Shift 奔跑，鼠标拖动转向。<br>滚轮缩放。Tab 开关战术地图，战局不停。'],
 ['登船与离船','靠近蓝船按 F 登船。走向甲板一侧，按 F 离船。<br>失船时自动撤回原岸。教学船等你登船和下令。'],
 ['调兵与合围','从蓝方据点拖至目标，划过友军可一同出兵。<br>也可先点起点再点目标，右键或 Esc 取消。'],
 ['占领与增援','兵力超过守军即可占领。派往友方据点可增援。<br>与守军人数相等时只会抵消，不能占领。'],
 easy?['截获绞盘船','从西境堡拖向金船，松手派出一半兵力。<br>船旗变蓝，就表示你已夺船。']:['据点与行军','大堡每秒补充 1.5 人，小哨每秒补充 0.75 人。<br>跨河进攻对岸据点会减速，船上不招兵。'],
 easy?['合兵夺港','从西境堡拖过南哨，在蓝湾港松开。<br>每处派出一半兵力，两支部队分别抵达。']:['落闸与追艇','仅能落闸一次，持续 12 秒。可提前截船，<br>或在船过闸后拦住追艇 4 秒，阻断 16 人增援。'],
 easy?['护送入港','教学关的红方只防守。夺下船与港后，<br>绞盘船会加速入港。']:['出兵与急行','Q 切换 25%、50%、100% 的出兵比例。<br>E 使行军速度翻倍 6 秒，冷却 20 秒。'],
 easy?['交付与胜负','抵港时同时控制船与港即可获胜。<br>失去其一还有 18 秒夺回。']:['护送与交付','蓝方控船行驶至少一半航程，停船不计。<br>抵港后 18 秒内必须同时控制船与港。']]
 if(!easy)cards.push(['船上派兵','从蓝船拖向圈内据点，至少留 1 人护船。<br>船上不补兵，需从岸上增援。'],['破阵 · 每局一次','夺船后按 G，点击红方据点使守军减半。<br>至少留 1 名守军，仍需派兵占领。'])
 if(!easy)cards.push(['指挥官支援','守船或距友点 2.42 内，整局共抵消 6 人。<br>接应攻点部队一次，最多额外抵消 3 名守军。'],['现场调度','前线按 Q 调动附近友军，地图按 Q 切换比例。<br>靠近任一岸金色闸台按 F 落闸。'])
 if(G.level===3)cards.push(['渡口与援军','西渡援船 16 人，东渡援港 24 人。船经过时，<br>渡口为占领方发兵一次，守军不能调出。'],['抢渡时机','拖向渡口可预估能及时赶到的人数。<br>迟到的部队会转向目标，无法改变援军归属。'])
 const body=cards.map(([title,desc],i)=>'<div><b><em>'+String(i+1).padStart(2,'0')+'</em>'+title+'</b>'+desc+'</div>').join('')
 show('manual','夺械与护送','<div class="manual">'+body+'</div><div class="keys rule">'+(easy?'':'F　落闸　 /　')+'Tab　切换视角　 /　 M　静音　 /　 空格　开始或暂停　 /　 R　重开确认</div><div class="credits">第二关配乐 · <a href="https://incompetech.com/music/royalty-free/index.html?Search=Search&amp;isrc=USUAN1100884" target="_blank" rel="noopener noreferrer">Crusade</a> — Kevin MacLeod (incompetech.com) · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · 已剪辑、调音及转码</div>','明白了')
}
function result(){
 const win=G.mode==='win',next=win&&G.level<3
 const row=[['首次夺船',G.seized===null?'未夺船':G.seized.toFixed(1)+' 秒'],G.level===1?['出兵次数',G.orders+' 次']:['落闸结果',G.gateHit],['船只易手',G.changes+' 次'],['战局用时',G.time.toFixed(1)+' 秒']]
 const stats='<div class="stats">'+row.map(([label,v])=>'<div>'+label+'<strong>'+v+'</strong></div>').join('')+'</div>'
 const tips=win?['','下一关需护送一半航程。夺船后可以登陆，也可按 G 破阵。','下一关争夺两座渡口，船经过时，守方将派出援军。','三关已完成。再试一次，看看能否让更多护卫抵港。'][G.level]:escortLost()?'尽早截获绞盘船。蓝旗下走过的航程可以累积，停靠时不增加。':G.why.includes('岸上')?'保留后方守军，避免一次派出全部兵力。':G.level===1?'先从西境堡截船，再联合南哨夺港。':G.ship.team!==1?'留一队援兵，在追艇靠近前增援绞盘船。':G.level===3?'提前夺下东渡，让 24 名援军帮你守住蓝湾港。':'先夺石桥镇，缩短增援蓝湾港的距离。'
 const voyage=G.level===1?'':'<p>指挥官抵消 '+G.actor.spent+' 人　·　接应削减 '+G.actor.assisted+' 人</p>'+'<p>护送 '+escortPct()+'% / '+GOAL_LABEL+'　·　登陆 '+G.landed+' 人　·　破阵 '+(G.strike?G.nodes[G.strike.id].name:'未使用')+'</p>'
 const extra=G.level===3?'<p>'+G.nodes.slice(9).map(p=>p.name+'　'+(!p.fired?'未发兵':p.team===1?'我方增援':'敌方增援')).join('　　 ')+'</p>':''
 show(win?'win':'loss',win?'护送成功':'护送失败','<b>'+G.why+'。</b>'+stats+tips+voyage+extra,next?'下一关 · '+chapters[G.level+1]:'再战一局','返回布阵')
}
function dismiss(){
 if(panelKind==='reset'){
  if(backTo==='pause')return showPaused()
  if(backTo==='manual')return help()
  if(backTo==='switch')return choose(pending)
  if(['win','loss'].includes(backTo))return result()
 }
 if(['win','loss'].includes(panelKind))reset()
 else close()
}
function showPaused(){dialog=false;pause()}
$('audio').onclick=audioToggle;$('help').onclick=help;$('pause').onclick=pause;$('reset').onclick=resetPrompt
$('follow').onclick=()=>switchView(false)
$('strike').onclick=toggleStrike;$('gate').onclick=()=>{if(atLock()){gate();orderPose('Interact')}else note('按 Tab 返回前线，靠近河闸操作')};$('rush').onclick=charge
const ratios=[...$('ratio').querySelectorAll('button')]
ratios.forEach((b,i)=>b.onclick=()=>{if(G.level!==1){G.ratio=i;sound('ratio')}})
$('start').onclick=()=>G.mode==='ready'?start():pause()
$('again').onclick=()=>panelKind==='pause'?resetPrompt():dismiss()
$('ok').onclick=()=>{
 if(panelKind==='switch')reset(pending)
 else if(panelKind==='reset')reset()
 else if(panelKind==='win'&&G.level<3)reset(G.level+1)
 else if(panelKind==='win'||panelKind==='loss'){reset();start()}
 else close()
}
document.addEventListener('keydown',e=>{
 if(e.code==='Tab'&&!dialog)e.preventDefault()
 if(e.repeat||!$('load').hidden||G.celebrate)return
 if(e.code==='Enter'&&document.activeElement?.tagName==='BUTTON')return
 if(['Space','Enter'].includes(e.code))e.preventDefault()
 if(e.code==='KeyM'){audioToggle();return}
 if(menuOpen){if(e.code==='Escape'||e.code==='Space')menu(false);return}
 if(e.code==='KeyR'){resetPrompt();return}
 if(dialog){
  if(e.code==='Escape')dismiss()
  else if(e.code==='Space'||e.code==='Enter')$('ok').click()
  return
 }
 if(!G.map&&['KeyA','KeyW','KeyS','KeyD','ShiftLeft','ShiftRight'].includes(e.code)){
  if(G.level>1&&!e.code.startsWith('Shift'))start()
  keys.add(e.code);return
 }
 switch(e.code){
 case 'Tab':switchView();break
 case 'KeyQ':if(!G.map){quickOrder();break}if(G.level!==1){G.ratio=(G.ratio+1)%3;sound('ratio')};break
 case 'KeyG':toggleStrike();break
 case 'KeyF':if(!G.map)interact();else if(atLock())$('gate').click();break
 case 'KeyE':charge();break
 case 'Escape':G.aim||G.selected.length?cancel():pause();break
 case 'KeyP':pause();break
 case 'Space':case 'Enter':$('start').click();break
 }
})
document.addEventListener('visibilitychange',clearKeys)
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G.mode==='play'&&!dialog&&!menuOpen)pause();else quietBattle()}})
