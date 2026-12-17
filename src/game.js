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
  blocked:0,patrol:level===1?null:-21.8,gateHit:'未使用',nextAI:level===1?Infinity:5,turn:0,delivery:18,arrived:false,seq:0,seized:null,changes:0,captured:0,orders:0,notice:'',until:0}
}
let G=initialize()
function note(s,fx='notify',seconds=2.35){
 G.notice=s;G.until=G.time+seconds;sound(fx)
}
function start(){
 if(G.mode==='ready'){G.mode='play';startMusic();sound('go')}
}
function source(p){return p&&!p.off&&p.id<SHIP&&p.team===1}
function marchSpeed(p,target){
 const across=(p.z<0)!==(target.z<0)
 return 3.2*(across&&target.id!==SHIP?.55:1)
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
  if(source(p))include(p,Math.floor(p.n*squads[G.ratio]),marchSpeed(p,post))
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
  note(post.name+'发兵 · '+(post.team===1?'我方':'敌方')+post.wave+' 人驰援'+dest.name,post.team===1?'capture':'loss',3)
 }
}
function command(ids,id,team=1,ratio=squads[G.ratio]){
 const target=G.nodes[id];if(!target||target.off||!['ready','play'].includes(G.mode))return
 if(target.wave&&target.team===team&&!target.fired){G.selected=[];note('已控制'+target.name+'，无需继续派兵');return}
 if(target.fired){G.selected=[];note(target.name+'已发兵，改派其他目标');return}
 if(G.level===1)ratio=.5
 let total=0
 for(const from of new Set(ids)){
  const p=G.nodes[from]
  if(!p||p.team!==team||p===target||p.off||from>=SHIP)continue
  const n=Math.floor(p.n*ratio)
  if(n<1)continue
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
   note(G.nodes[PORT].team===1?'已夺船！沿途增援，护送入港':'已夺船！下一步夺取东侧蓝湾港','capture')
  }else note('绞盘船被夺回，立即派兵夺回控制权','loss')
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
   if(G.gateHit!=='拦住绞盘船'){G.gateHit='拦住绞盘船';note('绞盘船受阻 · 现在可以集中出兵','gate')}
  }
  b.x=Math.min(15,nx);b.z=river(b.x)
  if(G.level===3)callReserves()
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
 else if(!G.nodes.slice(0,SHIP).some(source)&&!G.armies.some(a=>a.team===1)&&!(b.team===1&&port.team===1))finish(false,'失去全部岸上据点，增援中断')
}

