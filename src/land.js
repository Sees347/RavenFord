const T=THREE,$=id=>document.getElementById(id),PI=Math.PI,TWO=2*PI
const stage=$('board')
if(!stage.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'})){
 $('load').textContent='此浏览器未开启 WebGL 2，请在 Chrome 或 Edge 中启用硬件加速后重试。'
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
