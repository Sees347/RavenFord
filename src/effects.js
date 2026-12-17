// Static foothills, ribbons of foam, visual-only infantry and event bursts.
const flock=new T.InstancedMesh(block,std(0xffffff),1850)
flock.frustumCulled=false;flock.instanceMatrix.setUsage(35048 /* GL_DYNAMIC_DRAW */);world.add(flock)
const dust=new T.InstancedMesh(pebble,flat(0xffffff),FIELD.particles)
dust.frustumCulled=false;world.add(dust)
const plumes=[],flares=[],wake=[],flags=[],colors=new Map()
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