const T=THREE,$=id=>document.getElementById(id),PI=Math.PI,TWO=2*PI
const stage=$('board')
if(!stage.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'})){
 loadFailure('请在支持 WebGL 2 的浏览器中启用硬件加速，然后重新载入。')
 throw new Error('WebGL 2 required')
}
const renderer=new T.WebGLRenderer({canvas:stage,antialias:true,alpha:false,powerPreference:'high-performance'})
renderer.setClearColor(0xadcfc3)
const world=new T.Scene(),over=new T.OrthographicCamera(-24,24,14,-14,.2,140),chase=new T.PerspectiveCamera(47,1,.1,90)
let cam=over,follow=false,W,H,seed=1234567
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
function model(key,p,x,y,z,s=1,r=0){const o=add(p,maps[key].clone(),x,y,z);o.scale.setScalar(s);o.rotation.y=r;return o}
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
  line(pts,'#6c613b66',.62);line(pts,'#ddc18c',.5);line(pts,'#f2d298',.28);line(pts,'#97754777',.05,[.05,.18])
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
  if(Math.abs(x)<1.7)continue
  rockBatch.push([x,.22,z,s,s*.9,s*.9,rnd()*5,pick([0xb2a993,0x909487,0x737f76])]);shadow(x,z,s,s)
 }
 for(let i=0;i<72;i++){
  let x=rand(-29,29),z=pick([-1,1])*rand(10.6,16.2)
  const s=rand(1,3.5)
  rockBatch.push([x,.04,z,s,rand(1,3.3),s*.83,rnd()*4,pick([0x7e8676,0x858975,0x656d61,0x778278])])
  shadow(x,z,s,s)
 }
 for(let i=0;i<200;i++){
  let xx=rand(-27,27),zz=rand(-16,16)
  for(let j=0;j<9;j++){
   let x=xx+rand(-1.5,1.5),z=zz+rand(-1.5,1.5)
   if(Math.abs(z-river(x))<width(x)+.85||Math.abs(x)<1.9&&Math.abs(z)<4.7||sites.some(s=>Math.hypot(x-s[1],z-s[2])<(s[5]===2?2.7:2.35)))continue
   if(Math.abs(z)<8.5&&Math.abs(z)>4.75&&Math.abs(z)<6.95)continue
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
 let geo=new T.PlaneGeometry(64,128/3,320,214);geo.rotateX(-PI/2)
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
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00038;sun.shadow.normalBias=.028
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
 shadows(obj.root)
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
 if(!small){
  box(hull,iron,.19,.7,0,1.26,.24,.98)
  for(let i of [-1,1]){let drum=mesh(hull,new T.CylinderGeometry(.44,.44,.11,12),gold,.16,1.1,.38*i);drum.rotation.x=PI/2}
  mesh(hull,new T.CylinderGeometry(.34,.34,.76,16),oak,.16,1.1,0).rotation.x=PI/2
  box(hull,iron,.16,1.1,0,.16,.16,1.03)
  for(let i=-3;i<=3;i++){mesh(hull,new T.TorusGeometry(.335,.033,5,18),wood,.16,1.1,.088*i)}
  for(let i of [-1,1]){
   for(let j=0;j<7;j++)box(hull,wood,-1.12+j*.37,.65,.687*i,.045,.28,.055)
   box(hull,iron,.16,1,.51*i,.13,.64,.095)
  }
  ring(g,2.08,.065,flat(0xffdf81),.07).scale.y=.63
 }else box(hull,teamMat[2],.23,1.29,0,1.15,1.08,.23).rotation.z=.2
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
 vessel.scale.setScalar(easy?1.18:1)
 posts.forEach(o=>o.root.visible=G.level===3)
 shutter.position.y=.13
 shadows(world)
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
 shadows(world)
 vessel=boat(false);hunter=boat(true);setLandscape()
 const ln=flat(0xfff0bf,{transparent:true,opacity:.75})
 for(let i=-42;i<=36;i++){
  let x=i*.41
  if(Math.abs(x)<.65)continue
  let d=mesh(world,block,ln,x,.056,river(x));d.scale.set(.15,.018,.045)
  d.rotation.y=-Math.atan((river(x+.1)-river(x))/.1)
 }
}
function marches(){
 for(const id of moving.keys())if(!G.armies.some(a=>a.id===id)){
  let item=moving.get(id);world.remove(item.g);item.label.remove();moving.delete(id)
 }
 for(const a of G.armies){
  let t=G.nodes[a.to],item=moving.get(a.id)
  if(!item){
   let g=group(),label=document.createElement('span')
   label.className='army tm'+a.team;label.textContent=a.n;$('markers').appendChild(label)
   for(let k=0;k<Math.min(7,a.n);k++){
    let u=group(g,((k%3)-1)*.31,0,Math.floor(k/3)*.37)
    box(u,teamMat[a.team],0,.2,0,.22,.36,.23)
    box(u,iron,0,.46,0,.225,.19,.225)
    box(u,cream,0,.41,0,.24,.06,.237)
    if(k===1){box(u,wood,0,.65,0,.042,1.1,.042);box(u,teamMat[a.team],.17,1.09,0,.38,.26,.052)}
   }
   moving.set(a.id,item={g,label})
  }
  let g=item.g;g.position.set(a.x,Math.max(.035,ground(a.x,a.z)),a.z);g.rotation.y=Math.atan2(a.x-t.x,a.z-t.z)
  g.children.forEach((o,i)=>o.position.y=.08*Math.abs(Math.sin(14*G.time+i)))
  place(item.label,a.x,g.position.y+1.48,a.z)
 }
}
function frame3d(t){
 const b=G.ship
 if(follow){
  cam=chase;cam.position.set(b.x-7.55,5.0,b.z+3.0);cam.lookAt(b.x+1.6,.48,b.z)
  world.fog=mist
 }else{cam=over;world.fog=null}
 cam.updateMatrixWorld()
 for(let p of G.nodes.slice(0,SHIP)){
  village(p);if(!p.off)towns[p.id].mark.visible=G.selected.includes(p.id)
 }
 for(let p of G.nodes.slice(9)){
  const o=posts[p.id-9]
  if(o.pennants[0].visible!==(p.team===2))renderer.shadowMap.needsUpdate=true
  o.fl.visible=!p.fired;o.fl.scale.y=.49+.12*Math.sin(t*8)
  o.pennants[0].visible=p.team===2;o.pennants[1].visible=p.team===1
  o.edge.material.color.set(p.fired?0xa1977a:tokens[p.team])
 }
 vessel.userData.flag.material=teamMat[b.team]
 vessel.position.set(b.x,.058+.056*Math.sin(t*2.8),b.z)
 vessel.rotation.set(.04*Math.sin(t*3),-Math.atan((river(b.x+.12)-b.z)/.12),.024*Math.cos(t*2))
 hunter.visible=G.patrol!==null
 if(hunter.visible){let x=G.patrol;hunter.position.set(x,.067+.05*Math.cos(t*2.4),river(x));hunter.rotation.y=-Math.atan((river(x+.1)-river(x))/.1)}
 shutter.position.y+=(G.gate>0?1.54-shutter.position.y:.13-shutter.position.y)*.22
 waterFlow.position.x=.24*Math.sin(t*1.16)
 marches();updateMarkers();renderer.render(world,cam)
}
const mist=new T.Fog(0xadcfc3,17,44)
function resize(){
 const r=stage.getBoundingClientRect();W=r.width;H=r.height
 renderer.setPixelRatio(Math.min(1.7,window.devicePixelRatio||1))
 renderer.setSize(W,H,false)
 let w=Math.max(41.3,18.8*W/H),h=w*H/W
 over.left=-w/2;over.right=w/2;over.top=h/2;over.bottom=-h/2
 over.position.set(0,36,24.5);over.lookAt(0,.86,0)
 over.updateProjectionMatrix();chase.aspect=W/H;chase.updateProjectionMatrix()
}

const icons={clock:'M3 12A9 9 0 1 1 21 12A9 9 0 1 1 3 12M12 6V12L16 14',gate:'M3 4H21V7H3ZM5 8V20M19 8V20M9 7V17L10 19M15 7V17L14 19M5 12H19M5 16H19',rush:'M2 7H10L16 12L10 17H2L8 12ZM14 5L22 12L14 19'}
function icon(k,w=20){return '<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const music=new Audio('data:audio/mpeg;base64,'+MUSIC)
music.loop=true;music.volume=.216
let ac,muted=false,dialog=false,drag=null,hover=-1
function startMusic(){
 if(!ac&&window.AudioContext)ac=new AudioContext()
 if(ac?.state==='suspended')ac.resume()
 if(!muted&&G.mode==='play'&&!dialog&&!menuOpen)music.play().catch(()=>{})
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
  if(is)el.dataset.side=p.team===1?'友':'敌'
  if(G.selected.includes(p.id))el.dataset.send='派 '+Math.floor(p.n*squads[G.ratio])+' 人'
  if(!p.wave){change(el.firstChild,Math.floor(p.n));change(el.lastChild,p.name)}
  if(p.wave){
   el.className+=' post'
   change(el.firstChild,Math.floor(p.n))
   change(el.lastChild,p.name+' · '+(p.to===SHIP?'援船':'援港')+p.wave+' · '+eta(p.x)+'s')
  }
  const y=p.wave?1.8:(is?2.75:p.lv===2?3.26:2.81)*(G.level===1?1.18:1)
  const scale=Math.min(W/1600,window.innerHeight/900)
  const dy=follow?-9:scale*(is?-45:p.wave?-7:G.level===1?-14:-32)
  const pos=place(el,p.x,y,p.z,dy)
  const headroom=Math.max(22,Math.min(W*.625/100,window.innerHeight*.0132)*(G.selected.includes(p.id)?6.8:3))
  if(!el.hidden&&pos[1]+dy<headroom)el.style.transform='translate('+pos[0]+'px,'+headroom+'px) translate(-50%,-50%)'
  if(follow&&!is&&dist(p,G.ship)>11.5)el.hidden=true
  coords[p.id]=[pos[0],Math.max(headroom,pos[1]+dy),...project(p.x,.4,p.z),!el.hidden]
 }
 const g=pins[11];g.className='tiny tm0'+(G.gate>0?' closed':'')
 change(g,G.gate>0?'闭闸 '+G.gate.toFixed(1)+' 秒':G.used?'河闸已用':'河闸　·　F')
 place(g,0,.65,river(0)+2.7,follow?6:Math.min(38,W*.024))
 if(G.level===1||follow&&Math.abs(G.ship.x)>10)g.hidden=true
 const r=pins[12];r.className='tiny tm2';change(r,G.blocked>0&&G.gate>0?'追艇 · '+Math.ceil(4-G.blocked)+' 秒后撤退':'敌方追艇 16')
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
  ink.setLineDash(thin?[4,5]:drag?.moved?[8,4]:[]);ink.beginPath();ink.moveTo(0,0);ink.lineTo(d-8,0);ink.stroke()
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
   let p=coords[i];if(p?.[5]){const q=coords[hover];arrow(p[2],p[3],q?q[2]:drag.x,q?q[3]:drag.y,'#ffdc73')}
  }
 }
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
function cancel(){drag=null;G.selected=[];hover=-1}
stage.oncontextmenu=e=>{e.preventDefault();cancel()}
stage.onpointerdown=e=>{
 if(e.button!==0||dialog||menuOpen){cancel();return}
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
 if(!drag||dialog||menuOpen)return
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
function setFollow(v){cancel();follow=v;change($('follow').firstChild,v?'返回俯视':'跟船视角');$('follow').classList.toggle('on',v)}
stage.onpointerleave=()=>{if(!drag)hover=-1}
function audioToggle(){
 muted=!muted;music.muted=muted
 $('audio').classList.toggle('muted',muted);$('audio').setAttribute('aria-pressed',String(muted))
 if(!muted)startMusic()
}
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
function hud(){
 const b=G.ship,port=G.nodes[PORT],clock=Math.floor(G.time)
 const pad=x=>String(x).padStart(2,'0')
 change($('clock'),pad(Math.floor(clock/60))+':'+pad(clock%60))
 const label=G.mode==='ready'?(G.level===1?'开始教学':'开始战役'):'暂停战役'
 if($('start').textContent!==label||!$('start').childElementCount){
  const ready=G.mode==='ready'
  $('start').classList.toggle('primary',ready);contents('start',label,ready)
 }
 if(G.level===1){
  let l=lessonPlan()
  change($('step'),'0'+l.step+' / 03');change($('lesson'),l.title);change($('guide'),l.tip)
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
 $('trail').className='tm'+b.team
 const urgent=G.arrived&&G.mode!=='win'
 $('deliver').classList.toggle('urgent',urgent);$('routeMsg').classList.toggle('urgent',urgent)
 change($('deliver'),G.mode==='win'?'护送成功':urgent?'交付剩余 '+Math.ceil(G.delivery)+' 秒':b.team===1?'护送入港':port.team===1?'截获绞盘船':'同时控制船与港')
 let hint=G.mode==='ready'?'从蓝方据点拖向目标，划过友军可合兵。夺船、夺港先后不限。':b.team!==1?'拖线派兵截获绞盘船，船上兵力必须超过守军':port.team!==1?'已截获绞盘船，向东进攻蓝湾港':'守住船和港口，注意敌方增援'
 if(!G.used&&G.mode==='play'&&b.x>-5&&b.x<0)hint='按 F 可截停绞盘船，等它过闸再按可拦追艇'
 if(!G.used&&b.x>=0&&G.patrol!==null&&G.patrol<0)hint='现在按 F 关闭河闸 · 拦住追艇 4 秒可阻止 16 人增援'
 if(G.level===3&&!G.selected.length){
  const post=G.nodes.slice(9).find(p=>!p.fired)
  if(post&&post.team===2&&(eta(post.x)<=14||G.mode==='ready'))hint='抢占'+post.name+' · '+eta(post.x)+' 秒后向'+G.nodes[post.to].name+'派出 '+post.wave+' 人'
 }
 if(G.level===1)hint=G.ship.team===1&&port.team===1?'护送中 · 按 C 可切换跟船视角':G.ship.team===1?'拖线划过多个蓝色据点，合兵攻港':'蓝方是你 · 每次派出一半兵力，超过守军即可占领'
 if(G.arrived)hint=(b.team===1?'立即夺下蓝湾港':'立即夺回绞盘船')+' · 交付还剩 '+Math.ceil(G.delivery)+' 秒'
 if(port.team===1&&b.team!==1&&!G.arrived&&G.level===2)hint='蓝湾港已占领，集中兵力截获绞盘船。'
 if(G.time<G.until)hint=G.notice
 if(G.arrived&&G.mode==='play')hint=b.team===1?'立即夺取蓝湾港，同时守住绞盘船。':port.team===1?'立即夺回绞盘船，同时守住蓝湾港。':'尽快夺取绞盘船与蓝湾港。'

 if(G.selected.length){
  const n=G.selected.reduce((s,i)=>s+Math.floor(G.nodes[i].n*squads[G.ratio]),0)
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
 if(follow&&G.time>=G.until&&!G.selected.length&&!G.arrived&&!G.nodes[hover]?.wave)hint='跟船视角　·　从岸边拖线增援，按 C 返回全局'
 $('tip').classList.toggle('focus',G.selected.length>0||urgent||G.time<G.until);change($('tip'),hint)
}
let last=0,accum=0
function loop(ts){
 const dt=clamp((ts-last)/1000,0,.25);last=ts
 if(!dialog&&!menuOpen){
  accum+=dt
  while(accum>=1/60){tick(1/60);accum-=1/60}
  frame3d(ts/1000);lines();hud()
  if(G.mode==='win'||G.mode==='loss')result()
 }
 requestAnimationFrame(loop)
}
addEventListener('resize',resize)
buildModels().then(()=>{scenery();applyChapter();resize();frame3d(0);hud();$('load').hidden=true;requestAnimationFrame(loop)}).catch(e=>{console.error(e);loadFailure('资源载入失败，请检查文件完整性并重新载入。')})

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
 cancel()
 if(open)music.pause()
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
 menu(false,false);cancel();dialog=true;panelKind=kind;music.pause()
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
 const easy=G.level===1
 document.body.dataset.chapter=String(G.level)
 tabs.forEach((el,i)=>el.setAttribute('aria-pressed',String(i+1===G.level)))
 $('tactics').hidden=easy;$('coach').hidden=!easy
 change($('mid'),easy?'南哨':'河闸')
 change($('gameTitle'),'渡鸦河 · '+chapters[G.level])
 $('brand').title='第 '+G.level+' 关 · '+chapters[G.level]+'　点击切换关卡'
}
function reset(level=G.level){
 menu(false,false);cancel();accum=0;music.pause();music.currentTime=0
 for(const {g,label} of moving.values()){world.remove(g);label.remove()}
 moving.clear()
 G=initialize(level);setFollow(false);close();applyChapter()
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
 return '<div class="keys rule">'+(G.level===1?'拖线出兵　　划过友军合兵': '<kbd>Q</kbd> 出兵比例　<kbd>F</kbd> 落闸　<kbd>E</kbd> 急行令')+'　<kbd>C</kbd> 切换镜头</div>'
}
function pause(){
 if(dialog)return
 const own=G.ship.team===1,port=G.nodes[PORT].team===1
 const task=own?(port?'守住船与港':'尚需夺取蓝湾港'):(port?'尚需截获绞盘船':'尚需夺取船与港')
 const post=G.nodes.slice(9).find(p=>!p.fired)
 const tip=G.arrived?'在交付倒计时结束前，同时控制船与港。':G.level===1?lessonPlan().tip:post?post.name+'将在约 '+eta(post.x)+' 秒后派出 '+post.wave+' 人增援'+G.nodes[post.to].name+'。':G.used?'岸上据点会自行补兵，船上的护卫需要你派兵增援。':'等绞盘船通过河闸，再拦住追艇 4 秒，可阻止敌方增援。'
 const status=(own?'我方护送':'敌方押运')+'　/　'+task+'　/　'+(G.arrived?'交付剩余 '+Math.ceil(G.delivery)+' 秒':'约 '+eta(15)+' 秒抵港')
 show('pause','战局暂停','<b>'+status+'</b><p>'+tip+'</p>'+shortcuts()+'<p>当前战局计时已停止，按空格继续。</p>','继续战役','重新开始')
}
function help(){
 const easy=G.level===1
 const cards=[
 ['调兵与合围','从蓝方据点拖至目标，划过友军可一同出兵。<br>也可先点起点再点目标，右键或 Esc 取消。'],
 ['占领与增援','兵力超过守军即可占领。派往友方据点可增援。<br>与守军人数相等时只会抵消，不能占领。'],
 easy?['截获绞盘船','从西境堡拖向金船，松手派出一半兵力。<br>船旗变蓝，就表示你已夺船。']:['据点与行军','大堡每秒补充 1.5 人，小哨每秒补充 0.75 人。<br>跨河进攻对岸据点会减速，船上不招兵。'],
 easy?['合兵夺港','从西境堡拖过南哨，在蓝湾港松开。<br>每处派出一半兵力，两支部队分别抵达。']:['落闸与追艇','仅能落闸一次，持续 12 秒。可提前截船，<br>或在船过闸后拦住追艇 4 秒，阻断 16 人增援。'],
 easy?['护送入港','教学关的红方只防守。夺下船与港后，<br>绞盘船会加速入港。']:['出兵与急行','Q 切换 25%、50%、100% 的出兵比例。<br>E 使行军速度翻倍 6 秒，冷却 20 秒。'],
 ['交付与胜负','抵港后 18 秒内同时控制船与港，即可获胜。<br>失去全部岸上据点且没有在途部队也会失败。']]
 if(G.level===3)cards.push(['渡口与援军','西渡援船 16 人，东渡援港 24 人。船经过时，<br>渡口为占领方发兵一次，守军不能调出。'],['抢渡时机','拖向渡口可预估能及时赶到的人数。<br>迟到的部队会转向目标，无法改变援军归属。'])
 const body=cards.map(([title,desc],i)=>'<div><b><em>0'+(i+1)+'</em>'+title+'</b>'+desc+'</div>').join('')
 show('manual','夺械与护送','<div class="manual">'+body+'</div><div class="keys rule">'+(easy?'':'F　落闸　 /　')+'C　切换镜头　 /　 M　静音　 /　 空格　开始或暂停　 /　 R　重开确认</div>','明白了')
}
function result(){
 const win=G.mode==='win',next=win&&G.level<3
 const row=[['首次夺船',G.seized===null?'未夺船':G.seized.toFixed(1)+' 秒'],G.level===1?['出兵次数',G.orders+' 次']:['落闸结果',G.gateHit],['船只易手',G.changes+' 次'],['战局用时',G.time.toFixed(1)+' 秒']]
 const stats='<div class="stats">'+row.map(([label,v])=>'<div>'+label+'<strong>'+v+'</strong></div>').join('')+'</div>'
 const tips=win?['','下一关将开放出兵比例、急行与河闸。红方也会主动进攻。','下一关争夺两座渡口，船经过时，守方将派出援军。','三关已完成。再试一次，看看能否让更多护卫抵港。'][G.level]:G.why.includes('岸上')?'保留后方守军，避免一次派出全部兵力。':G.level===1?'先从西境堡截船，再联合南哨夺港。':G.ship.team!==1?'留一队援兵，在追艇靠近前增援绞盘船。':G.level===3?'提前夺下东渡，让 24 名援军帮你守住蓝湾港。':'先夺石桥镇，缩短增援蓝湾港的距离。'
 const extra=G.level===3?'<p>'+G.nodes.slice(9).map(p=>p.name+'　'+(!p.fired?'未发兵':p.team===1?'我方增援':'敌方增援')).join('　　 ')+'</p>':''
 show(win?'win':'loss',win?'护送成功':'护送失败','<b>'+G.why+'。</b>'+stats+tips+extra,next?'下一关 · '+chapters[G.level+1]:'再战一局','返回布阵')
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
$('follow').onclick=()=>setFollow(!follow)
$('gate').onclick=gate;$('rush').onclick=charge
const ratios=[...$('ratio').querySelectorAll('button')]
ratios.forEach((b,i)=>b.onclick=()=>{if(G.level!==1){G.ratio=i;sound('select')}})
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
 if(e.repeat||!$('load').hidden)return
 if(e.code==='Enter'&&document.activeElement?.tagName==='BUTTON')return
 if(['Space','Enter'].includes(e.code))e.preventDefault()
 if(menuOpen){if(e.code==='Escape'||e.code==='Space')menu(false);return}
 if(e.code==='KeyM')audioToggle()
 if(e.code==='KeyR'){resetPrompt();return}
 if(dialog){
  if(e.code==='Escape')dismiss()
  else if(e.code==='Space'||e.code==='Enter')$('ok').click()
  return
 }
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
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G.mode==='play'&&!dialog&&!menuOpen)pause()})
