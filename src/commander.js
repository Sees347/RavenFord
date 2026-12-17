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
